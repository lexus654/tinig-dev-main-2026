import { ELEVENLABS_URL, elevenLabsKey } from "@/lib/server/elevenlabs";

const MAX_CHARS = 500; // guards the account's monthly character quota

// POST { text, voiceId } -> audio/mpeg
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Use POST." });
  const key = elevenLabsKey(res);
  if (!key) return;

  const { text, voiceId } = req.body ?? {};
  if (typeof text !== "string" || !text.trim()) return res.status(400).json({ error: "Missing text." });
  if (text.length > MAX_CHARS) return res.status(400).json({ error: `Text is over ${MAX_CHARS} characters.` });
  if (typeof voiceId !== "string" || !/^[A-Za-z0-9]{10,40}$/.test(voiceId)) {
    return res.status(400).json({ error: "Invalid voice." });
  }

  const upstream = await fetch(`${ELEVENLABS_URL}/text-to-speech/${voiceId}`, {
    method: "POST",
    headers: { accept: "audio/mpeg", "Content-Type": "application/json", "xi-api-key": key },
    body: JSON.stringify({
      model_id: "eleven_multilingual_v2",
      text,
      voice_settings: { similarity_boost: 0.6, stability: 0.25, style: 0, use_speaker_boost: false },
    }),
  });
  if (!upstream.ok) {
    const detail = await upstream.text();
    console.error("ElevenLabs TTS failed:", upstream.status, detail.slice(0, 300));
    return res.status(upstream.status).json({ error: `ElevenLabs speech failed (${upstream.status})` });
  }
  res.setHeader("Content-Type", "audio/mpeg");
  res.status(200).send(Buffer.from(await upstream.arrayBuffer()));
}
