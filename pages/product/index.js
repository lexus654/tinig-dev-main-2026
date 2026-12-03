import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Head from "next/head";
import Script from "next/script";
import { toBaybayin } from "filipino-script-translator";
import VideoCam from "@/components/videoCam/VideoCam";
import ToolHeader from "@/components/toolHeader/ToolHeader";
import { MODEL_GROUPS, MODELS } from "@/lib/models";
import { fetchVoices, speak } from "@/lib/voice";
import { TOOLS } from "@/lib/tools";
import style from "./product.module.css";

const STATUS = {
  idle: "Choose a model to start detecting signs.",
  loading: "Loading the model…",
  detecting: "Detecting. Hold each sign steady in the frame.",
  error: "The model could not load. Check your connection and try another model.",
  "no-camera": "Tinig can't use your camera. Allow camera access in your browser, then reload the page.",
};

export default function Bihasa() {
  const [roboflowReady, setRoboflowReady] = useState(false);
  const [modelId, setModelId] = useState("");
  const [threshold, setThreshold] = useState(0.6);
  const [status, setStatus] = useState("idle");
  const [signs, setSigns] = useState([]);
  const lastSign = useRef(null);

  const [voices, setVoices] = useState([]);
  const [voiceId, setVoiceId] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [speaking, setSpeaking] = useState(false);
  const [speechError, setSpeechError] = useState("");
  const [voicesFailed, setVoicesFailed] = useState(false);

  const chosen = MODELS.find((m) => m.id === modelId);
  const joinWith = chosen ? chosen.joinWith : " ";

  // The detector only needs to restart when the model or threshold changes.
  const model = useMemo(
    () => (chosen && roboflowReady ? { ...chosen, threshold } : null),
    [chosen, threshold, roboflowReady]
  );

  useEffect(() => {
    fetchVoices()
      .then(setVoices)
      .catch((e) => {
        console.error(e);
        setVoicesFailed(true);
      });
  }, []);

  // A sign is added once; holding it does not repeat it.
  // "-" adds a space and "backspace" removes the last sign.
  const handleSign = useCallback((label) => {
    if (label === lastSign.current) return;
    lastSign.current = label;
    if (label === "backspace") setSigns((s) => s.slice(0, -1));
    else setSigns((s) => [...s, label === "-" ? " " : label]);
  }, []);

  const clear = () => {
    setSigns([]);
    lastSign.current = null;
  };

  const text = signs.join(joinWith).replace(/\s+/g, " ").trim();
  const baybayin = text ? toBaybayin(text.toLowerCase()) : "";

  const onSpeak = async () => {
    setSpeechError("");
    setSpeaking(true);
    try {
      await speak(text, voiceId);
    } catch (e) {
      console.error(e);
      setSpeechError("Tinig couldn't speak the text. Try again, or choose another voice.");
    } finally {
      setSpeaking(false);
    }
  };

  const onPreview = () => {
    const voice = voices.find((v) => v.voice_id === voiceId);
    if (voice) setPreviewUrl(voice.preview_url);
  };

  return (
    <>
      <Head>
        <title>Bihasa: sign to voice · Tinig</title>
      </Head>
      <Script
        src="https://cdn.roboflow.com/0.2.26/roboflow.js"
        strategy="afterInteractive"
        onReady={() => setRoboflowReady(true)}
      />
      <div className={`page ${style.page}`}>
        <ToolHeader tool={TOOLS.bihasa} />

        <div className={style.layout}>
          <section className={style.stage} aria-label="Camera">
            <VideoCam model={model} onSign={handleSign} onStatus={setStatus} />
            <p className={style.status} data-status={status} role="status">
              <span className={style.dot} aria-hidden="true" />
              {STATUS[status]}
            </p>
          </section>

          <section className={style.output} aria-label="Translation">
            <div className={style.result}>
              <div>
                <p className={style.resultLabel}>Filipino</p>
                <p className={style.text}>{text || <span className={style.placeholder}>Your signs appear here as text.</span>}</p>
              </div>
              <div>
                <p className={style.resultLabel}>Baybayin</p>
                <p className={`${style.baybayinText} baybayin`} lang="tl-Tglg">
                  {baybayin || <span className={style.placeholder}>ᜆᜒᜈᜒᜄ᜔</span>}
                </p>
              </div>
              <div className={style.resultActions}>
                <button className="btn btn-sun" onClick={onSpeak} disabled={!text || !voiceId || speaking}>
                  {speaking ? "Speaking…" : "Speak aloud"}
                </button>
                <button className="btn btn-ghost" onClick={clear} disabled={signs.length === 0}>
                  Clear text
                </button>
              </div>
              {!voiceId && text && <p className={style.hint}>Choose a voice below to hear it.</p>}
              {speechError && <p className={style.error}>{speechError}</p>}
            </div>

            <div className={style.settings}>
              <label className="field">
                <span>Model</span>
                <select className="select" value={modelId} onChange={(e) => setModelId(e.target.value)}>
                  <option value="">Choose a model</option>
                  {MODEL_GROUPS.map((g) => (
                    <optgroup key={g.label} label={g.label}>
                      {g.models.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>

              <label className="field">
                <span className={style.rangeHead}>
                  Confidence needed
                  <output>{Math.round(threshold * 100)}%</output>
                </span>
                <input
                  className={style.range}
                  type="range"
                  min="0.1"
                  max="0.9"
                  step="0.1"
                  value={threshold}
                  onChange={(e) => setThreshold(+e.target.value)}
                  style={{ "--fill": `${((threshold - 0.1) / 0.8) * 100}%` }}
                />
              </label>

              <div className="field">
                <label htmlFor="voice">
                  <span className={style.fieldLabel}>Voice</span>
                </label>
                <div className={style.voiceRow}>
                  <select id="voice" className="select" value={voiceId} onChange={(e) => setVoiceId(e.target.value)}>
                    <option value="">{voices.length ? "Choose a voice" : voicesFailed ? "Voices unavailable" : "Loading voices…"}</option>
                    {voices.map((v) => (
                      <option key={v.voice_id} value={v.voice_id}>
                        {v.name}
                      </option>
                    ))}
                  </select>
                  <button className="btn btn-quiet" onClick={onPreview} disabled={!voiceId}>
                    Preview
                  </button>
                </div>
                {voicesFailed && (
                  <p className={style.fieldError}>Tinig couldn't load the voice list. Reload the page to try again.</p>
                )}
                {previewUrl && (
                  <audio key={previewUrl} className={style.audio} controls autoPlay src={previewUrl} />
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
