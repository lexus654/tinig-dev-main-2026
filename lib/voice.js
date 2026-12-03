// Text-to-speech for Bihasa. Requests go through this app's API routes,
// which hold the ElevenLabs key on the server.
export async function fetchVoices() {
  const res = await fetch("/api/voices");
  if (!res.ok) throw new Error(`Voices request failed (${res.status})`);
  const data = await res.json();
  return data.voices ?? [];
}

export async function speak(text, voiceId) {
  const res = await fetch("/api/text-to-speech", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, voiceId }),
  });
  if (!res.ok) throw new Error(`Speech request failed (${res.status})`);
  const url = URL.createObjectURL(await res.blob());
  const audio = new Audio(url);
  audio.addEventListener("ended", () => URL.revokeObjectURL(url));
  await audio.play();
}
