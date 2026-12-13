import { createFileRoute } from "@tanstack/react-router";
import { BhadaStory } from "@/components/hiven/story";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bhada Pasal — Kitchenware for Every Home" },
      {
        name: "description",
        content:
          "Cookware, cutlery, storage and serveware for the meals you make every day. Explore the Bhada Pasal collection.",
      },
      { property: "og:title", content: "Bhada Pasal — Kitchenware for Every Home" },
      {
        property: "og:description",
        content: "Honest kitchenware for everyday cooking — from our shelves to your kitchen.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BhadaStory,
});
