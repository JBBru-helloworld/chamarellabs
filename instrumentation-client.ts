import posthog from "posthog-js";

// Cookieless, EU-hosted analytics. No banner needed; enable cookieless mode in the PostHog project settings too.
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
if (key) {
  posthog.init(key, {
    api_host: "/ingest",
    ui_host: "https://eu.posthog.com",
    defaults: "2026-08-30",
    cookieless_mode: "always",
    person_profiles: "never",
    internal_or_test_user_hostname: null,
    respect_dnt: true,
    disable_session_recording: true,
    capture_pageleave: true,
  });
}
