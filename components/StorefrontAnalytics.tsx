'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'
import { storefrontFilter } from '@/lib/toolAnalytics'

const domains = ['classroomtools.io', 'www.classroomtools.io']
// Public Umami embed ID. Keep the same value for all static export pipelines.
const websiteId = '92759d66-01e5-4132-a3f3-90cf3fe3179d'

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
