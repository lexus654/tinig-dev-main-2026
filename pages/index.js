import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import style from "./indexHome.module.css";
import homeBanner from "@/assets/homeBanner.png";
import handAlphabet from "@/assets/signLanguage.png";
import HowToDialog from "@/components/howto/HowToDialog";
import TeamGrid from "@/components/team/TeamGrid";
import { TOOLS } from "@/lib/tools";
import { CATEGORIES } from "@/lib/signs";

const SIGN_COUNT = CATEGORIES.reduce((n, c) => n + c.items.length, 0);

export default function HomePage() {
  const [howTo, setHowTo] = useState(null);

  return (
    <>
      <section className={style.hero}>
        <span className={`${style.heroGlyph} baybayin`} aria-hidden="true">
          ᜆᜒᜈᜒᜄ᜔
        </span>
        <div className={style.heroInner}>
          <div className={style.heroText}>
            <h1>Bridge the communication barrier with Tinig.</h1>
            <p className={style.heroLede}>
              Your hands become the voice that speaks your thoughts. Tinig turns Filipino Sign
              Language into speech, and speech into signs.
            </p>
            <div className={style.heroActions}>
              <Link className="btn btn-sun" href={TOOLS.bihasa.href}>
                Start signing
              </Link>
              <Link className="btn btn-ghost" href="/dictionary">
                Learn the signs
              </Link>
            </div>
          </div>
          <div className={style.heroPicture}>
            <span className={style.sun} aria-hidden="true" />
            <Image
              src={homeBanner}
              alt="A girl signing in Filipino Sign Language"
              priority
              sizes="(max-width: 860px) 90vw, 520px"
            />
          </div>
        </div>
      </section>

      <section className={style.tools} aria-labelledby="tools-title">
        <div className={style.sectionHead}>
          <h2 id="tools-title">Two translators, one for each direction.</h2>
        </div>
        <div className={style.toolGrid}>
          {Object.entries(TOOLS).map(([key, tool]) => (
            <article key={key} className={style.tool}>
              <Image className={style.emblem} src={tool.emblem} alt="" sizes="140px" />
              <div className={style.toolBody}>
                <p className={style.direction}>{tool.direction}</p>
                <h3>{tool.name}</h3>
                <p>{tool.summary}</p>
                <div className={style.toolActions}>
                  <Link className="btn btn-primary" href={tool.href}>
                    Open {tool.name}
                  </Link>
                  <button className="btn btn-quiet" onClick={() => setHowTo(key)}>
                    How it works
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={style.learn} aria-labelledby="learn-title">
        <div className={style.learnInner}>
          <div className={style.learnText}>
            <h2 id="learn-title">Learn Filipino Sign Language and Baybayin today.</h2>
            <p className="lede">
              The dictionary shows how to sign {SIGN_COUNT} words and phrases, from the alphabet
              and numbers to greetings, food and getting around town. Every word is also written
              in Baybayin.
            </p>
            <Link className="btn btn-primary" href="/dictionary">
              Open the dictionary
            </Link>
          </div>
          <ul className={style.stats}>
            <li>
              <strong>{SIGN_COUNT}</strong> signs
            </li>
            <li>
              <strong>{CATEGORIES.length}</strong> categories
            </li>
            <li>
              <strong className="baybayin">ᜊᜌ᜔ᜊᜌᜒᜈ᜔</strong> for every word
            </li>
          </ul>
        </div>
        <div className={style.alphabet}>
          <Image src={handAlphabet} alt="The Filipino Sign Language alphabet, A to Z" sizes="100vw" />
        </div>
      </section>

      <section className={style.team} aria-labelledby="team-title">
        <div className={style.sectionHead}>
          <h2 id="team-title">The team behind Tinig.</h2>
        </div>
        <TeamGrid />
      </section>

      {howTo && <HowToDialog tool={TOOLS[howTo]} open onClose={() => setHowTo(null)} />}
    </>
  );
}
