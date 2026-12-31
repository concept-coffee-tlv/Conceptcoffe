"use client"

import { useMotionPreference } from "@/hooks/use-motion-preference"

export function ExternalEmbed({ type, src, title }: { type: "map" | "video"; src: string; title: string }) {
  const reduced = useMotionPreference()

  if (type === "map") {
    return <iframe src={src} title={title} width="100%" height="100%" className="h-full w-full border-0" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
  }

  // Wait only for the saved motion preference, not a visitor click.
  if (reduced === null) return null

  const url = new URL(src)
  const videoId = url.pathname.split("/").filter(Boolean).pop()
  url.searchParams.set("autoplay", reduced ? "0" : "1")
  url.searchParams.set("mute", "1")
  url.searchParams.set("playsinline", "1")
  url.searchParams.set("loop", reduced ? "0" : "1")
  if (videoId) url.searchParams.set("playlist", videoId)
  const embedUrl = url.toString()

  // Changing the source stops the existing player even across the iframe boundary.
  return <iframe key={embedUrl} src={embedUrl} title={title} width="100%" height="100%" className="h-full w-full border-0" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" />
}
