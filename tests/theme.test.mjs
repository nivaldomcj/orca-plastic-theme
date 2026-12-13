import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

function readJson(path) {
  return JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'))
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

function assertContrast(text, surface, minimum) {
  const a = luminance(text)
  const b = luminance(surface)
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
  assert.ok(ratio >= minimum, `${text} on ${surface} has only ${ratio.toFixed(2)}:1 contrast`)
}

const variants = [
  {
    id: 'plastic', title: 'Plastic', normal: plastic, bright: plastic,
    tabBar: '#0D1117', variable: '#C6CCD7', functionName: '#B57EDC', builtInType: '#E5C07B'
  },
  {
    id: 'plastic-legacy', title: 'Plastic Legacy', normal: legacy, bright: legacyBright,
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
    assertContrast(tokens['--text-link'], tokens['--editor-surface'], 4.5)
  })

  test(`${title} preserves its interface and syntax colors`, () => {
    const { tokens, tokenColors } = readJson(app.path)
    const color = scope => tokenColors.find(rule => rule.scope.includes(scope))?.settings.foreground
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
