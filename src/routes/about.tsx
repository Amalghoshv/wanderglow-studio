import { createFileRoute } from "@tanstack/react-router";
import { Index } from "./index";

export const Route = createFileRoute("/about")({
  component: Index,
  head: () => ({
    meta: [
      { title: "About Packlogue Holidays — Travel Agency in Mannarkkad" },
      {
        name: "description",
        content:
          "Learn about Packlogue Holidays in Mannarkkad, Palakkad. Discover our team, travel philosophy, and commitment to seamless Kerala and global tour packages.",
      },
      { property: "og:title", content: "About Packlogue Holidays — Travel Agency in Mannarkkad" },
      {
        property: "og:description",
        content:
          "Learn about Packlogue Holidays in Mannarkkad, Palakkad. Discover our team, travel philosophy, and commitment to seamless Kerala and global tour packages.",
      },
    ],
  }),
});
