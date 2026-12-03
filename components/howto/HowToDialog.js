import { useEffect, useRef } from "react";
import Link from "next/link";
import style from "./howto.module.css";

// Video walkthrough for a tool. The YouTube player is only created while the dialog is open.
export default function HowToDialog({ tool, open, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={style.dialog}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="howto-title"
    >
      <div className={style.inner}>
        <div className={style.head}>
          <h2 id="howto-title">How to use {tool.name}</h2>
          <button className={style.close} onClick={onClose} aria-label="Close">
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
              <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className={style.video}>
          {open && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${tool.videoId}?autoplay=1`}
              title={`How to use ${tool.name}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
        <div className={style.foot}>
          <p>{tool.summary}</p>
          <Link className="btn btn-primary" href={tool.href} onClick={onClose}>
            Open {tool.name}
          </Link>
        </div>
      </div>
    </dialog>
  );
}
