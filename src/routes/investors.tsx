import { createFileRoute } from "@tanstack/react-router";
import { InvestorPage } from "@/components/market/investor-page";

export const Route = createFileRoute("/investors")({
  head: () => ({
    meta: [
      { title: "Sable Atelier for investors" },
      {
        name: "description",
        content: "What Sable Atelier is, who pays for it, and how to write to Sourav Sarker Suvra.",
      },
    ],
  }),
  component: InvestorPage,
});
