import { ELEVENLABS_URL, elevenLabsKey } from "@/lib/server/elevenlabs";

// Voices the user can pick from, trimmed to what the page needs.
export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Use GET." });
  const key = elevenLabsKey(res);
  if (!key) return;

  const upstream = await fetch(`${ELEVENLABS_URL}/voices`, {
    headers: { accept: "application/json", "xi-api-key": key },
  });
  if (!upstream.ok) {
    return res.status(upstream.status).json({ error: `ElevenLabs voices failed (${upstream.status})` });
  }
  const data = await upstream.json();
  const voices = (data.voices ?? []).map((v) => ({
    voice_id: v.voice_id,
    name: v.name,
    preview_url: v.preview_url,
  }));
  res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
  res.status(200).json({ voices });
}
