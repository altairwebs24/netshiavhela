import { createFileRoute } from "@tanstack/react-router";

import { ProjectsPage } from "@/components/site-pages";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Selected Construction & Bathroom Work | Netshiavhela" },
      {
        name: "description",
        content:
          "View bathroom renovation and finishing work from Netshiavhela Trading and Projects.",
      },
      { property: "og:title", content: "Selected Construction & Bathroom Work | Netshiavhela" },
      {
        property: "og:description",
        content: "A closer look at the details, materials and finishing that bring a room together.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});