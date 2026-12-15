# Plastic for Orca

**[Will Stone](https://wstone.uk/) created [Plastic for VS Code](https://github.com/will-stone/plastic) and its [color palette](https://plastic.wstone.uk/).** [Hadi Alqattan](https://github.com/hadialqattan) based [Plastic Legacy](https://github.com/hadialqattan/plastic-legacy) on Plastic v2.

This independent community port includes three dark themes and matching terminal palettes. Orca reads the JSON directly. There are no packages to install or build steps to run.

![Plastic for Orca showing TypeScript syntax highlighting in the palette example](screenshots/typescript.png)

| Theme | Default text | Function names | Built-in types | Terminal palette |
| --- | --- | --- | --- | --- |
| [Plastic](themes/dark.json) | `#A9B2C3` | Purple | Gold | [Same colors for normal and bright](themes/terminal.json) |
| [Plastic Bright](themes/bright.json) | `#C6CCD7` | Purple | Gold | [Same colors for normal and bright](themes/bright-terminal.json) |
| [Plastic Legacy](themes/legacy.json) | `#A9B2C3` | Orange | Cyan | [Eight distinct bright colors](themes/legacy-terminal.json) |

Plastic Bright uses Will Stone’s variable color (`#C6CCD7`) for ordinary text, workspace names, punctuation, host badges, chat details and the terminal foreground. Branch names and other secondary labels use Plastic’s original foreground (`#A9B2C3`). On the workspace sidebar, workspace names have 11.73:1 contrast and branch names have 8.87:1.

Inactive tabs stay muted (`#8F98A8`), as do italic comments and ignored filenames (`#69707C`). Plastic and Plastic Bright share the same syntax accents and ANSI colors.

## Try it locally

Use Orca 1.4.246 or newer with plugins enabled. From the root of this repository, run

```sh
orca plugin dev load .
```

1. In **Settings → Appearance → Dark theme**, select **Plastic**, **Plastic Bright** or **Plastic Legacy**.
2. To change only the editor, select the variant under **Dark editor theme** instead. Open [palette.ts](examples/palette.ts) to compare the colors of `nearestColor` and `string`.
3. In **Settings → Terminal → Terminal themes → Dark**, select the matching palette.

Run the [palette demo](examples/palette.sh) in Orca’s terminal from the repository root. With `bright`, the last two lines compare Plastic’s ANSI white to the active terminal foreground. They match with Plastic and differ with Plastic Bright. Switch the terminal palette separately from the app theme to see the change.

```sh
./examples/palette.sh         # Plastic
./examples/palette.sh bright  # Plastic Bright
./examples/palette.sh legacy  # Plastic Legacy
```

Legacy preserves the original ANSI black (`#21252B`), so the standard black swatch can be hard to see against the terminal background (`#181A1F`).

Orca reloads the development folder on save. To remove it, switch back to your previous themes and run `orca plugin dev unload .` from this directory.

## How the port works

[orca-plugin.json](orca-plugin.json) registers both themes and terminal palettes as data. The plugin requests no capabilities.

The [Plastic](https://github.com/will-stone/plastic/blob/main/themes/main.json) and [Plastic Legacy](https://github.com/hadialqattan/plastic-legacy/blob/main/themes/main.json) VS Code themes supply their respective TextMate rules and ANSI colors. All three Orca themes use `#21252B` for the editor and `#181A1F` for the file explorer and terminal. Plastic and Plastic Legacy use `#181A1F` for the workspace sidebar too. Only Plastic Bright uses the tab bar color `#0D1117` for the workspace sidebar to distinguish it from an adjacent terminal. The app colors map onto [Orca’s theme tokens](https://github.com/stablyai/orca/blob/main/docs/reference/plugin-theme-tokens.md), including chat, worktrees and diffs.

Orca [filters low-contrast colors](https://github.com/stablyai/orca/blob/main/docs/reference/plugin-themes.md). On the editor background, the original `#5F6672` gray has 2.66:1 contrast. All three variants use `#69707C` for comments (3.09:1). Language tokenization can also differ between Orca and VS Code.

## Verify changes

```sh
orca plugin validate .
orca plugin test .
```

The tests check all three variants’ registration, contrast, syntax, punctuation and all 16 ANSI colors.

## Credits

All credit for the original design and palette goes to Will Stone. Hadi Alqattan created the Legacy variant. This repository maintains the Orca mappings and contrast adjustments.

- [Plastic · MIT license](LICENSE) © 2017–present Will Stone
- [Plastic Legacy · MIT license](LICENSE-LEGACY) © 2017–2021 Will Stone and © 2021–present Hadi Alqattan
