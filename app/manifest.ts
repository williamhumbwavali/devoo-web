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
    background_color: "#f8fafc",
    theme_color: "#0f172a",
    lang: "pt",
    icons: [
      { src: "/devoo-mark.png", sizes: "any", type: "image/png", purpose: "any" },
    ],
  };
}
