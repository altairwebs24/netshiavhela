import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/site-pages";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Netshiavhela | Construction & Renovation in Limpopo" },
      {
        name: "description",
        content:
          "Thoughtful building, renovation and interior finishing from Netshiavhela Trading and Projects in Limpopo.",
      },
      { property: "og:title", content: "Netshiavhela | Construction & Renovation in Limpopo" },
      {
        property: "og:description",
        content: "Build your dream. We bring it to life. Quality construction and renovation in Limpopo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});
