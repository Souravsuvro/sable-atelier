import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { SiteFrame } from "@/components/market/frame";

const PLATES = [
  {
    kicker: "The work",
    title: "People already know the room they want. They cannot see it move.",
    body: "A house, an office, or a workspace is usually decided in chat messages and a folder of PDFs. Sable Atelier puts the model in the browser and lets the sentence change it: furniture, light, a stair, a roof, a pool, a garden.",
  },
  {
    kicker: "The product",
    title: "One studio. Several spaces. A week to try it.",
    body: "An account opens a seven-day trial. No card. After that, the studio stays open with a membership of £29 a month. Plans stay on the device. Architect drawings sit beside the model. They are not auto-traced.",
  },
  {
    kicker: "Who pays",
    title: "Someone furnishing a real place, or a small practice that wants a faster first model.",
    body: "The buyer is not a CAD department. It is a person who can describe a living room, a desk, or a front yard and wants to see the consequence before they commit to a builder.",
  },
  {
    kicker: "What this page will not pretend",
    title: "There is no invented revenue, no user count, and no market-size slide.",
    body: "If those numbers exist later, they will be counted, not estimated for a meeting. The thing to judge now is the product: open a trial and write a room.",
  },
];

export function InvestorPage() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [note, setNote] = useState("");

  function send(event: FormEvent) {
    event.preventDefault();
    const text = [
      "For Sourav Sarker Suvra — Sable Atelier.",
      name.trim() ? `From ${name.trim()}${role.trim() ? `, ${role.trim()}` : ""}.` : "",
      note.trim(),
    ]
      .filter(Boolean)
      .join(" ");
    const url = `${window.location.origin}/investors`;
    const href = `https://x.com/intent/post?text=${encodeURIComponent(text.slice(0, 240))}&url=${encodeURIComponent(url)}`;
    window.open(href, "_blank", "noopener,noreferrer");
  }

  return (
    <SiteFrame>
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <p className="text-xs uppercase tracking-widest text-muted">For investors</p>
        <h1 className="mt-4 font-display text-5xl leading-tight">A studio you can open before you ask for a meeting.</h1>
        <p className="mt-5 text-muted">
          Sourav Sarker Suvra builds Sable Atelier. He works as a product development and growth lead. This page is the presentation. The trial is the demonstration.
        </p>
        <div className="mt-8">
          <Link to="/login" className="inline-flex min-h-11 items-center rounded-full bg-brass px-5 font-medium text-ink">
            Open the trial
          </Link>
        </div>

        <ol className="mt-14 space-y-10">
          {PLATES.map((plate, index) => (
            <li key={plate.kicker} className="border-t border-line pt-8">
              <p className="text-xs tabular-nums text-brass">{String(index + 1).padStart(2, "0")} · {plate.kicker}</p>
              <h2 className="mt-3 font-display text-3xl">{plate.title}</h2>
              <p className="mt-3 text-muted">{plate.body}</p>
            </li>
          ))}
        </ol>

        <section className="mt-14 border-t border-line pt-8">
          <h2 className="font-display text-3xl">Write to Sourav</h2>
          <p className="mt-3 text-sm text-muted">
            The note opens on X, addressed to @S_Sarker_Suvro. That is the direct line. There is no separate inbox hiding the message.
          </p>
          <form className="mt-6 space-y-3" onSubmit={send}>
            <label className="block text-sm">
              Name
              <input
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-1 h-11 w-full rounded-xl border border-line bg-raise px-3 text-base text-cream outline-none focus:border-brass"
              />
            </label>
            <label className="block text-sm">
              Role
              <input
                value={role}
                onChange={(event) => setRole(event.target.value)}
                placeholder="Investor, advisor, studio"
                className="mt-1 h-11 w-full rounded-xl border border-line bg-raise px-3 text-base text-cream outline-none focus:border-brass"
              />
            </label>
            <label className="block text-sm">
              Note
              <textarea
                required
                rows={4}
                value={note}
                onChange={(event) => setNote(event.target.value)}
                className="mt-1 w-full resize-none rounded-xl border border-line bg-raise px-3 py-2 text-base text-cream outline-none focus:border-brass"
              />
            </label>
            <div className="flex flex-wrap gap-3 pt-2">
              <button type="submit" className="inline-flex min-h-11 items-center rounded-full bg-brass px-5 text-sm font-medium text-ink">
                Send on X
              </button>
              <a className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm" href="https://x.com/S_Sarker_Suvro" target="_blank" rel="noreferrer">
                @S_Sarker_Suvro
              </a>
              <a className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm" href="https://github.com/Souravsuvro" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </form>
        </section>
      </main>
    </SiteFrame>
  );
}
