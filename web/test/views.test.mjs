import { test } from 'node:test'
import assert from 'node:assert/strict'
import handler, { count, snapshot } from '../netlify/functions/home-views.mjs'

test('Shanghai midnight starts a new bucket and lifetime totals survive rollover', () => {
  let state = snapshot(null, Date.parse('2026-12-23T15:59Z'), true)
  state = snapshot(state, Date.parse('2026-12-23T16:00Z'), true)
  assert.deepEqual(state.days, { '2026-12-23': 1, '2026-12-24': 1 })
  state = snapshot(state, Date.parse('2027-01-01T10:00Z'), true)
  assert.equal(state.since, '2026-12-23')
  assert.equal(state.total, 3)
  assert.equal(Object.keys(state.days).length, 7)
  assert.equal(state.days['2026-12-23'], undefined)
  assert.equal(state.days['2026-12-31'], 0)
})

test('concurrent writes retry stale versions and reads do not increment', async () => {
  let state
  const store = {
    getWithMetadata: async () => state,
    setJSON: async (_, data, condition) => {
      if (state ? condition.onlyIfMatch !== state.etag : !condition.onlyIfNew) return { modified: false }
      state = { data, etag: String(data.total) }
      return { modified: true }
    }
  }
  await Promise.all(Array.from({ length: 12 }, () => count(store, true)))
  assert.equal((await count(store, false)).total, 12)
  assert.equal(state.data.total, 12)
})

test('cross-site writes are rejected', async () => {
  const request = new Request('https://lab.example/api/home-views', {
    method: 'POST', headers: { origin: 'https://other.example', 'x-lu-page': 'home' }
  })
  assert.equal((await handler(request, {})).status, 403)
})
