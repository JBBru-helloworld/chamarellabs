"use server";

export type ContactState = { ok: boolean; message: string; values?: Record<string, string>; errors?: Partial<Record<"name" | "email" | "company" | "details" | "consent", string>> };

const clean = (v: FormDataEntryValue | null, max: number) => String(v ?? "").trim().slice(0, max);
const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

async function turnstileOk(token: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token }),
  });
  return ((await res.json()) as { success: boolean }).success;
}

async function send(to: string, subject: string, html: string, replyTo?: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: process.env.CONTACT_FROM, to, subject, html, reply_to: replyTo }),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}`);
}

export async function submitContact(_: ContactState, form: FormData): Promise<ContactState> {
  // Bots fill the hidden field; people never see it.
  if (clean(form.get("website"), 200)) return { ok: true, message: "Request sent." };

  const name = clean(form.get("name"), 120);
  const email = clean(form.get("email"), 200);
  const company = clean(form.get("company"), 160);
  const details = clean(form.get("details"), 4000);
  const consent = form.get("consent") === "on";

  const errors: ContactState["errors"] = {};
  if (!name) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a work email address, such as name@firm.mu.";
  if (!company) errors.company = "Enter your company name.";
  if (!consent) errors.consent = "Tick the box so we can use these details to reply to you.";
  if (Object.keys(errors).length) return { ok: false, message: "Check the highlighted fields.", errors, values: { name, email, company, details } };

  if (!(await turnstileOk(clean(form.get("cf-turnstile-response"), 2048)))) {
    return { ok: false, message: "We could not confirm you are a person. Reload the page and try again.", values: { name, email, company, details } };
  }

  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO || !process.env.CONTACT_FROM) {
    if (process.env.NODE_ENV !== "production") {
      console.info("Contact form (email not configured):", { name, email, company, details });
      return { ok: true, message: `Request sent. We will reply to ${email} to arrange a time.` };
    }
    return { ok: false, message: "The form is not available right now. Email hello@chamarellabs.com instead." };
  }

  try {
    await send(
      process.env.CONTACT_TO,
      `Review request from ${company}`,
      `<p><b>${escape(name)}</b>, ${escape(company)}<br>${escape(email)}</p><p>${escape(details).replace(/\n/g, "<br>")}</p>`,
      email,
    );
    await send(
      email,
      "We have your request",
      `<p>Dear ${escape(name)},</p><p>Thank you for asking for an AI risk review. We will reply shortly to arrange a 20-minute call.</p><p>Chamarel Labs</p>`,
    );
  } catch (err) {
    console.error("Contact form send failed", err);
    return { ok: false, message: "Your request did not send. Try again in a minute, or email hello@chamarellabs.com.", values: { name, email, company, details } };
  }
  return { ok: true, message: `Request sent. We will reply to ${email} to arrange a time.` };
}
