"use client"

import type { ComponentProps } from "react"
import { track } from "@vercel/analytics"
import { usePrivacyPreferences } from "@/components/privacy-preferences"

export function TrackedAnchor({ event, properties, onClick, ...props }: ComponentProps<"a"> & {
  event: string
  properties: Record<string, string>
}) {
  const { analyticsAllowed } = usePrivacyPreferences()
  return <a {...props} onClick={(click) => {
    onClick?.(click)
    if (analyticsAllowed && !click.defaultPrevented) track(event, properties)
  }} />
}
