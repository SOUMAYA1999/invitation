"use client";
import { useState } from "react";

export default function Rsvp() {
  const [state, setState] = useState<"idle"|"sending"|"done"|"error">("idle");
  const [attending, setAttending] = useState(true);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name")).trim();
    if (!name) return setState("error");
    setState("sending");
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    try {
      if (!url || !key) throw new Error("Supabase is not configured");
      const res = await fetch(`${url}/rest/v1/rsvps`, {
        method: "POST",
        headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({ name, attending, guests: attending ? Number(f.get("guests")) : 0, dietary: f.get("dietary") ?? "", message: f.get("message") }),
      });
      if (!res.ok) throw new Error(await res.text());
      setState("done");
    } catch (err) { console.error(err); setState("error"); }
  }

  if (state === "done") return <p role="status">شكراً لكم، تم إرسال ردكم.</p>;
  return (
    <form onSubmit={send} className="space-y-4 text-right">
      <label className="block">الاسم الكامل<input name="name" required maxLength={100} className="field"/></label>
      <fieldset className="flex gap-6"><legend>هل ستحضرون؟</legend>
        {[true, false].map(v => <label key={String(v)}><input type="radio" name="attending" checked={attending === v} onChange={() => setAttending(v)}/> {v ? "نعم، بكل سرور" : "نعتذر عن الحضور"}</label>)}
      </fieldset>
      {attending && <>
        <label className="block">عدد الحاضرين (بما فيهم أنتم)<input name="guests" type="number" min={1} max={8} defaultValue={1} required className="field"/></label>
        <label className="block">حساسية أو نظام غذائي خاص<input name="dietary" maxLength={300} className="field"/></label>
      </>}
      <label className="block">رسالة للعروسين (اختياري)<textarea name="message" maxLength={1000} className="field"/></label>
      {state === "error" && <p role="alert">لم يتم إرسال الرد. تأكدوا من الاسم والاتصال بالإنترنت ثم أعيدوا المحاولة.</p>}
      <button disabled={state === "sending"} className="btn w-full">{state === "sending" ? "جاري الإرسال…" : "إرسال الرد"}</button>
    </form>
  );
}
