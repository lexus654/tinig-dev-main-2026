import bihasaEmblem from "@/assets/feratureLogo/feat1.webp";
import diktaEmblem from "@/assets/feratureLogo/feat2.webp";

// The two translators. videoId is the YouTube walkthrough shown in "How it works".
export const TOOLS = {
  bihasa: {
    name: "Bihasa",
    direction: "Sign to voice",
    summary:
      "Sign in front of your camera. Bihasa reads Filipino Sign Language, writes it out in Filipino and Baybayin, then speaks it aloud.",
    href: "/product",
    videoId: "PF0mryOW3_I",
    emblem: bihasaEmblem,
  },
  dikta: {
    name: "Dikta",
    direction: "Voice to sign",
    summary:
      "Speak in Filipino. Dikta listens, writes down what you said, and shows the signs for it one after another.",
    href: "/speech",
    videoId: "DbBrnUsrkQE",
    emblem: diktaEmblem,
  },
};
