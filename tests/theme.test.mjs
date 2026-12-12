import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

function readJson(path) {
  return JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'))
}

const { themes, terminalThemes } = readJson('orca-plugin.json').contributes
const [plastic, muted] = themes.map(({ path }) => readJson(path))
const { terminal } = readJson(terminalThemes[0].path)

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

test('Orca can retain every syntax color and the main text pairs', () => {
  for (const { tokens, tokenColors } of [plastic, muted]) {
    for (const { settings } of tokenColors) {
      if (settings.foreground) assertContrast(settings.foreground, tokens['--editor-surface'], 3)
    }
    for (const name of ['primary', 'secondary', 'muted', 'accent', 'sidebar', 'tab-active', 'tab-inactive']) {
      assertContrast(tokens[`--${name}-foreground`], tokens[`--${name}`], 4.5)
    }
    assertContrast(tokens['--foreground'], tokens['--background'], 4.5)
    assertContrast(tokens['--text-link'], tokens['--editor-surface'], 4.5)
  }
})

test('the alternate theme changes only the punctuation color', () => {
  const expected = structuredClone(plastic)
  const punctuation = expected.tokenColors.find(rule => rule.scope.includes('punctuation'))
  assert.equal(punctuation.settings.foreground, '#A9B2C3')
  punctuation.settings.foreground = '#69707C'
  assert.deepEqual(muted, expected)
})

test('normal and bright ANSI slots both use the original Plastic palette', () => {
  const palette = {
    black: '#5F6672', red: '#E06C75', green: '#98C379', yellow: '#E5C07B',
    blue: '#61AFEF', magenta: '#B57EDC', cyan: '#56B6C2', white: '#A9B2C3'
  }
  for (const [name, color] of Object.entries(palette)) {
    assert.equal(terminal[name], color)
    assert.equal(terminal['bright' + name[0].toUpperCase() + name.slice(1)], color)
  }
})
