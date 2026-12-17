import type { Metadata } from "next";
import { profile } from "@/content/profile";
import { worldById, type WorldId } from "./worlds";

/**
 * Page metadata for one world: its own title, sharad.space as the canonical
 * address (the site is also served from its Vercel URL), and a share card
 * that shows that world's hero (public/og, made by scripts/og.cjs).
 */
export function worldMetadata(id: WorldId): Metadata {
  const w = worldById(id);
  const path = id === "sora" ? "/" : `/${id}/`;
  const title = id === "sora" ? `${profile.name} · ${profile.role}` : `${profile.name} · ${profile.role} · ${w.name}`;
  const image = { url: `/og/${id}.jpg`, width: 1200, height: 630, alt: `${profile.name}'s portfolio, in the ${w.name} style: ${w.tagline.toLowerCase()}.` };
  return {
    metadataBase: new URL(profile.siteUrl),
    title,
    description: profile.tagline,
    alternates: { canonical: path },
    openGraph: { title, description: profile.tagline, type: "website", url: path, siteName: profile.name, images: [image] },
    twitter: { card: "summary_large_image", title, description: profile.tagline, images: [image.url] },
    icons: { icon: "/icon.svg" },
  };
}
