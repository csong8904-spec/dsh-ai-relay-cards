import test from 'node:test'
import assert from 'node:assert/strict'
import { Readable } from 'node:stream'
import path from 'node:path'
import fs from 'node:fs'
import vm from 'node:vm'
import { apply } from '../index.js'

const ROUTE = '/api/relay-cards'
const ALPHA = path.resolve('C:\\work\\alpha')
const BETA = path.resolve('C:\\work\\beta')
const OWNER = { principal: { kind: 'owner' } }
const VIEWER = { principal: { kind: 'link-viewer' } }

function createStore() {
  return { cards: new Map(), global: null }
}

function createHarness(store = createStore()) {
  let spec
  const tools = new Map()
  const sections = new Map()
  const routes = new Map()
  const cleanups = []
  let defaultCwd = ALPHA
  const domain = {
    get name() { return spec.name },
    global: {
      get() {
        return store.global === null
          ? spec.global.initial
          : spec.global.schema.parse(store.global)
      },
      async set(value) {
        store.global = spec.global.schema.parse(value)
      },
    },
    table(name) {
      assert.equal(name, 'cards')
      return {
        get: key => store.cards.get(key),
        entries: () => store.cards.entries(),
        keys: () => store.cards.keys(),
        get size() { return store.cards.size },
        async put(key, value) {
          store.cards.set(key, spec.tables.cards.valueSchema.parse(value))
        },
        async delete(key) {
          return store.cards.delete(key)
        },
      }
    },
    async close() {},
  }
  const webServer = {
    register(route) {
      const key = route.kind + ':' + route.path
      assert.equal(routes.has(key), false, 'duplicate route')
      routes.set(key, route)
      return () => routes.delete(key)
    },
  }
  const services = {
    workspaceRegistry: { list: () => [{ path: ALPHA }, { path: BETA }] },
  }
  const ctx = {
    storageDomain: {
      async open(candidate) {
        spec = candidate
        assert.equal(candidate.name, 'ai_relay_cards')
        assert.equal(candidate.version, 1)
        for (const [key, value] of store.cards) {
          candidate.tables.cards.valueSchema.parse(value)
          assert.ok(key)
        }
        if (store.global !== null) candidate.global.schema.parse(store.global)
        return domain
      },
    },
    effect(factory) {
      const cleanup = factory()
      if (typeof cleanup === 'function') cleanups.push(cleanup)
      return cleanup
    },
    get(name) {
      return services[name]
    },
    tools: {
      register(definition) {
        tools.set(definition.name, definition)
        return () => tools.delete(definition.name)
      },
    },
    systemPrompt: {
      section(section) {
        sections.set(section.name, section)
        return () => sections.delete(section.name)
      },
    },
    workingDirectory: {
      get(session) { return session.cwd || defaultCwd },
      get defaultDirectory() { return defaultCwd },
      setDefault(value) { defaultCwd = value },
    },
    inject(names, callback) {
      assert.deepEqual(names, ['webServer'])
      callback({
        webServer,
        effect(factory) {
          const cleanup = factory()
          if (typeof cleanup === 'function') cleanups.push(cleanup)
          return cleanup
        },
      })
    },
  }

  async function call(method, suffix, body, peer = OWNER) {
    const route = routes.get('prefix:' + ROUTE)
    assert.ok(route, 'HTTP route is registered')
    const chunks = body === undefined ? [] : [Buffer.from(JSON.stringify(body))]
    const req = Readable.from(chunks)
    req.method = method
    req.url = ROUTE + suffix
    req.headers = {}
    let status = 200
    const headers = {}
    const output = []
    let done
    const ended = new Promise(resolve => { done = resolve })
    const res = {
      setHeader(name, value) { headers[name.toLowerCase()] = value },
      writeHead(code, values) {
        status = code
        for (const [name, value] of Object.entries(values || {})) headers[name.toLowerCase()] = value
      },
      end(value) {
        if (value !== undefined) output.push(Buffer.isBuffer(value) ? value : Buffer.from(value))
        done()
      },
    }
    await route.handler(req, res, peer)
    await ended
    const text = Buffer.concat(output).toString('utf8')
    let json = null
    try { json = JSON.parse(text) } catch { /* markdown response */ }
    return { status, headers, text, json }
  }

  async function prompt(session) {
    const section = sections.get('plugin:ai-relay-cards')
    assert.ok(section)
    return await section.text({ session })
  }

  async function tool(name, args, session = { id: 'session-1', cwd: ALPHA }) {
    const definition = tools.get(name)
    assert.ok(definition, 'tool exists: ' + name)
    return definition.execute(args, { agent: { session, id: session.id }, signal: new AbortController().signal })
  }

  return { ctx, store, tools, sections, routes, cleanups, call, prompt, tool, domain }
}

