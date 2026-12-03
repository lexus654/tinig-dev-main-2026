// ElevenLabs text-to-speech, used by Bihasa.
// NOTE: the key is still in the browser for now; moving it server-side is a planned later step.
const ELEVENLABS_KEY = "748cced56ea45b07f298dcf7e3e55ab4";

export async function fetchVoices() {
  const res = await fetch("https://api.elevenlabs.io/v1/voices", {
    headers: { accept: "application/json", "xi-api-key": ELEVENLABS_KEY },
  });
  if (!res.ok) throw new Error(`Voices request failed (${res.status})`);
  const data = await res.json();
  return data.voices ?? [];
}

export async function speak(text, voiceId) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: "POST",
    headers: { "xi-api-key": ELEVENLABS_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({
      model_id: "eleven_monolingual_v1",
      text,
      voice_settings: { similarity_boost: 0.6, stability: 0.25, style: 0, use_speaker_boost: false },
    }),
  });
  if (!res.ok) throw new Error(`Speech request failed (${res.status})`);
  const url = URL.createObjectURL(await res.blob());
  const audio = new Audio(url);
  audio.addEventListener("ended", () => URL.revokeObjectURL(url));
  await audio.play();
}
