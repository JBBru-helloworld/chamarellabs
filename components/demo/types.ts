export type DemoEvent = { at: number; step: number } & (
  | { type: "file"; name: string; meta: string }
  | { type: "field"; label: string; value: string; masked?: string }
  | { type: "check"; status: "pass" | "flag" | "block"; label: string }
  | { type: "message"; from: string; text: string }
  | { type: "redact"; segments: { text: string; mask?: string }[] }
  | { type: "draft"; to: string; body: string }
  | { type: "log"; text: string }
);

export type Scenario = {
  id: string;
  tab: string;
  title: string;
  steps: { name: string; body: string }[];
  events: DemoEvent[];
};

// Time after an event appears before its mask is applied.
export const MASK_DELAY = 700;
