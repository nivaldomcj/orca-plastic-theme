import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

function readJson(path, reviver) {
  return JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'), reviver)
}

const { themes, terminalThemes } = readJson('orca-plugin.json').contributes

const plastic = {
  black: '#5F6672', red: '#E06C75', green: '#98C379', yellow: '#E5C07B',
  blue: '#61AFEF', magenta: '#B57EDC', cyan: '#56B6C2', white: '#A9B2C3'
}
const legacy = { ...plastic, black: '#21252B', yellow: '#D19A66' }
const legacyBright = {
  black: '#5F6672', red: '#D74E42', green: '#69C52E', yellow: '#E9D16C',
  blue: '#1085FF', magenta: '#8B00FF', cyan: '#08E8DE', white: '#D4D7D9'
}

function luminance(hex) {
  const [r, g, b] = hex.slice(1).match(/../g).map(byte => {
    const c = parseInt(byte, 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrastRatio(text, surface) {
  const a = luminance(text)
  const b = luminance(surface)
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

function assertContrast(text, surface, minimum) {
  const ratio = contrastRatio(text, surface)
  assert.ok(ratio >= minimum, `${text} on ${surface} has only ${ratio.toFixed(2)}:1 contrast`)
}

const standard = {
  id: 'plastic', title: 'Plastic', foreground: '#A9B2C3', normal: plastic, bright: plastic,
  tabBar: '#0D1117', variable: '#C6CCD7', functionName: '#B57EDC', builtInType: '#E5C07B'
}

const variants = [
  standard,
  { ...standard, id: 'plastic-bright', title: 'Plastic Bright', foreground: '#C6CCD7' },
  { ...standard, id: 'plastic-soft', title: 'Plastic Soft', variable: standard.foreground },
  {
    id: 'plastic-legacy', title: 'Plastic Legacy', foreground: '#A9B2C3', normal: legacy, bright: legacyBright,
    tabBar: '#181A1F', variable: '#D4D7D9', functionName: '#D19A66', builtInType: '#56B6C2'
  }
]

for (const variant of variants) {
  const { id, title, normal, bright } = variant
  const app = themes.find(theme => theme.id === id)
  const palette = terminalThemes.find(theme => theme.id === id + '-terminal')

  test(`${title} is available as a dark theme and terminal palette`, () => {
    assert.equal(app?.title, title)
    assert.equal(palette?.title, title)
    assert.equal(readJson(app.path).base, 'dark')
    assert.equal(readJson(palette.path).mode, 'dark')
  })

  test(`${title} meets Orca's syntax and text contrast requirements`, () => {
    const { tokens, tokenColors } = readJson(app.path)
    for (const { settings } of tokenColors) {
      if (settings.foreground) assertContrast(settings.foreground, tokens['--editor-surface'], 3)
    }
    for (const name of ['primary', 'secondary', 'muted', 'accent', 'sidebar', 'tab-active', 'tab-inactive']) {
      assertContrast(tokens[`--${name}-foreground`], tokens[`--${name}`], 4.5)
    }
    assertContrast(tokens['--foreground'], tokens['--background'], 4.5)
    const { terminal } = readJson(palette.path)
    assertContrast(terminal.foreground, terminal.background, 4.5)
    assertContrast(terminal.selectionForeground, terminal.selectionBackground, 4.5)
    assertContrast(tokens['--text-link'], tokens['--editor-surface'], 4.5)
  })

  test(`${title} preserves its interface and syntax colors`, () => {
    const { tokens, tokenColors } = readJson(app.path)
    const color = scope => tokenColors.find(rule => rule.scope.includes(scope))?.settings.foreground
    assert.equal(tokens['--foreground'], variant.foreground)
    assert.equal(readJson(palette.path).terminal.foreground, variant.foreground)
    assert.equal(tokens['--tab-bar'], variant.tabBar)
    assert.equal(tokens['--sidebar-foreground'], variant.variable)
    assert.equal(color('punctuation'), tokens['--foreground'])
    assert.equal(color('entity.name.function'), variant.functionName)
    assert.equal(color('support.type'), variant.builtInType)
    assert.equal(color('variable'), variant.variable)
  })

  test(`${title} preserves all 16 ANSI colors`, () => {
    const { terminal } = readJson(palette.path)
    for (const [name, color] of Object.entries(normal)) {
      const brightName = 'bright' + name[0].toUpperCase() + name.slice(1)
      assert.equal(terminal[name], color, name)
      assert.equal(terminal[brightName], bright[name], brightName)
    }
  })
}

test('Plastic Bright keeps inactive tabs, comments and ignored files muted', () => {
  const { tokens, tokenColors } = readJson('themes/bright.json')
  assert.equal(tokens['--tab-inactive-foreground'], '#8F98A8')
  assert.equal(tokens['--git-decoration-ignored'], '#69707C')
  const comment = tokenColors.find(rule => rule.scope.includes('comment') && rule.settings.foreground)
  assert.equal(comment.settings.foreground, '#69707C')
})

test('Plastic Bright keeps branch labels readable and dimmer than workspace names', () => {
  const { tokens } = readJson('themes/bright.json')
  const sidebar = tokens['--worktree-sidebar']
  const workspace = contrastRatio(tokens['--foreground'], sidebar)
  const branch = contrastRatio(tokens['--muted-foreground'], sidebar)
  assert.ok(branch >= 4.5 && branch < workspace, `Branch contrast ${branch}, workspace contrast ${workspace}`)
})

test('Plastic Bright changes only the workspace background and intended text colors', () => {
  const app = readJson('themes/dark.json')
  const palette = readJson('themes/terminal.json')
  assert.equal(app.tokens['--sidebar'], '#181A1F')
  assert.equal(app.tokens['--worktree-sidebar'], undefined)
  app.tokens['--worktree-sidebar'] = '#0D1117'
  for (const token of ['--foreground', '--host-badge-foreground', '--chat-muted-foreground']) {
    app.tokens[token] = '#C6CCD7'
  }
  app.tokens['--muted-foreground'] = standard.foreground
  const punctuation = app.tokenColors.find(rule => rule.scope.includes('punctuation'))
  punctuation.settings.foreground = '#C6CCD7'
  palette.terminal.foreground = '#C6CCD7'
  assert.deepEqual(readJson('themes/bright.json'), app)
  assert.deepEqual(readJson('themes/bright-terminal.json'), palette)
})

test('Plastic Soft replaces Bright’s primary gray in the app, editor and terminal', () => {
  const soften = (_, value) => value === standard.variable ? standard.foreground : value
  const app = readJson('themes/bright.json', soften)
  app.tokens['--muted-foreground'] = '#939AAA'
  app.tokens['--tab-inactive-foreground'] = '#798390'
  assert.deepEqual(readJson('themes/soft.json'), app)
  assert.deepEqual(readJson('themes/soft-terminal.json'), readJson('themes/bright-terminal.json', soften))
})

test('Plastic Soft preserves Bright’s relative contrast for branch labels and inactive tabs', () => {
  const bright = readJson('themes/bright.json').tokens
  const soft = readJson('themes/soft.json').tokens
  for (const [label, surface, primary, primarySurface] of [
    ['--muted-foreground', '--worktree-sidebar', '--foreground', '--worktree-sidebar'],
    ['--tab-inactive-foreground', '--tab-inactive', '--tab-active-foreground', '--tab-active']
  ]) {
    const relativeContrast = tokens =>
      contrastRatio(tokens[label], tokens[surface]) / contrastRatio(tokens[primary], tokens[primarySurface])
    assertContrast(soft[label], soft[surface], 4.5)
    assert.ok(Math.abs(relativeContrast(soft) - relativeContrast(bright)) < 0.01, label)
  }
})
