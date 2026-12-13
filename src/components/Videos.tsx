"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Reel = { src: string; poster: string; title: string; place: string };

const reels: Reel[] = [
  { src: "/videos/job-atlanta.mp4", poster: "/videos/job-atlanta.jpg", title: "Loading Out A Job Site", place: "Atlanta, GA" },
  { src: "/videos/loaded-trailer.mp4", poster: "/videos/loaded-trailer.jpg", title: "Carport Cleanout", place: "Metro Atlanta" },
  { src: "/videos/demo-day.mp4", poster: "/videos/demo-day.jpg", title: "Interior Tear-Out", place: "Demo Day" },
  { src: "/videos/job-cumming.mp4", poster: "/videos/job-cumming.jpg", title: "On Site And Ready", place: "Cumming, GA" },
  { src: "/videos/on-the-road.mp4", poster: "/videos/on-the-road.jpg", title: "Headed To The Next Haul", place: "On The Road" },
];

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  );
}
function ExpandIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
  );
}

/* One reel in the strip: muted loop while on screen, opens the viewer on tap. */
function ReelCard({ reel, onOpen }: { reel: Reel; onOpen: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          v.preload = "auto";
          v.play().then(() => setLive(true)).catch(() => {});
        } else v.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <button type="button" className="reel" onClick={onOpen} aria-label={`Watch: ${reel.title}`}>
      <Image src={reel.poster} alt={`${reel.title}, ${reel.place}`} fill sizes="(max-width: 700px) 62vw, (max-width: 1100px) 38vw, 230px" className="reel-still" />
      <video
        ref={ref}
        className={live ? "reel-video is-live" : "reel-video"}
        src={reel.src}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        tabIndex={-1}
        aria-hidden="true"
      />
      <span className="reel-shade" aria-hidden="true" />
      <span className="reel-expand" aria-hidden="true">
        <ExpandIcon />
      </span>
      <span className="reel-meta">
        <span className="reel-place">
          <PinIcon />
          {reel.place}
        </span>
        <span className="reel-title">{reel.title}</span>
      </span>
    </button>
  );
}

/* Full-screen viewer with our own controls (no browser player chrome). */
function Viewer({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (d: number) => void }) {
  const reel = reels[index];
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
      if (e.key === " ") {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose, onStep]);

  useEffect(() => {
    setProgress(0);
    setPlaying(true);
    ref.current?.play().catch(() => setPlaying(false));
  }, [index]);

  const toggle = useCallback(() => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  }, []);

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const v = ref.current;
    if (!v || !v.duration) return;
    const r = e.currentTarget.getBoundingClientRect();
    v.currentTime = ((e.clientX - r.left) / r.width) * v.duration;
  };

  return (
    <div className="viewer" role="dialog" aria-modal="true" aria-label={reel.title} onClick={onClose}>
      <div className="viewer-stage" onClick={(e) => e.stopPropagation()}>
        <video
          key={reel.src}
          ref={ref}
          className="viewer-video"
          src={reel.src}
          poster={reel.poster}
          muted
          loop
          playsInline
          autoPlay
          disablePictureInPicture
          onClick={toggle}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration) setProgress(v.currentTime / v.duration);
          }}
        />
        {!playing && (
          <button type="button" className="viewer-bigplay" onClick={toggle} aria-label="Play">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        )}
        <div className="viewer-top">
          <span className="reel-place">
            <PinIcon />
            {reel.place}
          </span>
          <span className="viewer-count">
            {index + 1} / {reels.length}
          </span>
        </div>
        <div className="viewer-bottom">
          <span className="viewer-title">{reel.title}</span>
          <div className="viewer-controls">
            <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
              {playing ? (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
            <div className="viewer-bar" onClick={seek} role="presentation">
              <span style={{ width: `${progress * 100}%` }} />
            </div>
          </div>
        </div>
      </div>
      <button type="button" className="viewer-close" onClick={onClose} aria-label="Close video">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      <button type="button" className="viewer-nav prev" onClick={(e) => { e.stopPropagation(); onStep(-1); }} aria-label="Previous video">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <button type="button" className="viewer-nav next" onClick={(e) => { e.stopPropagation(); onStep(1); }} aria-label="Next video">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}

export function Videos() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + reels.length) % reels.length)), []);

  return (
    <section className="section reels-band" id="videos">
      <div className="wrap">
        <div className="reels-head">
          <div className="section-head">
            <span className="kicker">Real Jobs, Real Crew</span>
            <h2>Watch Our Crew At Work Across Metro Atlanta</h2>
          </div>
          <p className="reels-note">
            No stock photos. Every clip is one of our own trucks, trailers and crew on a real job. Tap any video to watch it full screen.
          </p>
        </div>
      </div>
      <div className="reels-track">
        {reels.map((r, i) => (
          <ReelCard key={r.src} reel={r} onOpen={() => setOpen(i)} />
        ))}
      </div>
      {open !== null && <Viewer index={open} onClose={close} onStep={step} />}
    </section>
  );
}
