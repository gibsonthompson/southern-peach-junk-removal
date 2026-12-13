"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * A still photo that turns into a short muted looping clip while it is on screen.
 * The still doubles as the poster, so the page looks right before video loads,
 * with reduced motion on, or if autoplay is blocked.
 */
export function LoopMedia({
  src,
  alt,
  clip,
  sizes,
  priority = false,
}: {
  src: string;
  alt: string;
  clip?: string;
  sizes: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || !clip) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload !== "auto") v.preload = "auto";
          v.play().then(() => setLive(true)).catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: "120px 0px", threshold: 0.15 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [clip]);

  return (
    <>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="lm-still" />
      {clip && (
        <video
          ref={ref}
          className={live ? "lm-clip is-live" : "lm-clip"}
          src={clip}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
        />
      )}
    </>
  );
}
