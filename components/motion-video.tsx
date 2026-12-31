"use client"

import { useEffect, useRef } from "react"
import { useMotionPreference } from "@/hooks/use-motion-preference"

export function MotionVideo({ src, className, title }: { src: string; className: string; title: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const reduced = useMotionPreference()

  useEffect(() => {
    const element = video.current
    if (!element || reduced === null) return
    if (reduced) {
      element.pause()
    } else {
      element.muted = true
      void element.play().catch(() => {})
    }
  }, [reduced])

  return (
    <video ref={video} aria-label={title} controls muted playsInline autoPlay={reduced === false} loop={reduced === false} preload="metadata" className={className}>
      <source src={src} type="video/mp4" />
    </video>
  )
}
