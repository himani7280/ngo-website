import type { MetadataRoute } from "next";
import { site } from "@/data/siteData";

export default function manifest(): MetadataRoute.Manifest {
  return { name: site.name, short_name: "Hope", description: site.description, start_url: "/", display: "standalone", background_color: "#f7f9f2", theme_color: "#0f3d8c", icons: [{ src: site.logoMark, sizes: "420x500", type: "image/png" }] };
}
