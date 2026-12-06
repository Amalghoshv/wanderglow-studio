import { createFileRoute } from "@tanstack/react-router";
import { Index } from "./index";

export const Route = createFileRoute("/destinations")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Top Destinations in Kerala & Abroad | Packlogue Holidays" },
      {
        name: "description",
        content:
          "Browse top travel destinations with Packlogue Holidays: Munnar, Alappuzha, Wayanad, Goa, Manali, Maldives, Dubai, Bali, Japan, Singapore, and Europe tours.",
      },
      { property: "og:title", content: "Top Destinations in Kerala & Abroad | Packlogue Holidays" },
      {
        property: "og:description",
        content:
          "Browse top travel destinations with Packlogue Holidays: Munnar, Alappuzha, Wayanad, Goa, Manali, Maldives, Dubai, Bali, Japan, Singapore, and Europe tours.",
      },
    ],
  }),
});
