import { useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import style from "./video.module.css";

const DETECT_EVERY_MS = 800;
const ASPECT = 3 / 4; // height / width

// Live camera with Roboflow sign detection drawn on top.
// Calls onSign(label) with the top prediction on every detection tick.
export default function VideoCam({ model, onSign, onStatus }) {
  const frameRef = useRef(null);
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const [width, setWidth] = useState(0);
  const height = Math.round(width * ASPECT);

  // Latest callbacks, so the detection loop never needs restarting when they change.
  const onSignRef = useRef(onSign);
  const onStatusRef = useRef(onStatus);
  onSignRef.current = onSign;
  onStatusRef.current = onStatus;

  // Size the camera to its frame.
  useEffect(() => {
    const frame = frameRef.current;
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.floor(entry.contentRect.width));
    });
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  // Load the chosen model and run detection until the model changes or the page closes.
  useEffect(() => {
    const status = (s) => onStatusRef.current?.(s);
    if (!model) {
      status("idle");
      return;
    }
    if (typeof window === "undefined" || !window.roboflow) {
      status("error");
      return;
    }

    let cancelled = false;
    let timer = null;
    let loaded = null;
    status("loading");

    window.roboflow
      .auth({ publishable_key: model.apiKey })
      .load({ model: model.modelKey, version: model.version })
      .then((m) => {
        if (cancelled) {
          m.teardown?.();
          return;
        }
        loaded = m;
        m.configure({ threshold: model.threshold });
        status("detecting");
        timer = setInterval(async () => {
          const video = webcamRef.current?.video;
          if (!video || video.readyState < 2) return;
          const predictions = await m.detect(video);
          if (cancelled) return;
          draw(predictions);
          if (predictions.length > 0) onSignRef.current?.(predictions[0].class);
        }, DETECT_EVERY_MS);
      })
      .catch((error) => {
        console.error("Could not load the model:", error);
        if (!cancelled) status("error");
      });

    return () => {
      cancelled = true;
      clearInterval(timer);
      loaded?.teardown?.();
      clear();
    };
  }, [model]);

  const clear = () => {
    const canvas = canvasRef.current;
    canvas?.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
  };

  // Boxes come back in the video element's displayed size, which the canvas matches.
  const draw = (predictions) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 3;
    ctx.font = "700 15px system-ui, sans-serif";
    for (const p of predictions) {
      const { x, y, width: w, height: h } = p.bbox;
      const left = x - w / 2;
      const top = y - h / 2;
      ctx.strokeStyle = "#fcd116";
      ctx.strokeRect(left, top, w, h);
      const label = `${p.class} ${Math.round(p.confidence * 100)}%`;
      const tw = ctx.measureText(label).width + 12;
      ctx.fillStyle = "#fcd116";
      ctx.fillRect(left - 1.5, Math.max(0, top - 24), tw, 24);
      ctx.fillStyle = "#0f1b3d";
      ctx.fillText(label, left + 5, Math.max(17, top - 7));
    }
  };

  return (
    <div ref={frameRef} className={style.frame} style={{ aspectRatio: `${1 / ASPECT}` }}>
      {width > 0 && (
        <>
          <Webcam
            ref={webcamRef}
            audio={false}
            width={width}
            height={height}
            mirrored={false}
            screenshotFormat="image/jpeg"
            className={style.video}
            onUserMediaError={() => onStatusRef.current?.("no-camera")}
          />
          <canvas ref={canvasRef} className={style.canvas} width={width} height={height} />
        </>
      )}
    </div>
  );
}