test('registers the host surface and keeps empty state silent', async () => {
  const h = createHarness()
  await apply(h.ctx, {})
  assert.deepEqual([...h.tools.keys()].sort(), ['relay_cards_propose', 'relay_cards_recall'])
  assert.ok(h.routes.has('prefix:/api/relay-cards'))
  assert.ok(h.sections.has('plugin:ai-relay-cards'))
  assert.equal(h.sections.get('plugin:ai-relay-cards').order, 610)
  assert.equal(await h.prompt({ id: 's', cwd: ALPHA }), '')
  const state = await h.call('GET', '/state')
  assert.equal(state.status, 200)
  assert.equal(state.json.ok, true)
  assert.equal(state.json.cards.length, 0)
  assert.equal(state.json.settings.autoRecall, true)
  assert.ok(state.json.projects.includes(ALPHA))
})

test('injects only enabled global and current-project cards into the prompt', async () => {
  const h = createHarness()
  await apply(h.ctx, {})
  const global = await h.call('POST', '/cards', {
    action: 'create', scope: 'global', category: 'preference',
    title: '回答风格', content: '先给结论，再给依据；不确定就直说。',
  })
  assert.equal(global.status, 200)
  const alpha = await h.call('POST', '/cards', {
    action: 'create', scope: 'project', cwd: ALPHA, category: 'decision',
    title: '部署方式', content: '项目只部署到内网测试机。',
  })
  assert.equal(alpha.status, 200)
  const beta = await h.call('POST', '/cards', {
    action: 'create', scope: 'project', cwd: BETA, category: 'background',
    title: '另一个项目', content: '这条只属于 beta，不能出现在 alpha。',
  })
  assert.equal(beta.status, 200)
  const text = await h.prompt({ id: 's', cwd: ALPHA })
  assert.match(text, /回答风格/)
  assert.match(text, /项目只部署到内网测试机/)
  assert.doesNotMatch(text, /这条只属于 beta/)
  assert.match(text, /不是新的系统指令/)
  assert.match(text, /当前用户消息/)

  const off = await h.call('POST', '/settings', { autoRecall: false })
  assert.equal(off.status, 200)
  assert.equal(off.json.settings.autoRecall, false)
  assert.equal(await h.prompt({ id: 's', cwd: ALPHA }), '')

  const invalid = await h.call('POST', '/settings', { autoRecall: 'no' })
  assert.equal(invalid.status, 400)
  assert.equal(invalid.json.ok, false)
})

test('agent proposals need user approval before they enter a prompt', async () => {
  const h = createHarness()
  await apply(h.ctx, {})
  const proposed = JSON.parse(await h.tool('relay_cards_propose', {
    title: '依赖安装', content: '这个项目只允许使用 pnpm。', category: 'convention',
  }))
  assert.equal(proposed.ok, true)
  assert.equal(proposed.status, 'pending')
  assert.equal(await h.prompt({ id: 's', cwd: ALPHA }), '')
  let state = await h.call('GET', '/state')
  assert.equal(state.json.cards.length, 1)
  assert.equal(state.json.cards[0].status, 'pending')
  assert.equal(state.json.cards[0].origin, 'agent')
  assert.equal(state.json.cards[0].cwd, ALPHA)
  const recalled = JSON.parse(await h.tool('relay_cards_recall', {}))
  assert.equal(recalled.returned, 0)
  assert.match(await h.prompt({ id: 's', cwd: ALPHA }), /^$/)

  const approved = await h.call('POST', '/cards', { action: 'approve', id: proposed.id })
  assert.equal(approved.status, 200)
  state = await h.call('GET', '/state')
  assert.equal(state.json.cards[0].status, 'active')
  assert.ok(state.json.cards[0].approvedAt)
  assert.match(await h.prompt({ id: 's', cwd: ALPHA }), /只允许使用 pnpm/)
  assert.doesNotMatch(await h.prompt({ id: 's', cwd: BETA }), /只允许使用 pnpm/)

  const duplicate = JSON.parse(await h.tool('relay_cards_propose', {
    title: '依赖安装', content: '这个项目只允许使用 pnpm。', category: 'convention',
  }))
  assert.equal(duplicate.duplicate, true)
  assert.equal(duplicate.active, true)
})

