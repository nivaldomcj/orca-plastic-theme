# Plastic for Orca

A community port of [Will Stone’s Plastic](https://plastic.wstone.uk/) for Orca. The plugin includes two dark app and editor themes and a matching terminal palette. Orca reads the JSON directly. There are no packages to install or build steps to run.

## Try it locally

Use Orca 1.4.246 or newer with plugins enabled. From the root of this repository, run

```sh
orca plugin dev load .
```

1. Open **Settings → Appearance**. In dark mode, choose **Plastic** under **Dark theme**.
2. To compare variants, open [the theme tests](tests/theme.test.mjs) in the editor. Switch **Dark editor theme** between **Plastic** and **Plastic - deprioritised punctuation**. The second variant dims brackets, commas and other punctuation while keeping the same UI. You can also use this picker alone to keep your current app theme.
3. Under **Settings → Terminal → Terminal themes**, choose **Dark** and select **Plastic**. The ANSI colors match the [original palette](https://plastic.wstone.uk/), including identical normal and bright colors.

To check all 16 terminal colors, run this in a POSIX shell in Orca.

```sh
for color in 30 31 32 33 34 35 36 37 90 91 92 93 94 95 96 97
do
  printf '\033[%sm %s Sample \033[0m\n' "$color" "$color"
done
```

Orca reloads the development folder on save. To remove it, switch back to your previous themes and run `orca plugin dev unload .` from this directory.

## How the port works

[orca-plugin.json](orca-plugin.json) registers [Plastic](themes/dark.json), [Plastic - deprioritised punctuation](themes/deprioritised-punctuation.json) and the [terminal palette](themes/terminal.json) as data. The plugin requests no capabilities.

The [VS Code themes](https://github.com/will-stone/plastic/tree/main/themes) supply the TextMate rules and ANSI colors. The editor uses `#21252B`, the sidebars and terminal use `#181A1F`, and the borders use `#0D1117`. The app colors map onto [Orca’s theme tokens](https://github.com/stablyai/orca/blob/main/docs/reference/plugin-theme-tokens.md), including chat, worktrees and diffs.

Orca [filters low-contrast colors](https://github.com/stablyai/orca/blob/main/docs/reference/plugin-themes.md). On the editor background, the original `#5F6672` gray has 2.66:1 contrast. Comments and muted punctuation use `#69707C` for 3.09:1. Secondary labels are lighter and primary buttons use dark text. Language tokenization can also differ between Orca and VS Code.

## Verify changes

```sh
orca plugin validate .
orca plugin test .
```

The tests check syntax and text contrast, the difference between variants, and all 16 ANSI colors.

## Credits

Based on [Plastic for VS Code](https://github.com/will-stone/plastic) by Will Stone. Distributed under the [MIT license](LICENSE).
