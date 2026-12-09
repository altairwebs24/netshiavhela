import { createFileRoute } from "@tanstack/react-router";

import { ServicesPage } from "@/components/site-pages";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Building, Renovation & Interior Services | Netshiavhela" },
      {
        name: "description",
        content:
          "Explore Netshiavhela's electrical, building, plumbing, carpentry, interior design, aluminium, plastering, painting and paving services.",
      },
      { property: "og:title", content: "Building, Renovation & Interior Services | Netshiavhela" },
      {
        property: "og:description",
        content: "One trusted team for building, renovation and the finishing details in Limpopo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});