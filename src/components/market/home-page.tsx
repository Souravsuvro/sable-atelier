import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { SiteFrame } from "@/components/market/frame";

const SPACES = [
  { title: "House", line: "Living, dining, sleep. A clear center and north light." },
  { title: "Office", line: "A table for two, storage on the walls, a floor that reads as work." },
  { title: "Workspace", line: "One desk, one chair, a task lamp, and a path behind the chair." },
  { title: "Front yard", line: "Pool, parking, and a play frame that can be seen from the house." },
  { title: "Garden", line: "Beds, a shade tree, and a bench. The backyard is a room." },
  { title: "Shell", line: "One stair flight and a gable roof over the footprint." },
];

export function HomePage() {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: "Sable Atelier", url });
        return;
      }
    } catch {
      /* dismissed */
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <SiteFrame>
      <main>
        <section className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 sm:py-20 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted">Architecture and interiors</p>
            <h1 className="mt-4 font-display text-5xl leading-tight sm:text-6xl">Write the room. The model moves.</h1>
            <p className="mt-5 max-w-md text-base text-muted">
              A house, an office, a workspace, the stair, the roof, and the yards. Seven days in the studio. No card.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/login" className="inline-flex min-h-11 items-center rounded-full bg-brass px-5 font-medium text-ink">
                Start the free trial
              </Link>
              <Link to="/investors" className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-cream">
                For investors
              </Link>
            </div>
          </div>
          <ol className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3">
            {SPACES.map((space, index) => (
              <li key={space.title} className="bg-raise p-4">
                <p className="text-xs tabular-nums text-brass">{String(index + 1).padStart(2, "0")}</p>
                <p className="mt-3 font-display text-2xl">{space.title}</p>
                <p className="mt-2 text-sm text-muted">{space.line}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto grid max-w-5xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl">How a practice starts</h2>
              <p className="mt-3 text-muted">The trial is the product, for a week. Membership comes after, and only if you want the studio to stay open.</p>
            </div>
            <ol className="space-y-5">
              <li>
                <p className="font-medium">Sign up with your name and email</p>
                <p className="text-sm text-muted">A password is enough. The form does not ask for a card.</p>
              </li>
              <li>
                <p className="font-medium">Open a space</p>
                <p className="text-sm text-muted">House, office, workspace, front yard, garden, or the shell. Each one keeps its own plan.</p>
              </li>
              <li>
                <p className="font-medium">Write the change</p>
                <p className="text-sm text-muted">
                  Light is layered: a pendant for the room, a lamp for the task, a sconce on the wall. Say “add a pool” or “a quiet bedroom” and the model follows.
                </p>
              </li>
              <li>
                <p className="font-medium">Keep the architect’s drawings beside it</p>
                <p className="text-sm text-muted">Upload a plan or a section. It stays next to the model. It is not traced into walls.</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
            <h2 className="max-w-xl font-display text-3xl">Interior design by writing, for a house, an office, or a small workspace</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              <article>
                <h3 className="font-display text-2xl">A house</h3>
                <p className="mt-2 text-sm text-muted">Living, dining, and sleep as separate rooms. The center stays open. North light first, lamps where someone actually sits.</p>
              </article>
              <article>
                <h3 className="font-display text-2xl">An office</h3>
                <p className="mt-2 text-sm text-muted">A work table, two chairs, storage on the walls. The floor is darker so the room is not mistaken for dining.</p>
              </article>
              <article>
                <h3 className="font-display text-2xl">A yard</h3>
                <p className="mt-2 text-sm text-muted">The front holds water, cars, and play. The back is a garden. Treat both as rooms with edges, not leftover land.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="border-t border-line">
          <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-14 sm:flex-row sm:items-end sm:justify-between sm:px-6">
            <div className="max-w-lg">
              <h2 className="font-display text-3xl">Pass it on</h2>
              <p className="mt-3 text-sm text-muted">
                The studio runs in the browser, in English, in metres. There is no install and no country lock. If the page is useful, send it.
              </p>
            </div>
            <button type="button" onClick={() => void share()} className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm">
              {copied ? "Link copied" : "Copy this page"}
            </button>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}
