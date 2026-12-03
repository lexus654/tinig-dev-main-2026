import Head from "next/head";
import TeamGrid from "@/components/team/TeamGrid";
import style from "./team.module.css";

export default function Team() {
  return (
    <>
      <Head>
        <title>Team · Tinig</title>
      </Head>
      <div className="page">
        <div className={style.head}>
          <h1>Meet the team</h1>
          <p className="lede">
            Six students who designed, built and trained Tinig, from the web app to the sign
            detection models.
          </p>
        </div>
        <TeamGrid />
      </div>
    </>
  );
}