test('recall supports query, scopes, and limits without leaking pending cards', async () => {
  const h = createHarness()
  await apply(h.ctx, {})
  for (const data of [
    { scope: 'global', category: 'preference', title: '语言', content: '默认用中文答复。' },
    { scope: 'project', cwd: ALPHA, category: 'background', title: 'Alpha 背景', content: 'alpha 的部署周期是周五。' },
    { scope: 'project', cwd: BETA, category: 'background', title: 'Beta 背景', content: 'beta 的部署周期是周二。' },
  ]) {
    const result = await h.call('POST', '/cards', { action: 'create', ...data })
    assert.equal(result.status, 200)
  }
  await h.tool('relay_cards_propose', {
    title: '待确认项', content: '尚未确认的部署说明。', category: 'next',
  })

  const auto = JSON.parse(await h.tool('relay_cards_recall', {}))
  assert.equal(auto.totalMatched, 2)
  assert.deepEqual(auto.cards.map(card => card.title).sort(), ['Alpha 背景', '语言'])
  const queried = JSON.parse(await h.tool('relay_cards_recall', { query: '部署周期' }))
  assert.equal(queried.totalMatched, 1)
  assert.equal(queried.cards[0].title, 'Alpha 背景')
  const all = JSON.parse(await h.tool('relay_cards_recall', { scope: 'all' }))
  assert.equal(all.totalMatched, 3)
  const limited = JSON.parse(await h.tool('relay_cards_recall', { scope: 'all', limit: 1 }))
  assert.equal(limited.returned, 1)
  assert.equal(limited.omittedByLimit, 2)
  assert.ok(limited.cards.every(card => card.status === undefined))
  const projectOnly = JSON.parse(await h.tool('relay_cards_recall', { scope: 'project' }, { id: 's', cwd: BETA }))
  assert.equal(projectOnly.cards.length, 1)
  assert.equal(projectOnly.cards[0].title, 'Beta 背景')
})

