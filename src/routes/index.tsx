import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/market/home-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sable Atelier — design a house by writing it" },
      {
        name: "description",
        content: "Write a house, office, workspace, stair, roof, or yard. Seven-day studio trial. No card.",
      },
    ],
  }),
  component: HomePage,
});
