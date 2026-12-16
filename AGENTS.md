
- Echo endpoints (chat, realtime-voice-token) read only DENTIPAY_ECHO_OPENAI_API_KEY, with no fallback; OPENAI_API_KEY is kept untouched as a manual rollback (swap the env name back and redeploy).
- realtime-voice-token picks its OpenAI session from fixed profiles in `realtime-voice-token/session-config.ts` (default, plus one gated on valid x-echo-key + exact channel + exact `realtime_model`); never forward a caller's model string. Why: callers must not choose arbitrary models. Tests: `deno test supabase/functions/realtime-voice-token/session-config.test.ts`.
