import type { Tool } from '@/data/tools'

type Placement = 'featured' | 'list' | 'preview' | 'detail'

// Only mark the controls themselves. Umami handles clicks on nested icons too.
export function toolEvent(event: 'tool_preview' | 'tool_open', tool: Tool, placement: Placement) {
  // An index row can fall back to GitHub or have no launch link at all.
  if (event === 'tool_open' && !tool.externalUrl) return {}
  return {
    'data-umami-event': event,
    'data-umami-event-tool': tool.name,
    'data-umami-event-slug': tool.slug,
    'data-umami-event-placement': placement,
  }
}

type Payload = { url: string; referrer?: string }

// The site layout stays mounted during client-side navigation. Allow only the
// catalogue and its tool pages, even if another route shares that layout.
export function storefrontFilter(origin: string, slugs: string[]) {
  const paths = new Set(['/', ...slugs.map(slug => `/${slug}`)])
  return (type: string, payload: Payload) => {
    if (type !== 'event') return false
    const page = new URL(payload.url, origin)
    if (page.origin !== origin || !paths.has(page.pathname.replace(/\/$/, '') || '/')) return false
    // A referrer may be a classroom room link. Only keep external origins.
    const from = new URL(payload.referrer || '/', origin)
    return { ...payload, url: origin + page.pathname, referrer: from.origin === origin ? '' : from.origin }
  }
}
