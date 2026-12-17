import { useState } from "react";
import { Check } from "lucide-react";
import { EVENTS } from "../../../data/invitation";
import { Reveal, SectionHeading } from "../Ornaments";

const WhatsApp = () => (
  <svg viewBox="0 0 24 24" className="size-[1.2em]" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" />
  </svg>
);

const pill = "rounded-full border transition";
const on = "border-transparent font-semibold text-white [background:var(--inv-accent)]";
const off = "border-black/15 bg-white/70";
const field =
  "w-full rounded-[2.5cqw] border border-black/15 bg-white/90 px-[4cqw] py-[3cqw] text-[3.8cqw] outline-none placeholder:opacity-60 mt-2";

export default function RSVPSection() {
  const [attending, setAttending] = useState(true);
  const [name, setName] = useState("");
  const [guests, setGuests] = useState(2);
  const [fns, setFns] = useState<string[]>([]);
  const [note, setNote] = useState("");

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const lines = [
      `Hi! This is ${name.trim()}.`,
      attending ? `We joyfully accept your invitation to Rudra & Gauri's wedding (${guests} ${guests === 1 ? "guest" : "guests"}).` : `We regretfully can't make it to Rudra & Gauri's wedding.`,
    ];
    if (attending && fns.length) lines.push(`Attending: ${fns.join(", ")}.`);
    if (note.trim()) lines.push(note.trim());
    window.open(`https://wa.me/?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  };

  return (
    <section className="relative px-[10cqw] py-[12cqw]">
      <Reveal>
        <SectionHeading label="RSVP" title="Will you join us?" />
        <p className="mt-3 text-center text-[3.6cqw] font-medium">Kindly reply by 5 February 2027</p>
      </Reveal>
      <Reveal>
        <form onSubmit={submit} className="mt-8 space-y-[5cqw] rounded-[4cqw] border border-black/10 bg-white/80 p-[6cqw] backdrop-blur-sm">
          <div className="grid grid-cols-2 gap-[2.5cqw]">
            <button type="button" aria-pressed={attending} onClick={() => setAttending(true)} className={`${pill} py-[3cqw] text-[3.6cqw] ${attending ? on : off}`}>
              Joyfully accept
            </button>
            <button type="button" aria-pressed={!attending} onClick={() => setAttending(false)} className={`${pill} py-[3cqw] text-[3.6cqw] ${!attending ? on : off}`}>
              Regretfully decline
            </button>
          </div>
          <label className="block">
            <span className="inv-label text-[2.5cqw] opacity-70">Your name</span>
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Sharma family" className={field} />
          </label>
          <div className="flex items-center justify-between">
            <span className="inv-label text-[2.5cqw] opacity-70">Number of guests</span>
            <div className="flex items-center gap-[3cqw]">
              <button type="button" aria-label="Fewer guests" onClick={() => setGuests((g) => Math.max(1, g - 1))} className={`${pill} ${off} size-[9cqw] text-[5cqw] leading-none`}>
                −
              </button>
              <span className="inv-serif w-[6cqw] text-center text-[6cqw] tabular-nums">{guests}</span>
              <button type="button" aria-label="More guests" onClick={() => setGuests((g) => Math.min(20, g + 1))} className={`${pill} ${off} size-[9cqw] text-[5cqw] leading-none`}>
                +
              </button>
            </div>
          </div>
          <div>
            <span className="inv-label text-[2.5cqw] opacity-70">Celebrating with us at</span>
            <p className="mt-1 text-[3cqw] font-medium">Tap each function you'll attend</p>
            <div className="mt-2 flex flex-wrap gap-[2cqw]">
              {EVENTS.map((e) => {
                const sel = fns.includes(e.title);
                return (
                  <button
                    key={e.title}
                    type="button"
                    aria-pressed={sel}
                    onClick={() => setFns((f) => (sel ? f.filter((x) => x !== e.title) : [...f, e.title]))}
                    className={`${pill} inline-flex items-center gap-[1.5cqw] px-[3.5cqw] py-[1.8cqw] text-[3.2cqw] ${sel ? on : off}`}
                  >
                    {sel && <Check className="size-[1.1em]" strokeWidth={3} aria-hidden="true" />}
                    {e.title}
                  </button>
                );
              })}
            </div>
          </div>
          <label className="block">
            <span className="inv-label text-[2.5cqw] opacity-70">A note for the couple</span>
            <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Optional" className={`${field} resize-none`} />
          </label>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-[1.5cqw] rounded-full px-[4.5cqw] py-[3.6cqw] text-[3.8cqw] font-semibold text-white transition active:scale-95 [background:var(--inv-accent)]"
          >
            <WhatsApp /> Send RSVP on WhatsApp
          </button>
        </form>
      </Reveal>
    </section>
  );
}