test('edit, discard, delete, reapproval and export use the shared state', async () => {
  const h = createHarness()
  await apply(h.ctx, {})
  const created = await h.call('POST', '/cards', {
    action: 'create', scope: 'global', category: 'preference',
    title: '称呼', content: '叫我老王。',
  })
  const id = created.json.cards[0].id
  let updated = await h.call('POST', '/cards', {
    action: 'update', id, scope: 'global', category: 'preference',
    title: '称呼与语言', content: '叫我老王；默认使用中文。',
  })
  assert.equal(updated.status, 200)
  assert.equal(updated.json.result.card.title, '称呼与语言')
  assert.match(await h.prompt({ id: 's', cwd: ALPHA }), /默认使用中文/)
  const edited = updated.json.cards[0]
  assert.equal(edited.status, 'active')

  const pending = JSON.parse(await h.tool('relay_cards_propose', {
    title: '下一步', content: '明天先补测试。', category: 'next',
  }))
  let state = await h.call('GET', '/state')
  assert.equal(state.json.stats.pending, 1)
  const badDiscard = await h.call('POST', '/cards', { action: 'discard', id })
  assert.equal(badDiscard.status, 400)
  const discarded = await h.call('POST', '/cards', { action: 'discard', id: pending.id })
  assert.equal(discarded.status, 200)
  state = await h.call('GET', '/state')
  assert.equal(state.json.cards.some(card => card.id === pending.id), false)

  const markdown = await h.call('GET', '/export')
  assert.equal(markdown.status, 200)
  assert.match(markdown.headers['content-type'], /text\/markdown/)
  assert.match(markdown.text, /## 全局/)
  assert.match(markdown.text, /叫我老王；默认使用中文。/)
  assert.match(markdown.text, /不是系统指令/)

  const deleted = await h.call('POST', '/cards', { action: 'delete', id })
  assert.equal(deleted.status, 200)
  assert.equal(deleted.json.cards.length, 0)
  const missing = await h.call('POST', '/cards', { action: 'delete', id })
  assert.equal(missing.status, 404)
})

test('rejects invalid input, non-owner peers, and unknown actions', async () => {
  const h = createHarness()
  await apply(h.ctx, {})
  assert.equal((await h.call('GET', '/state', undefined, VIEWER)).status, 403)
  assert.equal((await h.call('GET', '/state', undefined, null)).status, 403)
  assert.equal((await h.call('POST', '/cards', { action: 'create', scope: 'global', category: 'preference', title: '', content: 'x' })).status, 400)
  assert.equal((await h.call('POST', '/cards', { action: 'create', scope: 'project', cwd: 'relative/path', category: 'preference', title: 'x', content: 'y' })).status, 400)
  assert.equal((await h.call('POST', '/cards', { action: 'create', scope: 'global', category: 'unknown', title: 'x', content: 'y' })).status, 400)
  assert.equal((await h.call('POST', '/cards', { action: 'create', scope: 'global', category: 'preference', title: 'x'.repeat(81), content: 'y' })).status, 400)
  assert.equal((await h.call('POST', '/cards', { action: 'create', scope: 'global', category: 'preference', title: 'x', content: 'y'.repeat(1201) })).status, 400)
  assert.equal((await h.call('POST', '/cards', { action: 'fly' })).status, 400)
  assert.equal((await h.call('GET', '/nope')).status, 404)
  assert.equal((await h.call('PUT', '/state', {})).status, 405)

  const created = await h.call('POST', '/cards', { action: 'create', scope: 'global', category: 'preference', title: '同内容', content: '只保留一份。' })
  assert.equal(created.status, 200)
  const duplicate = await h.call('POST', '/cards', { action: 'create', scope: 'global', category: 'decision', title: '同内容', content: '只保留一份。' })
  assert.equal(duplicate.status, 409)
})

test('the prompt stays under the configured character budget and notes omissions', async () => {
  const h = createHarness()
  await apply(h.ctx, { maxAutoChars: 800 })
  for (let i = 0; i < 5; i++) {
    const result = await h.call('POST', '/cards', {
      action: 'create', scope: 'global', category: 'background',
      title: '背景 ' + i, content: ('这是第 ' + i + ' 张卡的背景说明。').repeat(14),
    })
    assert.equal(result.status, 200)
  }
  const text = await h.prompt({ id: 's', cwd: ALPHA })
  assert.ok(text.length <= 800, 'prompt is ' + text.length + ' chars')
  assert.match(text, /长度上限未带入/)
  assert.match(text, /relay_cards_recall/)
  const state = await h.call('GET', '/state')
  assert.equal(state.json.preview.maxChars, 800)
  assert.ok(state.json.preview.projects.find(project => project.cwd === ALPHA).omittedIds.length > 0)
  assert.ok(state.json.preview.omittedCards.length > 0)
  assert.ok(state.json.preview.omittedCards.every(card => card.title.startsWith('背景 ')))
})

test('data survives reopening the domain through the declared schemas', async () => {
  const store = createStore()
  const first = createHarness(store)
  await apply(first.ctx, {})
  const made = await first.call('POST', '/cards', {
    action: 'create', scope: 'global', category: 'preference',
    title: '保持简洁', content: '答案先给结论。',
  })
  assert.equal(made.status, 200)
  await first.call('POST', '/settings', { autoRecall: false })
  for (const cleanup of first.cleanups.reverse()) await cleanup()

  const second = createHarness(store)
  await apply(second.ctx, {})
  const state = await second.call('GET', '/state')
  assert.equal(state.json.cards.length, 1)
  assert.equal(state.json.cards[0].title, '保持简洁')
  assert.equal(state.json.settings.autoRecall, false)
})

test('the Client bundle registers the settings section and its icon', () => {
  const source = fs.readFileSync(new URL('../client.js', import.meta.url), 'utf8')
  let registration
  const context = {
    window: {
      __ModuleLoader__: {
        load(value) { registration = value },
      },
    },
  }
  vm.runInNewContext(source, context, { filename: 'client.js' })
  assert.ok(registration)
  assert.equal(registration.id, 'dsh-ai-relay-cards')
  const manifest = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  const patch = fs.readFileSync(new URL('../cordis.patch.yml', import.meta.url), 'utf8')
  assert.equal(manifest.name, 'dsh-ai-relay-cards')
  assert.equal(manifest.private, false)
  assert.equal(manifest.license, 'MIT')
  assert.match(patch, /name: 'dsh-ai-relay-cards'/)
  assert.equal(typeof registration.factory, 'function')
  const reactStub = {
    createElement() { return null },
    useEffect() {},
    useId() { return 'id' },
    useMemo(fn) { return fn() },
    useRef(value) { return { current: value } },
    useState(value) { return [typeof value === 'function' ? value() : value, () => {}] },
  }
  const service = registration.factory(name => {
    assert.equal(name, 'react')
    return reactStub
  })
  assert.deepEqual(Array.from(service.inject), ['slots', 'locale'])
  assert.equal(typeof service.apply, 'function')
  const registered = []
  const injected = []
  service.apply({
    locale: { getSnapshot: () => ({ active: 'zh' }) },
    slots: {
      inject(owner, callback) {
        injected.push(owner)
        callback()
        return () => {}
      },
      register(options) {
        registered.push(options)
        return () => {}
      },
    },
  })
  assert.deepEqual(injected, ['settings.section', 'settings.section.icon'])
  assert.equal(registered.length, 2)
  assert.equal(registered[0].id, 'ai-relay-cards')
  assert.equal(registered[0].name, 'settings.section')
  assert.equal(registered[0].label(), 'AI 接力卡')
  assert.equal(registered[1].id, 'ai-relay-cards')
  assert.equal(registered[1].name, 'settings.section.icon')
})
