import Head from "next/head";
import Image from "next/image";
import banner from "@/assets/missionBanner.png";
import style from "./mission&vision.module.css";

export default function MissionVision() {
  return (
    <>
      <Head>
        <title>Mission and vision · Tinig</title>
      </Head>
      <div className={`page ${style.layout}`}>
        <div className={style.picture}>
          <Image src={banner} alt="People communicating in sign language" sizes="(max-width: 800px) 90vw, 460px" priority />
        </div>
        <div className={style.text}>
          <h1>Our mission and vision</h1>
          <div className={style.block}>
            <h2>Mission</h2>
            <p>
              Enabling seamless real-time sign language translation for enhanced communication and
              accessibility.
            </p>
          </div>
          <div className={style.block}>
            <h2>Vision</h2>
            <p>Bridging gaps, connecting Deaf and hearing communities.</p>
          </div>
        </div>
      </div>
    </>
  );
}
