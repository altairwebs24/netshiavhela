import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/site-pages";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Netshiavhela Trading & Projects | Limpopo" },
      {
        name: "description",
        content:
          "Get to know Netshiavhela Trading and Projects, a construction and renovation partner based in Limpopo.",
      },
      { property: "og:title", content: "About Netshiavhela Trading & Projects | Limpopo" },
      {
        property: "og:description",
        content: "Quality workmanship, professional service and results made to feel right.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});