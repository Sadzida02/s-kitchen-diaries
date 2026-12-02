import type { MetadataRoute } from "next";

// Tells phones how the site should look when someone adds it to their home screen: its name, its icon, and
// that it opens like an app (without the browser's address bar).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sweet & Salty Diaries",
    short_name: "Sweet & Salty",
    description: "A home kitchen full of sweet and salty experiments.",
    // "/" sends each visitor to their own language
    start_url: "/",
    display: "standalone",
    background_color: "#f1e9f8",
    theme_color: "#7d55b0",
    icons: [
      { src: "/images/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/images/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/images/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
