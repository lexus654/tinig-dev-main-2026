import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import style from "./header.module.css";

export const NAV = [
  { href: "/product", label: "Sign to voice" },
  { href: "/speech", label: "Voice to sign" },
  { href: "/dictionary", label: "Dictionary" },
  { href: "/features", label: "Features" },
  { href: "/team", label: "Team" },
];

export function Wordmark({ light = false }) {
  return (
    <span className={`${style.wordmark} ${light ? style.light : ""}`}>
      <span className={`${style.glyph} baybayin`} aria-hidden="true">
        ᜆᜒᜈᜒᜄ᜔
      </span>
      Tinig
    </span>
  );
}

export default function Header() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  // Close the phone menu after navigating.
  useEffect(() => {
    const close = () => setOpen(false);
    router.events.on("routeChangeStart", close);
    return () => router.events.off("routeChangeStart", close);
  }, [router.events]);

  return (
    <header className={style.header}>
      <div className={style.bar}>
        <Link href="/" className={style.home} aria-label="Tinig home">
          <Wordmark />
        </Link>
        <button
          className={style.toggle}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((o) => !o)}
        >
          <span className={style.toggleBars} data-open={open} aria-hidden="true" />
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={style.nav} data-open={open}>
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={router.pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
