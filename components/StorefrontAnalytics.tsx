'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'
import { storefrontFilter } from '@/lib/toolAnalytics'

const domains = ['classroomtools.io', 'www.classroomtools.io']
const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID?.trim()

declare global {
  interface Window {
    filterStorefrontEvent?: ReturnType<typeof storefrontFilter>
  }
}

export default function StorefrontAnalytics({ slugs }: { slugs: string[] }) {
  const [enabled, setEnabled] = useState(false)
  useEffect(() => {
    if (!websiteId || !domains.includes(location.hostname)) return

    window.filterStorefrontEvent = storefrontFilter(location.origin, slugs)
    setEnabled(true)
  }, [slugs])

  if (!enabled) return null
  return <Script
    src="https://cloud.umami.is/script.js"
    data-website-id={websiteId}
    data-domains={domains.join(',')}
    data-before-send="filterStorefrontEvent"
    data-exclude-search="true"
    data-exclude-hash="true"
    data-do-not-track="true"
  />
}
