
- Echo endpoints (chat, realtime-voice-token) read only DENTIPAY_ECHO_OPENAI_API_KEY, with no fallback; OPENAI_API_KEY is kept untouched as a manual rollback (swap the env name back and redeploy).
