import Image from "next/image";
import { wedding as w } from "@/config/wedding";
import Invitation from "@/components/Invitation";
import Gallery from "@/components/Gallery";
import Window from "@/components/Window";
import Rsvp from "@/components/Rsvp";

const Sprig = () => (
  <svg viewBox="0 0 200 40" className="sprig mx-auto w-48 text-sage" fill="none" stroke="currentColor" aria-hidden>
    <path pathLength={1} d="M5 20Q50 0 100 20T195 20M50 12q5-14 18-9-3 13-18 9M150 28q-5 14-18 9 3-13 18-9M100 12a8 8 0 1 0 .1 0"/>
  </svg>
);

export default function Page() {
  return (
    <Invitation>
      <nav className="sticky top-0 z-10 flex justify-center gap-4 bg-ivory/95 py-3 text-base">
        {["story","details","day","gallery","rsvp","info"].map(id => <a key={id} href={`#${id}`} className="whitespace-nowrap">{({story:"حكايتنا",details:"الحفل",day:"البرنامج",gallery:"الصور",rsvp:"الحضور",info:"معلومات"} as Record<string,string>)[id]}</a>)}
      </nav>
      <main>
        <section>
          <div className="frame relative aspect-[4/5]"><Image data-parallax src={w.hero} alt="باب مغربي تقليدي" fill priority sizes="(max-width:640px) 100vw, 560px" className="scale-110 object-cover"/></div>
          <p>بسم الله الرحمن الرحيم</p>
          <h1 className="mt-8 font-script text-6xl leading-tight">{w.couple[0]} <br/>و {w.couple[1]}</h1>
          <p>{w.date}، {w.time}</p><Sprig/>
        </section>
        <section id="story" data-reveal>
          <h2>حكايتنا</h2><p>{w.intro}</p>
          {w.story.map(s => <Window key={s.title} {...s}/>)}
        </section>
        <section id="details" data-reveal>
          <h2>مكان وموعد الحفل</h2><p>{w.date}</p>
          {w.venues.map(v => (
            <div key={v.name} className="mt-8 border-y border-sage py-8">
              <h3 className="text-2xl font-semibold">{v.name}</h3><p>{v.place}<br/>{v.time}</p>
              <a className="btn mt-4" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.query)}`}>الموقع على خرائط جوجل</a>
            </div>))}
        </section>
        <section id="day" data-reveal>
          <h2>برنامج الحفل</h2>
          <ol className="mr-4 border-r border-sage text-right">
            {w.programme.map(([t, what]) => <li key={t} data-reveal className="relative pb-8 pr-6 before:absolute before:-right-[5px] before:top-3 before:size-2 before:rounded-full before:bg-sage"><time>{t}</time><br/><strong>{what}</strong></li>)}
          </ol>
        </section>
        <section id="gallery" data-reveal><h2>ألبوم الصور</h2><Gallery images={w.gallery}/></section>
        <section id="rsvp" data-reveal><h2>هل ستشرفوننا بحضوركم؟</h2><Rsvp/></section>
        <section id="info" data-reveal>
          <h2>معلومات مفيدة</h2>
          {w.info.map(([t, d]) => <div key={t} className="mb-8"><h3 className="text-2xl font-semibold">{t}</h3><p>{d}</p></div>)}
          <Sprig/>
        </section>
      </main>
    </Invitation>
  );
}
