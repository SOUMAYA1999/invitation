"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { wedding as w } from "@/config/wedding";

export default function Invitation({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null), audio = useRef<HTMLAudioElement>(null);
  const [open, setOpen] = useState(false), [gone, setGone] = useState(false), [playing, setPlaying] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "" : "hidden";
    if (!open) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach(el =>
        gsap.from(el, { autoAlpha: 0, y: 28, duration: 0.9, scrollTrigger: { trigger: el, start: "top 88%" } }));
      gsap.utils.toArray<SVGPathElement>(".sprig path").forEach(p =>
        gsap.fromTo(p, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2, scrollTrigger: { trigger: p, start: "top 90%" } }));
      gsap.to("[data-parallax]", { yPercent: 5, ease: "none", scrollTrigger: { trigger: "[data-parallax]", start: "top top", end: "bottom top", scrub: true } });
    });
    return () => mm.revert();
  }, [open]);

  const enter = () => {
    const done = () => { setOpen(true); setGone(true); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return done();
    gsap.timeline({ onComplete: done })
      .to(".seal", { scale: 0.6, autoAlpha: 0, duration: 0.4 })
      .to(".door-l", { xPercent: -101, duration: 1.4, ease: "power3.inOut" })
      .to(".door-r", { xPercent: 101, duration: 1.4, ease: "power3.inOut" }, "<");
  };
  const toggle = () => {
    const a = audio.current!;
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    else { a.pause(); setPlaying(false); }
  };

  return (
    <div ref={root}>
      {!gone && (
        <button onClick={enter} aria-label="Open the invitation" className="fixed inset-0 z-50 cursor-pointer overflow-hidden">
          {["door-l left-0 border-r", "door-r right-0 border-l"].map(c => <span key={c} className={`${c} absolute inset-y-0 w-1/2 border-sage bg-champagne shadow-xl`}/>)}
          <span className="seal relative flex h-full flex-col items-center justify-center gap-8">
            <span className="text-2xl">You are invited</span>
            <span className="grid size-40 place-items-center rounded-full border-4 border-double border-ivory bg-sage font-script text-5xl text-ivory shadow-lg">{w.initials}</span>
            <span>Tap to open</span>
          </span>
        </button>
      )}
      <div inert={!open}>{children}</div>
      {w.music && <>
        <audio ref={audio} src={w.music} loop preload="none"/>
        {open && <button onClick={toggle} aria-pressed={playing} className="btn fixed bottom-4 right-4 z-20 bg-ivory">{playing ? "Pause music" : "Play music"}</button>}
      </>}
    </div>
  );
}
