import Image from "next/image";
import { toBaybayin } from "filipino-script-translator";
import style from "./signCard.module.css";

// One sign: the animation of how to sign it, the word, and the word in Baybayin.
export default function SignCard({ sign, step }) {
  return (
    <figure className={style.card}>
      <div className={style.media}>
        {step != null && <span className={style.step}>{step}</span>}
        <Image src={sign.image} alt={`How to sign ${sign.name}`} sizes="(max-width: 600px) 45vw, 220px" unoptimized />
      </div>
      <figcaption className={style.caption}>
        <span className={style.word}>{sign.name.toLowerCase()}</span>
        <span className={`${style.baybayin} baybayin`} lang="tl-Tglg">
          {toBaybayin(sign.name.toLowerCase())}
        </span>
      </figcaption>
    </figure>
  );
}

export function MissingSign({ text, step }) {
  return (
    <div className={style.missing}>
      {step != null && <span className={style.step}>{step}</span>}
      <p>
        No sign yet for <strong>{text}</strong>
      </p>
    </div>
  );
}
