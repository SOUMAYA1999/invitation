"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { wedding as w } from "@/config/wedding";

export default function Invitation({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null), audio = useRef<HTMLAudioElement>(null), busy = useRef(false);
  const [open, setOpen] = useState(false), [playing, setPlaying] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "" : "hidden";
    if (!open) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach(el =>
        gsap.from(el, { autoAlpha: 0, y: 30, duration: 1, scrollTrigger: { trigger: el, start: "top 88%" } }));
    });
    return () => mm.revert();
  }, [open]);

  const enter = () => {
    if (busy.current) return;
    busy.current = true;
    if (w.music) audio.current?.play().then(() => setPlaying(true)).catch(() => {});
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setOpen(true);
    gsap.timeline({ onComplete: () => setOpen(true) })
      .to(".hint", { autoAlpha: 0, duration: 0.4 })
      .to(".door-l", { xPercent: -101, duration: 1.8, ease: "power2.inOut" })
      .to(".door-r", { xPercent: 101, duration: 1.8, ease: "power2.inOut" }, "<")
      .fromTo(".scene", { scale: 0.92 }, { scale: 1.04, duration: 3 }, "<")
      .from(".names", { autoAlpha: 0, y: 20, duration: 0.8 }, "-=1.6")
      .to(".gate", { autoAlpha: 0, duration: 0.8 }, "+=1");
  };
  const toggle = () => {
    const a = audio.current!;
    if (a.paused) { a.play(); setPlaying(true); } else { a.pause(); setPlaying(false); }
  };

  return (
    <div ref={root} className="mx-auto max-w-[430px] bg-ivory shadow-2xl">
      {!open && (
        <button onClick={enter} aria-label="افتح الدعوة" className="gate fixed inset-y-0 left-1/2 z-50 w-full max-w-[430px] -translate-x-1/2 cursor-pointer overflow-hidden">
          <img src={w.hero} alt="" className="scene absolute inset-0 h-full w-full object-cover"/>
          <span className="names absolute inset-x-0 bottom-0 bg-gradient-to-t from-ivory from-60% to-transparent pb-10 pt-20 font-script text-5xl">{w.couple.join(" و ")}</span>
          {(["l", "r"] as const).map(s => (
            <span key={s} className={`door door-${s}`}>
              <span className="ring"/><span className="vine"/>
            </span>))}
          <span className="hint absolute inset-x-0 top-[62%] z-10 flex flex-col items-center gap-2">
            <span className="text-2xl">أنتم مدعوون</span>
            <span className="font-script text-6xl">{w.initials}</span>
            <span>اضغطوا لفتح الدعوة</span>
          </span>
        </button>
      )}
      <div inert={!open}>{children}</div>
      {w.music && <>
        <audio ref={audio} src={w.music} loop preload="none"/>
        {open && <button onClick={toggle} aria-pressed={playing} className="btn fixed bottom-4 right-4 z-20 bg-ivory">{playing ? "إيقاف الموسيقى" : "تشغيل الموسيقى"}</button>}
      </>}
    </div>
  );
}
