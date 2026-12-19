"use client";

import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { useActionState, useEffect, useRef } from "react";
import { track } from "@/lib/track";
import { CalendarBlank, CheckCircle } from "@phosphor-icons/react";
import { site } from "@/lib/site";
import { submitContact, type ContactState } from "@/app/actions/contact";

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const field =
  "mt-2 w-full rounded-[8px] border border-line bg-paper px-4 py-3 text-[0.98rem] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-ink-2/60 focus:border-sky-700 focus:shadow-[0_0_0_3px_var(--color-sky-100)] aria-[invalid=true]:border-ink";

function Field({ id, label, error, ...props }: { id: string; label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input id={id} name={id} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} className={field} {...props} />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-ink">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, { ok: false, message: "" });
  const e = state.errors ?? {};
  const v = state.values ?? {};
  const started = useRef(false);
  const onFocus = () => {
    if (started.current) return;
    started.current = true;
    track("contact_started");
  };
  useEffect(() => {
    if (state.ok) track("contact_submitted");
  }, [state.ok]);

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative scroll-mt-0 overflow-hidden">
      <Image src="/images/hero/hero-sky.webp" alt="" fill sizes="100vw" className="object-cover object-[center_35%]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-28 md:grid-cols-[1fr_1fr] md:gap-20 md:px-10 md:py-40">
        <div>
          <h2 id="contact-title" className="max-w-[13ch] text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03]">
            Book a 20-minute AI risk review.
          </h2>
          <p className="mt-6 max-w-[40ch] text-lg text-ink/80">
            Tell us how your team works today. We will look for the one workflow where AI saves the most time, and the
            one place it carries the most risk.
          </p>
          <p className="mt-8 text-ink/80">
            Prefer to choose a time yourself?{" "}
            <a
              href={site.cal}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("booking_opened", { from: "contact_intro" })}
              className="font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors duration-200 hover:decoration-ink"
            >
              Book a call with the founder
            </a>
            .
          </p>
        </div>

        <div className="rounded-[14px] bg-paper p-5 shadow-float sm:p-7 md:p-10">
          {state.ok ? (
            <div className="flex min-h-[24rem] flex-col items-start justify-center gap-4" role="status">
              <CheckCircle weight="light" size={40} className="text-sky-700" aria-hidden="true" />
              <p className="font-display text-3xl leading-tight">{state.message}</p>
              <p className="max-w-[36ch] text-ink-2">Rather not wait for our reply? Pick a time that suits you now.</p>
              <a
                href={site.cal}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("booking_opened", { from: "contact_success" })}
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-medium text-paper transition-transform duration-200 ease-out-expo hover:scale-[1.03] active:scale-[0.98]"
              >
                <CalendarBlank weight="light" size={20} aria-hidden="true" />
                Pick a time
              </a>
            </div>
          ) : (
            <form action={action} onFocus={onFocus} className="flex flex-col gap-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" defaultValue={v.name} label="Name" autoComplete="name" required error={e.name} />
                <Field id="company" defaultValue={v.company} label="Company" autoComplete="organization" required error={e.company} />
              </div>
              <Field id="email" defaultValue={v.email} label="Work email" type="email" autoComplete="email" required error={e.email} />
              <div>
                <label htmlFor="details" className="text-sm font-medium">
                  What would you like to automate or check? <span className="font-normal text-ink-2">(optional)</span>
                </label>
                <textarea id="details" name="details" rows={4} defaultValue={v.details} className={`${field} resize-y`} />
              </div>
              <div aria-hidden="true" className="absolute -left-[9999px]">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" />
              </div>
              <label className="flex items-start gap-3 text-sm text-ink-2">
                <input type="checkbox" name="consent" className="mt-0.5 size-4 shrink-0 accent-sky-700" aria-invalid={!!e.consent} />
                <span>
                  I agree to Chamarel Labs using these details to reply to me, as set out in the{" "}
                  <Link href="/privacy" className="text-sky-700 underline">
                    privacy notice
                  </Link>
                  .
                </span>
              </label>
              {e.consent && <p className="-mt-3 text-sm text-ink">{e.consent}</p>}
              {siteKey && (
                <>
                  <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
                  <div className="cf-turnstile" data-sitekey={siteKey} data-theme="light" data-appearance="interaction-only" />
                </>
              )}
              <div className="mt-2 flex flex-wrap items-center gap-5">
                <button
                  type="submit"
                  disabled={pending}
                  className="rounded-full bg-ink px-7 py-3.5 font-medium text-paper transition-transform duration-200 ease-out-expo hover:scale-[1.03] active:scale-[0.98] disabled:scale-100 disabled:opacity-60"
                >
                  {pending ? "Sending request" : "Request a review"}
                </button>
                {state.message && (
                  <p role="alert" className="text-sm text-ink">
                    {state.message}
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
