// Fixed realtime session profiles. Callers never choose a model string freely:
// a request either matches a known profile exactly or gets the default.

export interface RealtimeProfile {
  name: "default" | "interactive-demo";
  model: string;
  voice: string;
  transcription: { model: string; language: string };
  turn_detection: Record<string, unknown>;
}

export const DEFAULT_PROFILE: RealtimeProfile = {
  name: "default",
  model: "gpt-realtime",
  voice: "sage",
  transcription: { model: "whisper-1", language: "en" },
  turn_detection: {
    type: "server_vad",
    threshold: 0.8,
    prefix_padding_ms: 500,
    silence_duration_ms: 1500,
  },
};

export const INTERACTIVE_DEMO_PROFILE: RealtimeProfile = {
  name: "interactive-demo",
  model: "gpt-realtime-2.1",
  voice: "sage",
  transcription: { model: "gpt-transcribe", language: "en" },
  turn_detection: {
    type: "server_vad",
    threshold: 0.53,
    prefix_padding_ms: 300,
    silence_duration_ms: 700,
    create_response: true,
    interrupt_response: true,
  },
};

/** True only when the request carries the shared x-echo-key and it matches a nonempty configured key. */
export function hasValidEchoKey(headerValue: string | null, configuredKey: string | undefined): boolean {
  return typeof headerValue === "string" && headerValue.length > 0 &&
    typeof configuredKey === "string" && configuredKey.length > 0 &&
    headerValue === configuredKey;
}

/**
 * Picks the session profile. The interactive-demo profile needs all three:
 * a valid x-echo-key, channel exactly "interactive-demo" and realtime_model
 * exactly "gpt-realtime-2.1". Anything else gets the default profile.
 */
export function selectRealtimeProfile(
  body: Record<string, unknown> | null | undefined,
  echoKeyValid: boolean,
): RealtimeProfile {
  if (
    echoKeyValid === true &&
    body?.channel === "interactive-demo" &&
    body?.realtime_model === "gpt-realtime-2.1"
  ) {
    return INTERACTIVE_DEMO_PROFILE;
  }
  return DEFAULT_PROFILE;
}
