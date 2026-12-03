import { useEffect, useRef, useState } from "react";

// Looping sign video that only downloads and plays while it is on screen.
export default function SignMedia({ sign, alt }) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !sign.video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          el.play?.().catch(() => {});
        } else {
          el.pause?.();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [sign.video]);

  if (!sign.video) {
    return <img ref={ref} src={sign.poster} alt={alt} loading="lazy" decoding="async" width="480" height="480" />;
  }
  return (
    <video
      ref={ref}
      src={near ? sign.video : undefined}
      poster={sign.poster}
      muted
      loop
      playsInline
      autoPlay
      preload="none"
      aria-label={alt}
      width="480"
      height="480"
    />
  );
}
