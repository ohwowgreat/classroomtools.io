import test from 'node:test'
import assert from 'node:assert/strict'
import { getTools } from '../data/tools.ts'
import { featuredSlug, groupTools, toolGroups } from '../lib/toolGroups.ts'

test('every catalogue tool is listed exactly once', () => {
  const listed = groupTools(getTools()).flatMap(group => group.tools.map(tool => tool.slug))
  assert.deepEqual([...listed].sort(), getTools().map(tool => tool.slug).sort())
})

test('groups and the featured tool only name tools in the catalogue', () => {
  const slugs = getTools().map(tool => tool.slug)
  for (const slug of [featuredSlug, ...toolGroups.flatMap(group => group.slugs)]) assert.ok(slugs.includes(slug), slug)
})

test('a tool without a group still appears', () => {
  const groups = groupTools([...getTools(), { ...getTools()[0], slug: 'brand-new' }])
  assert.deepEqual(groups.at(-1).tools.map(tool => tool.slug), ['brand-new'])
})
