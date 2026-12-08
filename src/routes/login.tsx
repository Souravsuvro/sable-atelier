import { useState, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { SiteFrame } from "@/components/market/frame";
import { GROK_PROVIDERS, authClient, signIn } from "@/lib/auth/client";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Start a free trial — Sable Atelier" },
      { name: "description", content: "Seven days in the studio. A name, an email, and a password. No card." },
    ],
  }),
  component: AccountPage,
});

const BEARER_KEY = "grok-auth.bearer-token";

function keepToken(token: string | null | undefined) {
  if (!token) return;
  try {
    window.sessionStorage.setItem(BEARER_KEY, token);
  } catch {
    /* the session cookie still applies outside the embedded preview */
  }
}

export function AccountPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"up" | "in">("up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setNote("");
    try {
      const result =
        mode === "up"
          ? await authClient.signUp.email({ email, password, name, callbackURL: "/studio" })
          : await authClient.signIn.email({ email, password, callbackURL: "/studio" });
      if (result.error) {
        setNote(result.error.message ?? "That account could not be opened.");
        return;
      }
      keepToken((result.data as { token?: string | null } | undefined)?.token);
      await authClient.getSession();
      await navigate({ to: "/studio" });
    } catch (err) {
      setNote(err instanceof Error ? err.message : "Could not open the account.");
    } finally {
      setPending(false);
    }
  }

  return (
    <SiteFrame>
      <main className="mx-auto w-full max-w-md px-4 py-12">
        <p className="text-xs uppercase tracking-widest text-muted">Seven days · no card</p>
        <h1 className="mt-3 font-display text-4xl">{mode === "up" ? "Open a trial" : "Welcome back"}</h1>
        <p className="mt-3 text-sm text-muted">The studio asks for a membership only after the week. This form does not take a card.</p>
        <div className="mt-6 flex rounded-full border border-line p-1">
          <button type="button" className={mode === "up" ? "min-h-11 flex-1 rounded-full bg-brass text-sm text-ink" : "min-h-11 flex-1 rounded-full text-sm text-muted"} onClick={() => setMode("up")}>
            Create account
          </button>
          <button type="button" className={mode === "in" ? "min-h-11 flex-1 rounded-full bg-brass text-sm text-ink" : "min-h-11 flex-1 rounded-full text-sm text-muted"} onClick={() => setMode("in")}>
            Sign in
          </button>
        </div>
        <form className="mt-6 space-y-3" onSubmit={(event) => void submit(event)}>
          {mode === "up" ? (
            <label className="block text-sm">
              Name
              <input required value={name} onChange={(event) => setName(event.target.value)} className="mt-1 h-11 w-full rounded-xl border border-line bg-raise px-3 text-base outline-none focus:border-brass" />
            </label>
          ) : null}
          <label className="block text-sm">
            Email
            <input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" className="mt-1 h-11 w-full rounded-xl border border-line bg-raise px-3 text-base outline-none focus:border-brass" />
          </label>
          <label className="block text-sm">
            Password
            <input required type="password" minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={mode === "up" ? "new-password" : "current-password"} className="mt-1 h-11 w-full rounded-xl border border-line bg-raise px-3 text-base outline-none focus:border-brass" />
          </label>
          <button type="submit" disabled={pending} className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-brass font-medium text-ink disabled:opacity-50">
            {pending ? "Opening…" : mode === "up" ? "Start the trial" : "Enter the studio"}
          </button>
          {note ? <p className="text-sm text-brass">{note}</p> : null}
        </form>
        <div className="mt-8 space-y-2">
          <p className="text-xs uppercase tracking-widest text-muted">Or</p>
          {GROK_PROVIDERS.map((provider) => (
            <button
              key={provider.providerId}
              type="button"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-line text-sm"
              onClick={() => void signIn(provider.providerId, { callbackURL: "/studio" })}
            >
              Continue with {provider.label}
            </button>
          ))}
        </div>
      </main>
    </SiteFrame>
  );
}
