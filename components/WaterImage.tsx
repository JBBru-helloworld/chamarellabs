"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

// A photo that ripples like water behind the cursor.
// The <Image> always renders underneath, so the page loads and reads the same without WebGL,
// on touch screens and with reduced motion. The canvas only adds the trail on top.

const SIM = 128; // flow map resolution: small, because the trail is soft

const vert = `
attribute vec2 p;
varying vec2 vUv;
void main() { vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

// Flow map: decays each frame, drifts along itself, and takes a soft splat of cursor velocity.
const simFrag = `
precision highp float;
varying vec2 vUv;
uniform sampler2D prev;
uniform vec2 mouse;
uniform vec2 vel;
uniform float aspect;
uniform float active;
void main() {
  vec4 here = texture2D(prev, vUv);
  vec2 f = here.rg * 2.0 - 1.0;
  vec4 s = texture2D(prev, vUv - f * 0.004);
  vec2 flow = (s.rg * 2.0 - 1.0) * 0.965;
  float amp = s.b * 0.965;
  float d = length((vUv - mouse) * vec2(aspect, 1.0));
  float fall = smoothstep(0.14, 0.0, d) * active * 0.6;
  flow = clamp(flow + vel * fall, -1.0, 1.0);
  if (length(flow) < 0.012) flow = vec2(0.0);
  amp = max(amp, fall * min(length(vel) * 3.0, 1.0));
  gl_FragColor = vec4(flow * 0.5 + 0.5, amp < 0.01 ? 0.0 : amp, 1.0);
}`;

// Final pass: draw the photo as object-cover, bent by the flow, with a faint ripple and caustic lift.
const drawFrag = `
precision highp float;
varying vec2 vUv;
uniform sampler2D img;
uniform sampler2D flowTex;
uniform vec2 scale;
uniform vec2 offset;
uniform float time;
void main() {
  vec4 fl = texture2D(flowTex, vUv);
  vec2 flow = fl.rg * 2.0 - 1.0;
  float amp = fl.b;
  vec2 st = vec2(vUv.x, 1.0 - vUv.y);
  float ripple = sin(38.0 * length(flow) + 26.0 * (st.x + st.y) - time * 3.0);
  vec2 bend = vec2(flow.x, -flow.y) * 0.07 + ripple * amp * 0.006;
  vec2 uv = offset + (st - bend) * scale;
  float r = texture2D(img, offset + (st - bend * 1.0) * scale).r;
  float g = texture2D(img, offset + (st - bend * 1.08) * scale).g;
  float b = texture2D(img, offset + (st - bend * 1.16) * scale).b;
  vec3 c = vec3(r, g, b) + amp * 0.035 * (0.5 + 0.5 * ripple);
  gl_FragColor = vec4(c, 1.0);
}`;

function program(gl: WebGLRenderingContext, fs: string) {
  const make = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const p = gl.createProgram()!;
  gl.attachShader(p, make(gl.VERTEX_SHADER, vert));
  gl.attachShader(p, make(gl.FRAGMENT_SHADER, fs));
  gl.bindAttribLocation(p, 0, "p");
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error("shader");
  return p;
}

function target(gl: WebGLRenderingContext) {
  const tex = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  const neutral = new Uint8Array(SIM * SIM * 4);
  for (let i = 0; i < neutral.length; i += 4) neutral.set([128, 128, 0, 255], i);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, SIM, SIM, 0, gl.RGBA, gl.UNSIGNED_BYTE, neutral);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const fb = gl.createFramebuffer()!;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  return { tex, fb };
}

type Props = Omit<ImageProps, "onLoad"> & { focusY?: number };

export default function WaterImage({ focusY = 0.5, className, alt, ...image }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !src) return;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;

    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, premultipliedAlpha: false });
    if (!gl) return;

    let raf = 0;
    let disposed = false;
    let visible = false;
    let lastMove = 0;
    const mouse = { x: 0.5, y: 0.5, px: 0.5, py: 0.5, in: false };
    const imgSize = { w: 1, h: 1 };

    let sim: WebGLProgram, draw: WebGLProgram;
    try {
      sim = program(gl, simFrag);
      draw = program(gl, drawFrag);
    } catch {
      return;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    let a = target(gl);
    let b = target(gl);

    const photo = gl.createTexture();
    const img = new window.Image();
    img.decoding = "async";
    img.src = src;

    const u = (p: WebGLProgram, n: string) => gl.getUniformLocation(p, n);

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
    };

    const frame = (t: number) => {
      if (disposed) return;
      const w = canvas.width, h = canvas.height;
      const aspect = w / h;

      // Simulation step
      const vx = (mouse.x - mouse.px) * 28;
      const vy = (mouse.y - mouse.py) * 28;
      mouse.px = mouse.x;
      mouse.py = mouse.y;
      gl.useProgram(sim);
      gl.bindFramebuffer(gl.FRAMEBUFFER, b.fb);
      gl.viewport(0, 0, SIM, SIM);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, a.tex);
      gl.uniform1i(u(sim, "prev"), 0);
      gl.uniform2f(u(sim, "mouse"), mouse.x, mouse.y);
      gl.uniform2f(u(sim, "vel"), Math.max(-1, Math.min(1, vx)), Math.max(-1, Math.min(1, vy)));
      gl.uniform1f(u(sim, "aspect"), aspect);
      gl.uniform1f(u(sim, "active"), mouse.in ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      [a, b] = [b, a];

      // Draw step, matching object-cover with the image's vertical focus
      const ia = imgSize.w / imgSize.h;
      let sx = 1, sy = 1, ox = 0, oy = 0;
      if (aspect > ia) {
        sy = ia / aspect;
        oy = (1 - sy) * focusY;
      } else {
        sx = aspect / ia;
        ox = (1 - sx) * 0.5;
      }
      gl.useProgram(draw);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, w, h);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, photo);
      gl.uniform1i(u(draw, "img"), 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, a.tex);
      gl.uniform1i(u(draw, "flowTex"), 1);
      gl.uniform2f(u(draw, "scale"), sx, sy);
      gl.uniform2f(u(draw, "offset"), ox, oy);
      gl.uniform1f(u(draw, "time"), t / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      // Keep running only while the trail is still settling
      if (visible && performance.now() - lastMove < 2500) raf = requestAnimationFrame(frame);
      else raf = 0;
    };

    const wake = () => {
      if (!raf && visible) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = 1 - (e.clientY - r.top) / r.height;
      const inside = x >= 0 && x <= 1 && y >= 0 && y <= 1;
      if (inside && !mouse.in) {
        mouse.px = x;
        mouse.py = y;
      }
      mouse.in = inside;
      mouse.x = x;
      mouse.y = y;
      if (inside) {
        lastMove = performance.now();
        wake();
      }
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });

    const ro = new ResizeObserver(() => {
      resize();
      lastMove = performance.now() - 2400; // redraw once at the new size
      wake();
    });

    const onLost = (e: Event) => {
      e.preventDefault();
      setReady(false);
    };

    img.onload = () => {
      if (disposed) return;
      imgSize.w = img.naturalWidth;
      imgSize.h = img.naturalHeight;
      gl.bindTexture(gl.TEXTURE_2D, photo);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      resize();
      ro.observe(canvas);
      io.observe(canvas);
      window.addEventListener("pointermove", onMove, { passive: true });
      canvas.addEventListener("webglcontextlost", onLost);
      requestAnimationFrame(() => {
        frame(performance.now());
        if (!disposed) setReady(true);
      });
    };

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("webglcontextlost", onLost);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [src, focusY]);

  return (
    <>
      <Image
        {...image}
        alt={alt}
        className={className}
        onLoad={(e) => setSrc((e.currentTarget as HTMLImageElement).currentSrc)}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 size-full transition-opacity duration-700 ease-out-expo ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}
