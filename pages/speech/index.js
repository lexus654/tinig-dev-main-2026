import { useEffect, useRef, useState } from "react";
import Head from "next/head";
import ToolHeader from "@/components/toolHeader/ToolHeader";
import SignCard, { MissingSign } from "@/components/signCard/SignCard";
import { matchSigns } from "@/lib/matchSigns";
import { TOOLS } from "@/lib/tools";
import style from "./speech.module.css";

export default function Dikta() {
  const recognitionRef = useRef(null);
  const [supported, setSupported] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [steps, setSteps] = useState(null);

  useEffect(() => {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      setSupported(false);
      return;
    }
    const recognition = new Recognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "fil-PH"; // Filipino (Philippines)
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = (e) => {
      console.error("Speech recognition error:", e.error);
      setIsListening(false);
    };
    recognition.onresult = (event) => {
      setTranscript(
        Array.from(event.results)
          .map((r) => r[0].transcript)
          .join("")
      );
    };
    recognitionRef.current = recognition;
    return () => recognition.abort();
  }, []);

  const toggleListening = () => {
    const recognition = recognitionRef.current;
    if (!recognition) return;
    if (isListening) {
      recognition.stop();
    } else {
      setTranscript("");
      setSteps(null);
      recognition.start();
    }
  };

  const translate = () => {
    recognitionRef.current?.stop();
    setSteps(matchSigns(transcript));
  };

  const matched = steps ? steps.filter((s) => s.sign).length : 0;

  return (
    <>
      <Head>
        <title>Dikta: voice to sign · Tinig</title>
      </Head>
      <div className={`page ${style.page}`}>
        <ToolHeader tool={TOOLS.dikta} />

        <section className={style.panel} aria-label="Speech input">
          <div className={style.micCol}>
            <button
              className={style.mic}
              data-listening={isListening}
              onClick={toggleListening}
              disabled={!supported}
              aria-pressed={isListening}
            >
              <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
                <rect x="13" y="4" width="14" height="22" rx="7" fill="currentColor" />
                <path d="M8 19a12 12 0 0 0 24 0M20 31v6M13 37h14" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
              <span>{isListening ? "Stop listening" : "Start listening"}</span>
            </button>
            <p className={style.micStatus} role="status">
              {!supported
                ? "This browser can't listen. Use Chrome or Edge, or type below."
                : isListening
                  ? "Listening in Filipino…"
                  : "Press the microphone and speak."}
            </p>
          </div>

          <div className={style.textCol}>
            <label htmlFor="transcript" className={style.label}>
              What you said
            </label>
            <textarea
              id="transcript"
              className={`input ${style.transcript}`}
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Your words appear here as you speak. You can also type or fix them."
              rows={4}
            />
            <div className={style.actions}>
              <button className="btn btn-primary" onClick={translate} disabled={!transcript.trim()}>
                Show the signs
              </button>
              {steps && (
                <p className={style.summary}>
                  {matched} of {steps.length} {steps.length === 1 ? "word" : "words"} have a sign
                </p>
              )}
            </div>
          </div>
        </section>

        {steps && steps.length > 0 && (
          <section aria-label="Signs" className={style.results}>
            <h2 className={style.resultsTitle}>Sign it in this order</h2>
            <ol className={style.grid}>
              {steps.map((s, i) => (
                <li key={i}>
                  {s.sign ? <SignCard sign={s.sign} step={i + 1} /> : <MissingSign text={s.text} step={i + 1} />}
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </>
  );
}
