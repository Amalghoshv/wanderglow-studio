import { createFileRoute } from "@tanstack/react-router";
import { Index } from "./index";

export const Route = createFileRoute("/contact")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Contact Packlogue Holidays — Mannarkkad, Palakkad, Kerala" },
      {
        name: "description",
        content:
          "Contact Packlogue Holidays at Avenue Plaza, Mannarkkad, Palakkad 678582. Call +91 92074 11510 or request a custom Kerala and international tour quote today.",
      },
      { property: "og:title", content: "Contact Packlogue Holidays — Mannarkkad, Palakkad, Kerala" },
      {
        property: "og:description",
        content:
          "Contact Packlogue Holidays at Avenue Plaza, Mannarkkad, Palakkad 678582. Call +91 92074 11510 or request a custom Kerala and international tour quote today.",
      },
    ],
  }),
});
