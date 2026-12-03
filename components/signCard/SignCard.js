import { toBaybayin } from "filipino-script-translator";
import SignMedia from "./SignMedia";
import style from "./signCard.module.css";

// One sign: the looping video of how to sign it, the word, and the word in Baybayin.
export default function SignCard({ sign, step }) {
  return (
    <figure className={style.card}>
      <div className={style.media}>
        {step != null && <span className={style.step}>{step}</span>}
        <SignMedia sign={sign} alt={`How to sign ${sign.name}`} />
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
