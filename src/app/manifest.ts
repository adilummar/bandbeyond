import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "B & Beyond Technologies",
    short_name: "B & Beyond",
    description: "Web solutions and custom software studio in Kozhikode, Kerala.",
    start_url: "/",
    display: "standalone",
    background_color: "#0e2b19",
    theme_color: "#0e2b19",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
