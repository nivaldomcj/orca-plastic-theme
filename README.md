# Plastic for Orca

**[Will Stone](https://wstone.uk/) created [Plastic for VS Code](https://github.com/will-stone/plastic) and its [color palette](https://plastic.wstone.uk/).** [Hadi Alqattan](https://github.com/hadialqattan) based [Plastic Legacy](https://github.com/hadialqattan/plastic-legacy) on Plastic v2.

This independent community port includes four dark themes and matching terminal palettes. Orca reads the JSON directly. There are no packages to install or build steps to run.

![Plastic for Orca showing TypeScript syntax highlighting in the palette example](screenshots/typescript.png)

| Theme | Default text | Editor variables | Function names | Built-in types | Terminal palette |
| --- | --- | --- | --- | --- | --- |
| [Plastic](themes/dark.json) | `#A9B2C3` | `#C6CCD7` | Purple | Gold | [Same colors for normal and bright](themes/terminal.json) |
| [Plastic Bright](themes/bright.json) | `#C6CCD7` | `#C6CCD7` | Purple | Gold | [Same colors for normal and bright](themes/bright-terminal.json) |
| [Plastic Soft](themes/soft.json) | `#A9B2C3` | `#A9B2C3` | Purple | Gold | [Same colors for normal and bright](themes/soft-terminal.json) |
| [Plastic Legacy](themes/legacy.json) | `#A9B2C3` | `#D4D7D9` | Orange | Cyan | [Eight distinct bright colors](themes/legacy-terminal.json) |

**Plastic Bright** and **Plastic Soft** match the color of workspace names, active tabs, editor variables, punctuation and terminal text. Bright uses Will Stone’s variable color (`#C6CCD7`). Soft uses Plastic’s original foreground (`#A9B2C3`), including for selected terminal text. Both keep Plastic’s syntax accents and ANSI colors.

Soft preserves Bright’s relative contrast between workspace names and branch labels, and between active and inactive tabs. Secondary labels use `#939AAA` in Soft and `#A9B2C3` in Bright. Inactive tabs use `#798390` in Soft and `#8F98A8` in Bright. Both keep italic comments and ignored filenames at `#69707C`.

## Try it locally

Use Orca 1.4.246 or newer with plugins enabled. From the root of this repository, run

```sh
orca plugin dev load .
```

1. In **Settings → Appearance → Dark theme**, select **Plastic**, **Plastic Bright**, **Plastic Soft** or **Plastic Legacy**.
2. To change only the editor, select the variant under **Dark editor theme** instead. Open [palette.ts](examples/palette.ts) to compare the colors of `nearestColor` and `string`.
3. In **Settings → Terminal → Terminal themes → Dark**, select the matching palette.

Run the [palette demo](examples/palette.sh) in Orca’s terminal from the repository root. With `bright` or `soft`, the last two lines compare Plastic’s ANSI white to the active terminal foreground. They match in Soft and differ in Bright. Switch the terminal palette separately from the app theme to see the change.

```sh
./examples/palette.sh         # Plastic
./examples/palette.sh bright  # Plastic Bright
./examples/palette.sh soft    # Plastic Soft
./examples/palette.sh legacy  # Plastic Legacy
```

Legacy preserves the original ANSI black (`#21252B`), so the standard black swatch can be hard to see against the terminal background (`#181A1F`).

Orca reloads the development folder on save. To remove it, switch back to your previous themes and run `orca plugin dev unload .` from this directory.

## How the port works

[orca-plugin.json](orca-plugin.json) registers both themes and terminal palettes as data. The plugin requests no capabilities.

The [Plastic](https://github.com/will-stone/plastic/blob/main/themes/main.json) and [Plastic Legacy](https://github.com/hadialqattan/plastic-legacy/blob/main/themes/main.json) VS Code themes supply their respective TextMate rules and ANSI colors. All four Orca themes use `#21252B` for the editor and `#181A1F` for the file explorer and terminal. Plastic and Plastic Legacy use `#181A1F` for the workspace sidebar too. Bright and Soft use the tab bar color `#0D1117` for the workspace sidebar to distinguish it from an adjacent terminal. The app colors map onto [Orca’s theme tokens](https://github.com/stablyai/orca/blob/main/docs/reference/plugin-theme-tokens.md), including chat, worktrees and diffs.

Orca [filters low-contrast colors](https://github.com/stablyai/orca/blob/main/docs/reference/plugin-themes.md). On the editor background, the original `#5F6672` gray has 2.66:1 contrast. All four variants use `#69707C` for comments (3.09:1). Language tokenization can also differ between Orca and VS Code.

## Verify changes

```sh
orca plugin validate .
orca plugin test .
```

The tests check all four variants’ registration, contrast, syntax, punctuation and all 16 ANSI colors.

## Credits

All credit for the original design and palette goes to Will Stone. Hadi Alqattan created the Legacy variant. This repository maintains the Orca mappings and contrast adjustments.

- [Plastic · MIT license](LICENSE) © 2017–present Will Stone
- [Plastic Legacy · MIT license](LICENSE-LEGACY) © 2017–2021 Will Stone and © 2021–present Hadi Alqattan
