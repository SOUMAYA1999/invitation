import Image from "next/image";
import { wedding as w } from "@/config/wedding";
import Invitation from "@/components/Invitation";
import Gallery from "@/components/Gallery";
import Rsvp from "@/components/Rsvp";

const Sprig = () => (
  <svg viewBox="0 0 200 40" className="sprig mx-auto w-48 text-sage" fill="none" stroke="currentColor" aria-hidden>
    <path pathLength={1} d="M5 20Q50 0 100 20T195 20M50 12q5-14 18-9-3 13-18 9M150 28q-5 14-18 9 3-13 18-9M100 12a8 8 0 1 0 .1 0"/>
  </svg>
);

export default function Page() {
  return (
    <Invitation>
      <nav className="sticky top-0 z-10 flex justify-center gap-5 bg-ivory/95 py-3 text-base">
        {["story","details","day","gallery","rsvp","info"].map(id => <a key={id} href={`#${id}`} className="capitalize">{id === "rsvp" ? "RSVP" : id}</a>)}
      </nav>
      <main>
        <section>
          <div className="frame relative aspect-[4/5]"><Image data-parallax src={w.hero} alt="The château" fill priority sizes="(max-width:640px) 100vw, 560px" className="scale-110 object-cover"/></div>
          <h1 className="mt-8 font-script text-6xl leading-tight">{w.couple[0]} <br/>& {w.couple[1]}</h1>
          <p>{w.date}, {w.time}</p><Sprig/>
        </section>
        <section id="story" data-reveal>
          <h2>Our story</h2><p>{w.intro}</p>
          {w.story.map((s, i) => (
            <figure key={s.title} data-reveal className={`mt-12 w-4/5 ${i % 2 ? "ml-auto" : ""}`}>
              <div className="frame relative aspect-[3/4]"><Image src={s.image} alt={s.title} fill sizes="450px" className="object-cover"/></div>
              <figcaption className="mt-4"><strong>{s.title}</strong><br/>{s.text}</figcaption>
            </figure>))}
        </section>
        <section id="details" data-reveal>
          <h2>The celebration</h2><p>{w.date}</p>
          {w.venues.map(v => (
            <div key={v.name} className="mt-8 border-y border-sage py-8">
              <h3 className="text-2xl font-semibold">{v.name}</h3><p>{v.place}<br/>{v.time}</p>
              <a className="btn mt-4" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.query)}`}>Open in Google Maps</a>
            </div>))}
        </section>
        <section id="day" data-reveal>
          <h2>The day</h2>
          <ol className="ml-4 border-l border-sage text-left">
            {w.programme.map(([t, what]) => <li key={t} data-reveal className="relative pb-8 pl-6 before:absolute before:-left-[5px] before:top-3 before:size-2 before:rounded-full before:bg-sage"><time>{t}</time><br/><strong>{what}</strong></li>)}
          </ol>
        </section>
        <section id="gallery" data-reveal><h2>Gallery</h2><Gallery images={w.gallery}/></section>
        <section id="rsvp" data-reveal><h2>Will you join us?</h2><Rsvp/></section>
        <section id="info" data-reveal>
          <h2>Good to know</h2>
          {w.info.map(([t, d]) => <div key={t} className="mb-8"><h3 className="text-2xl font-semibold">{t}</h3><p>{d}</p></div>)}
          <Sprig/>
        </section>
      </main>
    </Invitation>
  );
}
