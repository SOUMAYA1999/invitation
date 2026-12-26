"use client";
import Image from "next/image";
import { useRef, useState } from "react";

export default function Gallery({ images }: { images: string[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const step = (n: number) => setI((i + n + images.length) % images.length);
  return (<>
    <div className="grid grid-cols-2 gap-4">
      {images.map((src, k) => (
        <button key={k} onClick={() => { setI(k); ref.current?.showModal(); }} aria-label={`عرض الصورة ${k + 1}`} className="relative aspect-[3/4] cursor-pointer overflow-hidden border border-sage">
          <Image src={src} alt="" fill sizes="(max-width:640px) 50vw, 280px" className="object-cover transition-transform duration-700 hover:scale-105"/>
        </button>))}
    </div>
    <dialog ref={ref} onKeyDown={e => { if (e.key === "ArrowLeft") step(1); if (e.key === "ArrowRight") step(-1); }} className="h-dvh max-h-none w-screen max-w-none bg-ink p-4 text-ivory">
      <div className="relative h-[85%]"><Image src={images[i]} alt={`صورة ${i + 1}`} fill sizes="100vw" className="object-contain"/></div>
      <div className="mt-4 flex justify-center gap-6"><button onClick={() => step(-1)}>السابق</button><button onClick={() => ref.current?.close()}>إغلاق</button><button onClick={() => step(1)}>التالي</button></div>
    </dialog>
  </>);
}
