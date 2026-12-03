import "../styles/global.css";
import Head from "next/head";
import { Archivo, Atkinson_Hyperlegible, Noto_Sans_Tagalog } from "next/font/google";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});
const body = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});
const baybayin = Noto_Sans_Tagalog({
  subsets: ["tagalog"],
  weight: "400",
  display: "swap",
});

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Tinig: Filipino Sign Language translator</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Tinig translates Filipino Sign Language to speech and speech to signs, with a dictionary of FSL and Baybayin."
        />
        <meta name="theme-color" content="#0038a8" />
      </Head>
      <div className="app">
        <Header />
        <main>
          <Component {...pageProps} />
        </main>
        <Footer />
      </div>
      <style jsx global>{`
        :root {
          --font-display: ${display.style.fontFamily};
          --font-body: ${body.style.fontFamily};
          --font-baybayin: ${baybayin.style.fontFamily};
        }
        .app {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        .app > main {
          flex: 1;
        }
      `}</style>
    </>
  );
}
