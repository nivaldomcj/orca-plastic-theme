# Plastic for Orca

**[Will Stone](https://wstone.uk/) created [Plastic for VS Code](https://github.com/will-stone/plastic) and its [color palette](https://plastic.wstone.uk/).** This independent community port brings his design to Orca’s interface, editor and terminal.

The plugin includes one dark theme and a matching terminal palette. Orca reads the JSON directly. There are no packages to install or build steps to run.

![Plastic for Orca showing TypeScript syntax highlighting in the palette example](screenshots/typescript.png)

## Try it locally

Use Orca 1.4.246 or newer with plugins enabled. From the root of this repository, run

```sh
orca plugin dev load .
```

1. Open **Settings → Appearance**. In dark mode, choose **Plastic** under **Dark theme**.
2. To use Plastic only in the editor, keep your current app theme and select **Plastic** under **Dark editor theme**.
3. Under **Settings → Terminal → Terminal themes**, choose **Dark** and select **Plastic**. The ANSI colors match the [original palette](https://plastic.wstone.uk/), including identical normal and bright colors.

To preview all 16 ANSI colors, run the [palette demo](examples/palette.sh) in Orca’s terminal from the repository root.

```sh
./examples/palette.sh
```

Orca reloads the development folder on save. To remove it, switch back to your previous themes and run `orca plugin dev unload .` from this directory.

## How the port works

[orca-plugin.json](orca-plugin.json) registers [Plastic](themes/dark.json) and the [terminal palette](themes/terminal.json) as data. The plugin requests no capabilities.

The [VS Code theme](https://github.com/will-stone/plastic/blob/main/themes/main.json) supplies the TextMate rules and ANSI colors. The editor uses `#21252B`, the sidebars and terminal use `#181A1F`, and the borders use `#0D1117`. The app colors map onto [Orca’s theme tokens](https://github.com/stablyai/orca/blob/main/docs/reference/plugin-theme-tokens.md), including chat, worktrees and diffs.

Orca [filters low-contrast colors](https://github.com/stablyai/orca/blob/main/docs/reference/plugin-themes.md). On the editor background, the original `#5F6672` gray has 2.66:1 contrast. Comments use `#69707C` for 3.09:1. Secondary labels are lighter and primary buttons use dark text. Language tokenization can also differ between Orca and VS Code.

## Verify changes

```sh
orca plugin validate .
orca plugin test .
```

The tests check syntax and text contrast, punctuation color and all 16 ANSI colors.

## Credits

All credit for the original theme design, syntax colors and ANSI palette goes to [Will Stone](https://plastic.wstone.uk/). This repository maintains the Orca port, including the color mappings and contrast adjustments described above.

Plastic is distributed under the [MIT license](LICENSE). Copyright (c) 2017-present, Will Stone.
