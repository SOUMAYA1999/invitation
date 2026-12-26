"use client";
import Image from "next/image";
import { useState } from "react";

export default function Window({ title, text, image }: { title: string; text: string; image: string }) {
  const [seen, setSeen] = useState(false);
  return (
    <figure data-reveal className="mt-14">
      <button onClick={() => setSeen(true)} aria-label={`افتحوا النافذة: ${title}`} className="frame relative mx-auto block aspect-[3/4] w-4/5 cursor-pointer border-8 border-double">
        <Image src={image} alt={title} fill sizes="340px" className="object-cover"/>
        <span className={`absolute inset-0 grid place-items-center bg-sage text-ivory transition-transform duration-1000 ${seen ? "-translate-y-full" : ""}`}>اضغطوا على النافذة</span>
      </button>
      <figcaption className="mt-5"><strong>{title}</strong><br/>{text}</figcaption>
    </figure>
  );
}
