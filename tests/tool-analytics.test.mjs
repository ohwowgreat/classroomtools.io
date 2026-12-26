import test from 'node:test'
import assert from 'node:assert/strict'
import { storefrontFilter, toolEvent } from '../lib/toolAnalytics.ts'

const origin = 'https://classroomtools.io'
const tool = { slug: 'scene-notes', name: 'Scene Notes', externalUrl: origin + '/apps/scene-notes/' }

test('preview and Open expose only the tool and placement', () => {
  for (const [event, placement] of [
    ['tool_preview', 'featured'], ['tool_preview', 'list'],
    ['tool_open', 'list'], ['tool_open', 'featured'], ['tool_open', 'preview'], ['tool_open', 'detail'],
  ]) {
    assert.deepEqual(toolEvent(event, tool, placement), {
      'data-umami-event': event,
      'data-umami-event-tool': 'Scene Notes',
      'data-umami-event-slug': 'scene-notes',
      'data-umami-event-placement': placement,
    })
  }
})

test('source-only and unavailable tools can be previewed but never count as opens', () => {
  for (const githubUrl of [undefined, 'https://github.com/example/repo']) {
    const entry = { ...tool, externalUrl: undefined, githubUrl }
    assert.deepEqual(toolEvent('tool_open', entry, 'list'), {})
    assert.equal(toolEvent('tool_preview', entry, 'list')['data-umami-event'], 'tool_preview')
  }
})

test('storefront events exclude classroom links and keep only external referral origins', () => {
  const filter = storefrontFilter(origin, [tool.slug])
  assert.deepEqual(filter('event', {
    url: origin + '/?query=private#tools', referrer: '/apps/painting-notes/?room=private',
  }), { url: origin + '/', referrer: '' })
  assert.deepEqual(filter('event', {
    url: '/scene-notes/', referrer: 'https://example.org/class/private?room=private', name: 'tool_open',
  }), { url: origin + '/scene-notes/', referrer: 'https://example.org', name: 'tool_open' })
  for (const url of ['/apps/scene-notes/', '/apps/painting-notes/?room=private', '/research', 'https://lms.classroomtools.io/']) {
    assert.equal(filter('event', { url }), false)
  }
  assert.equal(filter('identify', { url: '/' }), false)
})
