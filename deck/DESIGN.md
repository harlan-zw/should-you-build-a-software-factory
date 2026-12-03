# Deck design system

One 1920×1080 canvas. One texture atom. Two owners.

## Thesis

- **The cell is the atom.** The ░ ▒ ▓ █ terrain cell, at four densities. Charts, progress and marks are drawn from cells.
- **Violet texture is the factory's work.** Anything the factory did wears the dither (`.deck-tex`).
- **Amber means one thing: a person decided.** It is always flat, never textured. A chart uses it only for data that is a person's decision, such as PRs merged by hand. It never fills a heading or a decoration.
- **The room is plain ink.** The audience is drawn as outlined cells or single dots, never a third accent colour.
- **Neutral data has no owner.** It uses toned text colour. Do not colour data violet just because it looks nice.
- **Motion steps.** Density rises one cell at a time. Entrances use `deck-rise` and `deck-fade`; bars use `deck-grow`.

## Tokens (`app/assets/main.css`)

| Role | Tokens |
| --- | --- |
| Type | `--deck-fs-caption` 20, `-meta` 24, `-small` 28, `-body` 34, `-lead` 44, `-card` 52, `-heading` 64, `-stat` 72, `-stat-lg` 120, `-hero` 156 |
| Space | `--deck-s-1` to `--deck-s-8`: 8, 12, 16, 24, 32, 40, 56, 80 |
| Radius | `--deck-radius` 20 (panels), `--deck-radius-chip` 6 (chips). Cells are square |
| Colour | `--deck-factory` violet, `--deck-human` amber, `--deck-track`, `--deck-pass`, `--deck-fail` |
| Owner | `data-owner` set to `factory`, `human`, `room` or `neutral` sets `--tone` |
| Texture | `.deck-tex` with `data-d` 1, 2 or 3 (░ ▒ ▓); no `data-d` is █. Dot size `--deck-dot` |

Text classes: `.deck-eyebrow` (mono account line), `.deck-fig` (display numerals), `.deck-label`, `.deck-source`, `.deck-card-title`, `.deck-t-*` (one per scale step).

## Components

| Component | Use it for | Never |
| --- | --- | --- |
| `DeckStat` | Every big number. `size` sm/md/lg/xl, `label` account line, `share` draws a cell strip | Hand-sized `deck-num` figures |
| `DeckCellBar` | Every bar. Whole cells solid, remainder as ░▒▓, empty slots as dots | Rounded progress bars |
| `DeckSteps`, `DeckOwnerMark` | Steps and flows. The mark says who acts; `n` gives a numbered cell for callouts | Numbered circles |
| `DeckChip` | Labels and tags with an owner | Rounded pills |
| `DeckQr` | Every QR code, with a four-module quiet zone | A QR without white around it |
| `DeckFrame` | A live same-origin page, such as the archify factory diagram. It hands the deck's navigation keys back | A cross-origin page, which cannot hand keys back |
| `ChoreAnswer` | The "Did I stop …?" slides: my old prompts before and after, beside the factory's numbers, on one click | Prompt rates from any tool but Codex, which is the only fair before and after |
| `DeckGate` | The talk mark (footer, favicon) | Decoration |
| `.deck-corner` | A chip pinned top right beside the heading | Per-slide `top: -8px` copies |
| `.deck-quote` | Quotes from comments, docs and Skills | Per-slide quote styles |

## Signature moments

Each appears once, on the slide that earns it.

- **Skyline** (title slide): the title terrain as full-width stacks of cells, thinning to ░ at each tip like smoke, with one amber cell on the front summit.
- **Rail** (pipeline slide): one work item steps along a cell rail, laps Review and Repair, stops at the amber gate.
- **Cell histogram** (merges over time): columns of cells, remainder density on top, one amber line where a person decided.
- **Room as pixels** (room console, reveal): one dot per phone.

## Avoid

- Icons in tinted rounded tiles. Use an owner mark or nothing.
- Hard-coded px font sizes. Use the type scale.
- Amber on anything a person did not decide.
- Violet on data the factory did not produce.
- Gradients, glows and drop shadows used as decoration.
