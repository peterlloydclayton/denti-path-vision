import { assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import {
  DEFAULT_PROFILE,
  hasValidEchoKey,
  INTERACTIVE_DEMO_PROFILE,
  selectRealtimeProfile,
} from "./session-config.ts";

const demoBody = { channel: "interactive-demo", realtime_model: "gpt-realtime-2.1" };

Deno.test("interactive-demo with valid echo key and exact model gets the 2.1 profile", () => {
  const p = selectRealtimeProfile(demoBody, true);
  assertEquals(p.model, "gpt-realtime-2.1");
  assertEquals(p.voice, "sage");
  assertEquals(p.transcription, { model: "gpt-transcribe", language: "en" });
  assertEquals(p.turn_detection, {
    type: "server_vad",
    threshold: 0.53,
    prefix_padding_ms: 300,
    silence_duration_ms: 700,
    create_response: true,
    interrupt_response: true,
  });
});

Deno.test("without a valid echo key the default profile is kept", () => {
  assertEquals(selectRealtimeProfile(demoBody, false), DEFAULT_PROFILE);
});

Deno.test("other channels, missing or different models keep the default profile", () => {
  const cases: Record<string, unknown>[] = [
    {},
    { channel: "interactive-demo" },
    { realtime_model: "gpt-realtime-2.1" },
    { channel: "dental-docs-hub", realtime_model: "gpt-realtime-2.1" },
    { channel: "Interactive-Demo", realtime_model: "gpt-realtime-2.1" },
    { channel: " interactive-demo", realtime_model: "gpt-realtime-2.1" },
    { channel: "interactive-demo", realtime_model: "gpt-realtime-2" },
    { channel: "interactive-demo", realtime_model: "gpt-4o-realtime-preview" },
    { channel: "interactive-demo", model: "gpt-realtime-2.1" },
  ];
  for (const body of cases) {
    const p = selectRealtimeProfile(body, true);
    assertEquals(p, DEFAULT_PROFILE);
    assertEquals(p.model, "gpt-realtime");
  }
});

Deno.test("echo key must be nonempty and match exactly", () => {
  assertEquals(hasValidEchoKey("abc", "abc"), true);
  assertEquals(hasValidEchoKey("abc", "abd"), false);
  assertEquals(hasValidEchoKey("", ""), false);
  assertEquals(hasValidEchoKey(null, "abc"), false);
  assertEquals(hasValidEchoKey("abc", undefined), false);
});

Deno.test("profiles are distinct fixed objects", () => {
  assertEquals(INTERACTIVE_DEMO_PROFILE.name, "interactive-demo");
  assertEquals(DEFAULT_PROFILE.turn_detection, {
    type: "server_vad",
    threshold: 0.8,
    prefix_padding_ms: 500,
    silence_duration_ms: 1500,
  });
});
