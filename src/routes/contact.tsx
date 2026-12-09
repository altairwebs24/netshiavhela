import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/site-pages";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Netshiavhela | Tshilapfene Village, Limpopo" },
      {
        name: "description",
        content:
          "Contact Netshiavhela Trading and Projects in Tshilapfene Village, Limpopo, to discuss a building or renovation project.",
      },
      { property: "og:title", content: "Contact Netshiavhela | Tshilapfene Village, Limpopo" },
      {
        property: "og:description",
        content: "Call, WhatsApp or visit Netshiavhela Trading and Projects in Limpopo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});