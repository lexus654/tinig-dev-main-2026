import Link from "next/link";
import { NAV, Wordmark } from "@/components/header/Header";
import style from "./footer.module.css";

export default function Footer() {
  return (
    <footer className={style.footer}>
      <div className={style.inner}>
        <div className={style.brand}>
          <Wordmark light />
          <p>
            Bridging gaps between Deaf and hearing communities with real-time Filipino Sign
            Language translation.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className={style.links}>
            <li>
              <Link href="/">Home</Link>
            </li>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/mission&vision">Mission and vision</Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
