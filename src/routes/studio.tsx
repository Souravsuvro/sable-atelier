import { lazy, Suspense, useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BootScreen } from "@/components/studio/boot";
import { RedirectToSignIn } from "@/lib/auth/gates";
import { authClient } from "@/lib/auth/client";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { trialExpired } from "@/lib/studio/trial";

const Studio = lazy(() => import("@/components/studio/studio-app").then((mod) => ({ default: mod.StudioApp })));

export const Route = createFileRoute("/studio")({
  head: () => ({
    meta: [
      { title: "Studio — Sable Atelier" },
      { name: "description", content: "Move a house, office, yard, stair, or roof by writing the change." },
    ],
  }),
  component: StudioGate,
});

function StudioGate() {
  const { user, isPending } = useCurrentUserState();
  const session = authClient.useSession();
  const [member, setMember] = useState(false);
  useEffect(() => {
    try {
      setMember(window.sessionStorage.getItem("sable-member") === "1");
    } catch {
      setMember(false);
    }
  }, []);
  if (isPending || session.isPending) return <BootScreen />;
  if (!user) return <RedirectToSignIn />;
  const ended = trialExpired(session.data?.user.createdAt) && !member;
  return (
    <Suspense fallback={<BootScreen />}>
      <Studio trialEnded={ended} />
    </Suspense>
  );
}
