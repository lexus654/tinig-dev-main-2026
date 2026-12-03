// Server-side text-to-speech proxy (not used by the pages yet; the key moves here in a later step).
export default async function handler(req, res) {
  try {
    const selectedVoiceId = "2EiwWnXFnvU5JabPnv8n";
    const message = req.body.text;
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${selectedVoiceId}`, {
      method: "POST",
      headers: {
        accept: "audio/mpeg",
        "Content-Type": "application/json",
        "xi-api-key": "88c5d93956a921db7882f5735a25784f",
      },
      body: JSON.stringify({
        text: message,
        voice_settings: { stability: 0, similarity_boost: 0 },
      }),
    });

    if (!response.ok) {
      throw new Error("Something went wrong");
    }

    res.setHeader("Content-Type", "audio/mpeg");
    res.status(200).send(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
