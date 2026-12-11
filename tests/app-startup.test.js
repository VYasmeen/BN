import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

async function renderPage(modulePath, props) {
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
    const { default: Page } = await server.ssrLoadModule(modulePath)
    return renderToString(createElement(Page, props))
  } finally {
    await server?.close()
    await rm(envDir, { recursive: true, force: true })
    if (originalUrl === undefined) delete process.env.VITE_SUPABASE_URL
    else process.env.VITE_SUPABASE_URL = originalUrl
    if (originalKey === undefined) delete process.env.VITE_SUPABASE_ANON_KEY
    else process.env.VITE_SUPABASE_ANON_KEY = originalKey
  }
}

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

    const navigationHtml = html.match(/<nav\b[\s\S]*?<\/nav>/)?.[0] || ''
    const navigationLabels = ['Home', 'Support', 'Search', 'Learn', 'Contribute']
    const navigationPositions = navigationLabels.map(label =>
      navigationHtml.indexOf(`>${label}</button>`)
    )
    assert.ok(navigationPositions.every(position => position >= 0))
    assert.deepEqual([...navigationPositions].sort((a, b) => a - b), navigationPositions)
  } finally {
    await server?.close()
    await rm(envDir, { recursive: true, force: true })
    if (originalUrl === undefined) delete process.env.VITE_SUPABASE_URL
    else process.env.VITE_SUPABASE_URL = originalUrl
    if (originalKey === undefined) delete process.env.VITE_SUPABASE_ANON_KEY
    else process.env.VITE_SUPABASE_ANON_KEY = originalKey
  }
})

test('free international helpline numbers are visible without expanding a dropdown', async () => {
  const html = await renderPage('/src/components/HelplineBar.jsx', {})

  assert.match(html, /Immediate support · Free helplines/)
  assert.match(html, /href="tel:14416"/)
  assert.match(html, /href="tel:988"/)
  assert.match(html, /href="tel:116123"/)
  assert.match(html, /href="tel:1737"/)
  assert.match(html, /Find a verified local helpline/)
  assert.doesNotMatch(html, /aria-expanded/)
})

test('the support choice page offers a scripted Inu demo or human support', async () => {
  const html = await renderPage('/src/pages/SupportStart.jsx', {
    onNavigate: () => {},
    onStartChat: () => {}
  })

  assert.match(html, /Talk with Inu \(demo\)/)
  assert.match(html, /Talk to a human/)
  assert.match(html, /not sent to an AI service or saved/)
  assert.match(html, /opens the directory without sending this note/)
})

test('search waits for user input and then shows matching support-style cards', async () => {
  const idleHtml = await renderPage('/src/pages/Search.jsx', { initialSearchText: '' })

  assert.match(idleHtml, /Search by organisation or location/)
  assert.match(idleHtml, /Enter an organisation, city, country, or region/)
  assert.match(idleHtml, /id="region-filter"/)
  assert.match(idleHtml, /id="type-filter"/)
  assert.doesNotMatch(idleHtml, /type="checkbox"/)
  assert.match(idleHtml, /Enter a location or choose a filter/)
  assert.doesNotMatch(idleHtml, /<article\b/)

  const resultsHtml = await renderPage('/src/pages/Search.jsx', {
    initialSearchText: 'Mumbai'
  })

  assert.equal((resultsHtml.match(/<article\b/g) || []).length, 2)
  assert.match(resultsHtml, /min-h-\[390px\]/)
  assert.match(resultsHtml, /grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3/)

  const correctedLocationHtml = await renderPage('/src/pages/Search.jsx', {
    initialSearchText: 'Banglore, Karnataka'
  })

  assert.match(correctedLocationHtml, /Bangalore, Karnataka, India/)
})

test('the floating Inu widget offers chat, human support, and service search routes', async () => {
  const html = await renderPage('/src/App.jsx', {})

  assert.match(html, /Open Inu support chat/)
  assert.match(html, /Talk with Inu/)
  assert.match(html, /Talk to a human/)
  assert.match(html, /Search support by location or service/)
})

test('Inu chat labels itself as a scripted demo and keeps human and urgent support visible', async () => {
  const html = await renderPage('/src/pages/InuChat.jsx', {
    initialStory: '',
    onInitialStorySent: () => {},
    onNavigate: () => {}
  })

  assert.match(html, /She\/her character · scripted demo · not a live AI or therapist/)
  assert.match(html, /Talk to a human/)
  assert.match(html, /immediate danger/)
  assert.match(html, /scripted demo cannot respond to crisis disclosures/)
  assert.match(html, /Message Inu/)
})

test('the support directory renders nine cards per page with official contact links', async () => {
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

    assert.equal((html.match(/<article\b/g) || []).length, 9)
    assert.match(html, /Page <!-- -->1<!-- --> of <!-- -->2/)
    assert.match(html, />Next</)
    assert.match(html, /iCALL/)
    assert.match(html, /Mind/)
    assert.match(html, /Samaritans/)
    assert.match(html, /988 Suicide &amp; Crisis Lifeline/)
    assert.match(html, /href="tel:9152987821"/)
    assert.match(html, /href="tel:03001233393"/)
    assert.match(html, /href="tel:116123"/)
    const organisationCards = html.match(/<article\b[\s\S]*?<\/article>/g) || []
    assert.equal(
      organisationCards.reduce(
        (total, card) => total + (card.match(/target="_blank" rel="noopener noreferrer"/g) || []).length,
        0
      ),
      9
    )
  } finally {
    await server?.close()
    await rm(envDir, { recursive: true, force: true })
    if (originalUrl === undefined) delete process.env.VITE_SUPABASE_URL
    else process.env.VITE_SUPABASE_URL = originalUrl
    if (originalKey === undefined) delete process.env.VITE_SUPABASE_ANON_KEY
    else process.env.VITE_SUPABASE_ANON_KEY = originalKey
  }
})
