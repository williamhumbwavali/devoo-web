import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Devoo · gestão de dívidas",
    short_name: "Devoo",
    description: "Organize o que tem a receber e a pagar com a Devoo.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#f8fafc",
    theme_color: "#0f172a",
    lang: "pt",
    dir: "ltr",
    categories: ["finance", "productivity"],
    icons: [
      { src: "/icons/devoo-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/devoo-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
