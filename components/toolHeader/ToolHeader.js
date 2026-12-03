import { useState } from "react";
import Image from "next/image";
import HowToDialog from "@/components/howto/HowToDialog";
import style from "./toolHeader.module.css";

export default function ToolHeader({ tool }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={style.head}>
      <Image className={style.emblem} src={tool.emblem} alt="" sizes="72px" priority />
      <div className={style.text}>
        <h1>
          {tool.name}
          <span className={style.direction}>{tool.direction}</span>
        </h1>
        <p>{tool.summary}</p>
      </div>
      <button className={`btn btn-quiet ${style.how}`} onClick={() => setOpen(true)}>
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
          <path d="M5 3.5v11l9-5.5z" fill="currentColor" />
        </svg>
        How it works
      </button>
      {open && <HowToDialog tool={tool} open onClose={() => setOpen(false)} />}
    </div>
  );
}
