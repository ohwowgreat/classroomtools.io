import type { Tool } from '@/data/tools'

// How the site presents the catalogue. Tool facts stay in data/tools.ts.
export const featuredSlug = 'lms'

export interface ToolGroup {
  id: string
  title: string
  slugs: string[]
}

export const toolGroups: ToolGroup[] = [
  { id: 'look', title: 'Look at images together', slugs: ['painting-notes', 'constellation-board', 'attention-heatmap', 'curatewith-art', 'jpeg-degradation'] },
  { id: 'read', title: 'Read and watch closely', slugs: ['close-reading', 'scene-notes'] },
  { id: 'exam', title: 'Run an exam', slugs: ['lockdown-browser', 'invigilation-clock'] },
  { id: 'plan', title: 'Plan a course', slugs: ['lms', 'reflow'] },
]

export function groupOf(slug: string): ToolGroup | undefined {
  return toolGroups.find(group => group.slugs.includes(slug))
}

// A tool added to the catalogue but not placed in a group yet still gets listed.
export function groupTools(tools: Tool[]): { id: string; title: string; tools: Tool[] }[] {
  const groups = toolGroups.map(({ id, title, slugs }) => ({
    id, title, tools: slugs.flatMap(slug => tools.filter(tool => tool.slug === slug)),
  }))
  return [...groups, { id: 'more', title: 'More tools', tools: tools.filter(tool => !groupOf(tool.slug)) }]
    .filter(group => group.tools.length > 0)
}
