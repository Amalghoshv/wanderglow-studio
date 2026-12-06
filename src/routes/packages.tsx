import { createFileRoute } from "@tanstack/react-router";
import { Index } from "./index";

export const Route = createFileRoute("/packages")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Domestic & Train Tour Packages | Packlogue Holidays" },
      {
        name: "description",
        content:
          "Explore 1 to 6 day Kerala, South India, and train tour packages from Packlogue Holidays. Tailored itineraries for families, students, corporates, and couples.",
      },
      { property: "og:title", content: "Domestic & Train Tour Packages | Packlogue Holidays" },
      {
        property: "og:description",
        content:
          "Explore 1 to 6 day Kerala, South India, and train tour packages from Packlogue Holidays. Tailored itineraries for families, students, corporates, and couples.",
      },
    ],
  }),
});
