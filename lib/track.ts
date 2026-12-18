import posthog from "posthog-js";

type Event = "demo_selected" | "demo_completed" | "faq_opened" | "contact_started" | "contact_submitted" | "booking_opened";

export function track(event: Event, props?: Record<string, string | number>) {
  if (process.env.NEXT_PUBLIC_POSTHOG_KEY) posthog.capture(event, props);
}
