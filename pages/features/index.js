import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import dictionary from "@/assets/dictionary.png";
import clock from "@/assets/clock.png";
import tts from "@/assets/tts.png";
import baybayin from "@/assets/baybayin.png";
import style from "./features.module.css";

const FEATURES = [
  {
    icon: clock,
    name: "Real-time translation",
    text: "Signs are read live from your camera, so conversations keep their pace.",
    link: { href: "/product", label: "Try sign to voice" },
  },
  {
    icon: tts,
    name: "Text to speech",
    text: "Translated Filipino Sign Language is spoken aloud in the voice you choose.",
    link: { href: "/product", label: "Choose a voice" },
  },
  {
    icon: dictionary,
    name: "Dictionary",
    text: "Hundreds of signs by category, from the alphabet to greetings and places in town, for learning FSL and talking with the Deaf community.",
    link: { href: "/dictionary", label: "Browse the dictionary" },
  },
  {
    icon: baybayin,
    name: "Baybayin",
    text: "Every translation and dictionary word is also written in Baybayin, to help keep the Filipino script alive.",
    link: { href: "/dictionary", label: "See words in Baybayin" },
  },
];

export default function Features() {
  return (
    <>
      <Head>
        <title>Features · Tinig</title>
      </Head>
      <div className="page">
        <div className={style.head}>
          <h1>What Tinig does</h1>
          <p className="lede">
            Tinig is built for conversations between Deaf and hearing Filipinos, and for anyone
            learning Filipino Sign Language.
          </p>
        </div>
        <ul className={style.list}>
          {FEATURES.map((f) => (
            <li key={f.name} className={style.item}>
              <div className={style.icon}>
                <Image src={f.icon} alt="" sizes="56px" />
              </div>
              <div className={style.body}>
                <h2>{f.name}</h2>
                <p>{f.text}</p>
                <Link className={style.link} href={f.link.href}>
                  {f.link.label}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
