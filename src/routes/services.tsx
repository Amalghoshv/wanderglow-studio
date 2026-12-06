import { createFileRoute } from "@tanstack/react-router";
import { Index } from "./index";

export const Route = createFileRoute("/services")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Travel Services & Vehicle Hire in Kerala | Packlogue" },
      {
        name: "description",
        content:
          "Explore Packlogue Holidays services: custom tour packages, luxury vehicle hire, hotel & resort booking, flight & train tickets, visas, and local tour guides.",
      },
      { property: "og:title", content: "Travel Services & Vehicle Hire in Kerala | Packlogue" },
      {
        property: "og:description",
        content:
          "Explore Packlogue Holidays services: custom tour packages, luxury vehicle hire, hotel & resort booking, flight & train tickets, visas, and local tour guides.",
      },
    ],
  }),
});
