import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

test('the app renders its welcoming home page without Supabase credentials', async () => {
  const envDir = await mkdtemp(path.join(tmpdir(), 'bloom-now-env-'))
  const originalUrl = process.env.VITE_SUPABASE_URL
  const originalKey = process.env.VITE_SUPABASE_ANON_KEY
  delete process.env.VITE_SUPABASE_URL
  delete process.env.VITE_SUPABASE_ANON_KEY

  let server
  try {
    server = await createServer({
      appType: 'custom',
      envDir,
      server: { middlewareMode: true }
    })
    const { default: App } = await server.ssrLoadModule('/src/App.jsx')
    const html = renderToString(createElement(App))
    assert.match(html, /A little support can help you bloom/)
    assert.match(html, /Explore support/)
    assert.doesNotMatch(html, /Search Mental Health Services/)
  } finally {
    await server?.close()
    await rm(envDir, { recursive: true, force: true })
    if (originalUrl === undefined) delete process.env.VITE_SUPABASE_URL
    else process.env.VITE_SUPABASE_URL = originalUrl
    if (originalKey === undefined) delete process.env.VITE_SUPABASE_ANON_KEY
    else process.env.VITE_SUPABASE_ANON_KEY = originalKey
  }
})

test('the support directory renders exactly three cards with official phone links', async () => {
  const envDir = await mkdtemp(path.join(tmpdir(), 'bloom-now-env-'))
  const originalUrl = process.env.VITE_SUPABASE_URL
  const originalKey = process.env.VITE_SUPABASE_ANON_KEY
  delete process.env.VITE_SUPABASE_URL
  delete process.env.VITE_SUPABASE_ANON_KEY

  let server
  try {
    server = await createServer({
      appType: 'custom',
      envDir,
      server: { middlewareMode: true }
    })
    const { default: Directory } = await server.ssrLoadModule('/src/pages/Directory.jsx')
    const html = renderToString(createElement(Directory, { onNavigate: () => {} }))

    assert.equal((html.match(/<article\b/g) || []).length, 3)
    assert.match(html, /iCALL/)
    assert.match(html, /Mind/)
    assert.match(html, /Samaritans/)
    assert.match(html, /href="tel:9152987821"/)
    assert.match(html, /href="tel:03001233393"/)
    assert.match(html, /href="tel:116123"/)
    assert.equal((html.match(/target="_blank" rel="noopener noreferrer"/g) || []).length, 3)
  } finally {
    await server?.close()
    await rm(envDir, { recursive: true, force: true })
    if (originalUrl === undefined) delete process.env.VITE_SUPABASE_URL
    else process.env.VITE_SUPABASE_URL = originalUrl
    if (originalKey === undefined) delete process.env.VITE_SUPABASE_ANON_KEY
    else process.env.VITE_SUPABASE_ANON_KEY = originalKey
  }
})
