// Server-only ElevenLabs access. The key comes from the ELEVENLABS_API_KEY
// environment variable (.env.local locally, Project Settings on Vercel).
export const ELEVENLABS_URL = "https://api.elevenlabs.io/v1";

export function elevenLabsKey(res) {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) {
    res.status(500).json({ error: "ELEVENLABS_API_KEY is not set on the server." });
    return null;
  }
  return key;
}
