import type { Tool } from '@/data/tools'

// How the site presents the catalogue. Tool facts stay in data/tools.ts.
export const featuredSlug = 'lms'

export interface ToolGroup {
  id: string
  title: string
  promise: string
  slugs: string[]
}

export const toolGroups: ToolGroup[] = [
  { id: 'look', title: 'Look at images together', promise: 'Get every student looking, and give the class something real to talk about.', slugs: ['painting-notes', 'constellation-board', 'attention-heatmap', 'curatewith-art', 'jpeg-degradation'] },
  { id: 'read', title: 'Read and watch closely', promise: 'Slow the class down long enough to gather evidence.', slugs: ['close-reading', 'scene-notes'] },
  { id: 'exam', title: 'Run an exam', promise: 'Fewer distractions on screen, and no internet needed.', slugs: ['lockdown-browser', 'invigilation-clock'] },
  { id: 'plan', title: 'Plan a course', promise: 'Lose a teaching week without losing the plan.', slugs: ['lms', 'reflow'] },
]

export function groupOf(slug: string): ToolGroup | undefined {
  return toolGroups.find(group => group.slugs.includes(slug))
}

// A tool added to the catalogue but not placed in a group yet still gets listed.
export function groupTools(tools: Tool[]): { id: string; title: string; promise?: string; tools: Tool[] }[] {
  const groups = toolGroups.map(({ id, title, promise, slugs }) => ({
    id, title, promise, tools: slugs.flatMap(slug => tools.filter(tool => tool.slug === slug)),
  }))
  return [...groups, { id: 'more', title: 'More tools', tools: tools.filter(tool => !groupOf(tool.slug)) }]
    .filter(group => group.tools.length > 0)
}
