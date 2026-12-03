import Image from "next/image";
import style from "./team.module.css";
import aby from "@/assets/teams/ABEGAIL.jpg";
import trisha from "@/assets/teams/ROMEN.jpg";
import ron from "@/assets/teams/RONALD.jpg";
import jash from "@/assets/teams/JASHA.jpg";
import doma from "@/assets/teams/DUMA.jpg";
import eirand from "@/assets/teams/EIRAND.jpg";

export const TEAM = [
  { name: "Aby", role: "Web designer", photo: aby },
  { name: "Trisha", role: "UI developer", photo: trisha },
  { name: "Ron", role: "Web developer", photo: ron },
  { name: "Jash", role: "Data analyst", photo: jash },
  { name: "Doma", role: "ML supervisor", photo: doma },
  { name: "Eirand", role: "ML engineer", photo: eirand },
];

export default function TeamGrid() {
  return (
    <ul className={style.grid}>
      {TEAM.map((m) => (
        <li key={m.name} className={style.member}>
          <div className={style.photo}>
            <Image
              src={m.photo}
              alt={`${m.name}, ${m.role}`}
              sizes="(max-width: 600px) 45vw, (max-width: 1000px) 30vw, 190px"
            />
          </div>
          <p className={style.name}>{m.name}</p>
          <p className={style.role}>{m.role}</p>
        </li>
      ))}
    </ul>
  );
}
