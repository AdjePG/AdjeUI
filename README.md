# AdjeUI (adje-shared-ui) — shared design system

Installable package (via a git dependency, no need to publish it to npm) with
the components and styles shared by the Adje apps: **MisFinanzas**,
**Adje Store**, **Solaula** and whatever comes next. Web only (React/Next);
the old Flutter version was retired. Current version: **1.0.0**.

## Repository layout

```
AdjeUI/
├─ package.json          the package (stays at the root: npm git dependencies read it here)
├─ AdjeUI.LibraryCore/   the library: src/, theme.css, rich-text.ts, legacy entry points, tests/
└─ AdjeUI.Demo/          the live demo (port 4400)
```

`package.json` maps every public import (`adje-shared-ui`, `/rich-text`, `/theme.css`
and the legacy `/ui`, `/toast`, `/PageHeader`) into `AdjeUI.LibraryCore/`, and its
`files` installs only that folder. Paths below are relative to `AdjeUI.LibraryCore/`.

## Organization

One component per file, grouped by category in `src/`:

| Folder | Components |
|---|---|
| `src/primitives` | Card, Floating + `floatingCls`, IconChip, Pill, Overline + `overlineCls`, Avatar/AvatarStack + `initials`, Empty, Skeleton + TextSkeleton, Spinner, CodeBlock, `tokenize`/`splitLines` (the code highlighter, also for your own code rendering) |
| `src/controls` | Button, IconButton (both also render links with `href`), Segmented, Tabs, Switch, ChoiceOption/ChoiceMark, Toolbar, ScrollArrows, `useScrollEdges` |
| `src/forms` | Field (+ `useFieldInvalid`, `useFieldControlId`, `useFieldLabelId` for your own controls), Input, PasswordInput, Textarea, Select, ChipEditor, `useFormErrors` + `rules` (validation); RichTextEditor/RichText (separate entrypoint `adje-shared-ui/rich-text`) |
| `src/overlays` | Modal, Drawer, ConfirmDialog, HelpTip, ToastProvider/useToast, Popover, Menu, MenuHeader, `useShortcuts` (+ `formatShortcut`, `useIsMac`) |
| `src/data` | Stat, ProgressBar, StepBar, Pagination, Table, Calendar (+ `CalendarTipRow`, `calendarKey`) |
| `src/layout` | PageHeader, SectionTitle, Collapsible, Carousel, SideNav + SideNavBrand/SideNavAction/SideNavUser/SideNavSkeleton, `sideNavState` + `useSideNavCompact`/`useIsMobile`, OverlayScrollbar, `useTheme`; ListRowSkeleton/ListSkeleton, BannerCardSkeleton, PageSkeleton (the layouts apps repeat) |

Every component that shows data has its own skeleton beside it, in the same file: `CardSkeleton`, `IconChipSkeleton`,
`PillSkeleton`, `AvatarSkeleton`/`AvatarStackSkeleton`, `CodeBlockSkeleton`, `ControlSkeleton` (Button, Input, Select,
DateInput, TimeInput, Segmented), `TabsSkeleton`, `SwitchSkeleton`, `ChoiceOptionSkeleton`, `FieldSkeleton`,
`StatSkeleton`, `ProgressBarSkeleton`, `PaginationSkeleton`, `TableSkeleton`, `PageHeaderSkeleton`,
`SectionTitleSkeleton` (see the house rule "Loading").
| `src/tokens` | `palette(name, shade)`, `paletteHex`, `PALETTE`, `PALETTE_NAMES`, `PALETTE_SHADES` (fixed palette of 15 colors × 10 shades); `Tone` + `TONE_COLOR` (the colour of each meaning) |
| `src/internal` | Private helpers shared by the components, not exported: `useEscape`/`useDismiss` (layer stack), `useMediaQuery`, `useIsoLayoutEffect`, `useLatest`, `ToggleIconButton` |

Charts (recharts) still live in MisFinanzas (`src/components/charts.tsx`):
they depend on recharts and on its euro formatters, and only that app uses them.
If Adje Store ever needs charts, they will move here as an optional module.

`src/index.ts` exports everything **except rich text**: `RichTextEditor`
(WYSIWYG with Tiptap: bold, italic, underline, heading, lists, quote, link),
`RichText` (sanitized viewer with DOMPurify), `sanitizeRichText`, `maxLengthExtension`,
`richTextToPlain` and `isRichTextEmpty` are imported from `adje-shared-ui/rich-text`.
They are kept apart because they drag in Tiptap and DOMPurify: only the app that
uses them installs them (`npm i @tiptap/react @tiptap/starter-kit @tiptap/extension-placeholder
@tiptap/pm dompurify`). The editor stores HTML. The historical entry points
(`adje-shared-ui/ui`, `/toast`, `/PageHeader`) keep working as
re-exports but are **deprecated**; import from plain `adje-shared-ui`.

## House rules

- **Concrete sizes.** All inline controls (Button, Input —including the native
  date input—, Select, Segmented) measure `--control-h` (38px; `sm` 32px,
  `lg` 46px, defined in `theme.css`). Button, Input and Select share the
  `size` prop (sm/md/lg) with Segmented: an input and the button next to it
  ALWAYS wear the same size. Never a button taller or shorter than its input.
- **A single size scale.** `Switch`, `ChoiceOption` and `ChoiceMark` share
  `size` (sm/md/lg), just like Button/Input/Select/Segmented:
  `sm` for dense rows and tables, `md` by default, `lg` when the control
  rules the screen.
- **To choose, ONE component: `ChoiceOption`.** The whole row is clickable, not
  the little circle: the native input with `accent-color` neither lets itself be
  sized nor respects the theme.
  - The SHAPE of the mark tells how many you can choose: **round** for one,
    **square** for several. The radio has no center dot — on, it is a filled
    circle with a tick, same as the checkbox: a dot and a tick meant the same
    thing with two different drawings.
  - Chosen = **gradient border + tick**, and the tick appears ONCE: inside the
    mark, or on the right if you go without a mark (`mark={false}`, a card).
  - `tone="positive" | "negative"` + `align="center"` covers the two-option
    toggle with semantic color.
  - `ChoiceMark` is the standalone mark, for your own lists and tables.
- **The Switch is for on/off**, not for choosing. It matches the
  `ChoiceOption` mark in all three sizes, so the two read as relatives in a row.
- **If it does not fit, arrows — never a bar.** `Tabs` and `Segmented` show two
  arrows at the ends when their content overflows the container
  (`ScrollArrows`, reusable in any horizontal row). Scrollbars look
  different on every system and on Mac do not even appear until you touch them.
- **The Popover renders in `<body>`.** It uses a portal and a fixed position
  computed from the trigger, so no container with overflow clips it (scrolling
  tables, cards, sticky panels). If it does not fit below, it opens upward; a
  panel taller than the window scrolls. The Select list and the Toolbar's "···"
  menu are Popovers too.
- **Layers.** Escape and outside clicks go through one layer stack: Escape
  closes only the topmost layer (a Select inside a Modal, a ConfirmDialog over a
  Drawer), and a click inside a layer opened on top of another does not close
  the lower one.
- **Scrollbars: `custom-scrollbar`, and `scroll-no-gutter` beside it when the
  reserved strip is dead space.** The base class keeps `scrollbar-gutter:
  stable` so a page does not jump sideways the moment its content grows past
  the window. A panel that opens already at its final size has nothing to keep
  stable: add `scroll-no-gutter` there (the Select dropdown does) or it draws
  14px of nothing down its right edge.
- **On a phone the Popover is a bottom sheet.** Below `sm` it stops being
  anchored: full width, stuck to the bottom edge, over a scrim. Anchoring needs
  a pointer that can aim and room around the trigger, and a thumb has neither.
  `sheet={false}` keeps it anchored for the panels that must stay glued to
  their trigger (the Select list). The sheet has no grab bar: it cannot be
  dragged. It scrolls with the app's own scrollbar and no reserved gutter.
- **The small uppercase caption is a component.** `Overline` (and `overlineCls`
  for the places that are an input or a button and cannot be wrapped). Never
  write `uppercase tracking-*` by hand, inside AdjeUI either. The recipe is
  12px / 600 / 0.06em: at 11px the system font hints unevenly, and
  `tracking-widest` pulls a word apart into separate letters. `Menu`'s title,
  HelpTip's heading and CodeBlock's language chip use it.
- **The chosen item is marked with a gradient border.** `ChoiceOption`
  uses the `.gradient-border` class from `theme.css` (two background layers, because
  `border-image` does not get along with `border-radius`). The flat accent was
  indistinguishable from the normal border in dark theme.
- **Gradient fills use `.bg-app-gradient`**, never an inline
  `style={{ background: "var(--app-gradient)" }}`.
- **Block code is an ELEMENT, not text formatting.** `CodeBlock`
  (with language, reader toggles for colours and line numbers, and copy
  button) is its own piece; inside rich text only INLINE code remains. Its
  highlighter (`tokenize`/`splitLines`) is dependency-free and returns tokens
  that React renders: no injected HTML.
- **Rich text: three barriers.** `RichTextEditor` does not let dangerous HTML in
  (`transformPastedHTML` sanitizes pasted content BEFORE interpreting it), does not
  let links with odd protocols be created (`isAllowedUri` + `protocols`) and
  emits already sanitized output (once typing pauses, and at once on blur), so
  what gets stored is born clean. `RichText` sanitizes again when rendering.
  And `sanitizeRichText` works WITHOUT a DOM (server), where DOMPurify does not
  exist: instead of returning the HTML as is, it keeps the allowed tags aside
  and escapes everything else. Links open in a new tab on both sides.
- **Menus with separators and shortcuts.** `Menu` items accept
  `{ separator: true }` to group (the usual one before a "Delete") and
  `shortcut: "mod+d"`, which is drawn as a key UNDER the label, not to its
  right: as a second column it competed with the label for the same width and
  the label was the one that lost ("Duplicate les…" beside a pristine
  "Ctrl+Shift+D"). The menu only DRAWS it: what makes it work is
  `useShortcuts(items)`, called where the actions live — so the shortcut works
  with the menu closed, which is the whole point. An item with `keepOpen`
  leaves the menu open after it runs: for toggles (a theme switch) whose new
  state is shown right on the item.
- **Collapsible is a folding panel.** Icon, the title as an `Overline`, an
  optional `summary` line under it, and a chevron that turns over; the content
  folds with an animation. Open, nothing inside is clipped (a Select's list
  opens freely); closed, it cannot be tabbed into.
- **Carousel is a row that stays one row.** Anything goes inside. While there
  is room the items share the width; once they reach `itemWidth` (220 px by
  default) they stop shrinking and the row scrolls sideways — they never wrap
  and never grow back. No scrollbar: it moves with the finger or trackpad,
  by dragging it with the mouse (it stays where you let go, and a drag is not
  a click on what is inside), or with a button in the app's colour on the
  edge that has more, which moves one item along. `bleed` (the page's side
  padding) lets the row run out to the page's edge while it scrolls, so the
  items are cut by the screen and not inside the margin. `fade` also fades
  out the side with more to see (off by default).
- **Tables that scroll sideways.** `Table` draws a hairline on each side that
  has more to show and removes it once you reach that end, so cut-off cells
  read as "there is more", not as a bug. `stickyFirst` pins the first column
  (and moves the left line to its edge, measured again when the rows change); `stickyBg` if the table is not on
  `--card`. The measuring is `useScrollEdges`, shared with `ScrollArrows`.
- **Options with icons.** Every `Select` option is one template, `[icon]
  label [check]`: give any option an `icon` and every row keeps the icon slot,
  so the labels line up, and the closed Select shows the chosen icon too.
  Pick among things that have a drawing (chart kinds…) with it rather than a
  hand-made Popover list.
- **Action zone.** Modal and Drawer have a `footer` prop: the save/cancel
  buttons go there (its own bar, always visible in the Drawer), never loose in
  the content.
- **Validation.** `useFormErrors` + `rules` to validate on the client, and
  `<Field error={errors.x} required>`: it paints the message in red and the
  control border automatically (via context), so it is always clear which field
  fails.
- **Field labels point at their control.** `Field` renders a `<label for>`
  tied to the AdjeUI control inside (Input, Textarea, ChipEditor's input) and
  `aria-labelledby` for the ones that are not labelable (Select, Segmented). It
  never wraps the control in a `<label>`, which would activate the first button
  inside (a chip's remove button). `as="label"` wraps it on purpose, only for a
  single native input; `as="div"` is now the default.
- **Async confirmations.** `ConfirmDialog`'s `onConfirm` may return a promise:
  the button shows a spinner, the dialog closes when it resolves and stays open
  if it throws.
- **Colors only by token.** No hex in components: always `var(--...)`.
  Base tokens live in `theme.css`; brand identity tokens
  (`--accent-pink`, `--accent-blue`, `--app-gradient`, `--blue-shadow`,
  `--scrollbar-thumb`, `--scrollbar-thumb-hover`) are defined by each app in its
  `globals.css`.
- **Fixed palette for "data" colors.** Tags, categories, pills and
  charts use the palette of 15 colors × 10 shades (`--c-<color>-<shade>`,
  50→900): slate, red, orange, amber, yellow, lime, green, teal, cyan, blue,
  indigo, violet, purple, pink, rose. In code: `palette("green", 600)` returns
  `var(--c-green-600)`; `PALETTE.green[600]` gives the hex for targets without CSS
  (canvas, exported SVG). Shades do not change with the theme: 500–600 in light,
  300–400 in dark. All of them are visible in the Tokens section of the demo.
- **Three-zone navigation.** `SideNav` has `top` (usually `SideNavBrand`:
  icon + app name; or anything else: site switcher, notices), the menu (`items`) and `bottom` (anything;
  usually `SideNavUser`: avatar + name that opens a `Menu` with theme,
  settings, sign out) and `SideNavAction` (icon + label + badge, with an action or a
  popover: notifications, notices…). On desktop it is the 232px rail of the
  `.app-shell` layout, collapsible to icons only (73px) with the "Collapse" button (remembered
  in localStorage; `topCompact`/`bottomCompact` for the zones,
  `useSideNavCompact()` for your own content);
  below 768px it stays hidden on the left and opens with the hamburger
  that `PageHeader` draws only when a SideNav is mounted (no provider:
  `sideNavState`). It closes on navigation, with Escape or by tapping the backdrop.
  The active item is the most specific `href` that `activePath` is inside, on
  segment boundaries (`/course` is not active on `/courses`; `/` only on `/`).
- **Theme.** `useTheme(key)` is one store for the page: every call sees the same
  theme. Storage failures (private mode) are ignored.
- **Loading: a `<Name>Skeleton` beside each component.** Every component that shows data has a skeleton
  measured like it (the same box, the same line heights, the same gaps), so nothing moves when the data
  arrives: `{data ? <Stat … /> : <StatSkeleton />}`. It is a component of its own, not a `loading` prop,
  because a skeleton has no data to give: a `loading` prop would make `label`, `value`, `options` optional
  for every caller, and `loading` already means other things here (Button: an action runs; Calendar: dim
  the month). Its props are only the ones that change the shape (`size`, `shape`,
  `lines`, `rows`, `hint`, `subtitle`…); `className` gives the width where the content would.
  - All are built on `Skeleton` (a block that fades softly in and out, `className` = the shape) and `TextSkeleton` (lines as
    tall as the text they stand for: it takes the font size and line height of its class or its parent and
    draws the bar where the letters sit). Every one is `aria-hidden`; `PageSkeleton` says "Loading" to
    screen readers once for the page.
  - What is known before the data stays real: `TableSkeleton head` takes the column names,
    `SectionTitleSkeleton right` and `PageHeaderSkeleton actions` the real buttons, and a page whose icon is
    known keeps its real `PageHeader` with `title={<TextSkeleton className="w-48" />}`.
  - Where the real thing is the frame, it stays: a `Carousel` holds its items' skeletons, a `Calendar` keeps
    its own grid with `loading` (its days are not data). A `Drawer` (or a `Modal`) opens at once and shows the
    skeletons of what it holds until its data is there. Overlays,
    Toolbar, SectionNav, Collapsible, Overline, Empty and Spinner show no data of their own.
  - `SideNavSkeleton` is the rail while the app does not yet know who is in (the session's first load): with
    `PageSkeleton` beside it in the `.app-shell`, a signed-in screen is never blank. It counts as the SideNav (the
    PageHeader draws its ☰) and keeps the folded width the person chose.
  - For the layouts every app repeats: `ListRowSkeleton` (32px picture, title, a line of detail, an
    action: 62px) and `ListSkeleton` (those rows in a card), `BannerCardSkeleton` (a card of a grid: banner,
    face over its edge, title, subtitle, buttons) and `PageSkeleton` (header and page column).
  - `Skeleton` for the first load of a layout; `Spinner` for an action or the next batch of a list.
- **No domain logic.** Only reusable UI here.

## Demo / showcase

```bash
npm install
npm run demo   # http://localhost:4400
```

`AdjeUI.Demo/` is a page with every component live, by category: use it to see what
exists before creating something new, and add any new component there. A block with a skeleton has a
"Loading" switch beside its name that swaps the component for its skeleton in the same place; the
"Skeletons" switch in the header turns them all.

```bash
npm test             # AdjeUI.LibraryCore/tests, Node's own runner
npx tsc --noEmit     # checks the library and the demo
```

## How each app consumes it

It is a real npm package (not published to the registry; installed straight from
GitHub), not a sibling folder with path aliases. In the consuming app's
`package.json`:

```json
"dependencies": {
  "adje-shared-ui": "github:AdjePG/AdjeUI"
}
```

And in its configuration:

- `next.config.mjs`: `transpilePackages: ["adje-shared-ui"]` (the package is
  distributed as uncompiled TSX).
- `tailwind.config.ts` → `content`: add
  `"./node_modules/adje-shared-ui/**/*.{ts,tsx}"` so Tailwind does not purge
  the package's classes.
- `tailwind.config.ts` → `presets: [adjeUi]`, with
  `import adjeUi from "adje-shared-ui/tailwind-preset";`: the theme's colours as
  Tailwind tokens (`text-muted`, `bg-card`, `border-border`, `bg-hover`, `text-accent`…),
  so no app writes its own colour map.
- `app/layout.tsx` (or global): `import "adje-shared-ui/theme.css";`

**Publishing changes:** commit + push to `main` on GitHub and, in each app,
`npm update adje-shared-ui` (or delete `node_modules/adje-shared-ui` and
`npm install`). ALWAYS test in every app that consumes it: any change here
affects all of them.

## Changelog

### 1.0.0

- **The numbering restarts at 1.0.0.** Same code and API as 4.18.0: nothing renamed,
  nothing removed, the apps keep working as they are (they install from `main`).
- **New repository layout:** the library moved to `AdjeUI.LibraryCore/` (`src/`,
  `theme.css`, `rich-text.ts`, `ui.tsx`, `toast.tsx`, `PageHeader.tsx`, `tests/`) and
  the demo to `AdjeUI.Demo/`. `package.json` stays at the root and its `exports`
  (plus new `main`/`types`/`files`) point into `AdjeUI.LibraryCore/`, so every import
  path resolves as before. `npm run demo` and `npm test` are unchanged.
- Apps whose Tailwind `content` glob is `./node_modules/adje-shared-ui/**/*.{ts,tsx}`
  need no change; a glob that names `adje-shared-ui/src/` must become
  `adje-shared-ui/AdjeUI.LibraryCore/src/`.

Since then, without a new number:

- **`SectionNav` shows the open section as soon as it is a row:** a page opened on the last one of a phone's row had
  it cut off until another was picked, and it stays clear of the arrows.
- **React 19 as well as 18:** both are accepted (`peerDependencies`), with the same code.
- **A menu in a `Popover` works with the keyboard:** from the trigger, Tab or the arrows go into its items and move
  through them; past either end, with Escape or after picking, the focus is back on the trigger. Before, Tab went on
  through the page behind.
- **A `Drawer` opens at once:** what inside is still on its way shows as its skeleton in the place it will
  take. It no longer waits, hidden, for its content: its `loading` prop and `useDrawerPending` are gone (only
  Solaula used them, and it no longer does).
- **`ListRowSkeleton` / `ListSkeleton` are only text by default:** the title and its detail line; the picture
  (`lead`) and the action at the end show only when asked for.
- **New `MenuHeader`:** whose menu it is, a name and a detail over its `Menu`s. `SideNavUser` draws it when the rail is
  folded; an account menu anywhere else uses the same one.
- **Every row of the SideNav is 48px high**, the user's too: folded, its hover is a square. Its menu is 280px wide,
  folded or not, so the names in it are not cut at the rail's width.
- **`IconButton` `round`:** for an avatar that fills the button; on hover it gets a ring instead of a square behind it.
- **New `StepBar`:** how far along something made in steps is, a piece for each part with its icon and name. When they
  do not all fit it shows fewer, never under three, with the current one in the middle.
- **New `CalendarSkeleton`:** a Calendar before its month can show (the arrows' place, the month's name, the
  weekdays and the days as blocks), in its own grid. `loading` stays for a month whose days are on their way.
- **New `SideNavSkeleton`:** the rail on its way (brand, `items` rows, the Collapse row unless `collapsible` is false, `bottom` rows ending in a person), for the
  shell while the session loads. The demo's Skeletons switch shows it.
- **Number inputs without up/down arrows** (`theme.css`): every `<Input type="number">` is typed, not
  stepped; no app hides the spinners on its own.
- **Skeletons for every component that shows data** (new): `TextSkeleton` (lines as tall as the text they
  stand for) beside `Skeleton`, and a `<Name>Skeleton` in each component's file, measured like it:
  `CardSkeleton`, `IconChipSkeleton`, `PillSkeleton`, `AvatarSkeleton`, `AvatarStackSkeleton`,
  `CodeBlockSkeleton`, `ControlSkeleton` (Button, Input, Select, DateInput, TimeInput, Segmented),
  `TabsSkeleton`, `SwitchSkeleton`, `ChoiceOptionSkeleton`, `FieldSkeleton`, `StatSkeleton`,
  `ProgressBarSkeleton`, `PaginationSkeleton`, `TableSkeleton`, `PageHeaderSkeleton`, `SectionTitleSkeleton`;
  and for the layouts apps repeat, `ListRowSkeleton`, `ListSkeleton`, `BannerCardSkeleton`, `PageSkeleton`.
  A ringed avatar over something else (BannerCardSkeleton's face over the banner, the avatars of an
  AvatarStackSkeleton) sits on the card's colour, so the see-through skeleton is one tone across it.
  A skeleton fades softly in and out (`.skeleton`); a fade is not movement, so it keeps going with reduced
  motion.
  `Skeleton` takes `style` too, and keeps its 8px corner only when its class gives none. The demo has a
  "Loading" switch on each block that has one. House rule "Loading" says how to use them.
- **`Floating`** (new, primitives): the box of whatever floats over the page (a notice, a bar held at the
  foot, a quiz's pinned bar): `.card`, the `--blue-shadow` glow and the `toast-in` entry, one for all. `size`
  `sm` 360px, `md` 576px (default), `lg` 768px, `full` its container; where it sits (fixed, sticky) stays the
  caller's. `floatingCls(size)` gives the same classes for a button or a box that floats only sometimes.
  `Toast` uses it.
- **`adje-shared-ui/tailwind-preset`** (new entry point): the theme's colours as Tailwind tokens
  (`background`, `foreground`, `card`, `border`, `hover`, `secondary`, `positive`, `negative`, `warning`,
  `muted`, and `accent` for `--accent-blue`). Apps use it in `presets` instead of copying the colour map;
  the demo uses it too. Same tokens as the map the apps had, so the generated CSS does not change.
- **`SectionNav`** (new, layout): a settings page's sections as a list beside them, a column
  when wide and a sideways row on a phone; `danger` and `apart` for the section that deletes.
- **`DateInput`** (new, forms): a day, or with `time` a day and an hour, picked from the app's own calendar
  instead of the browser's: the trigger measures like Input and Select, the month opens in a Popover (a bottom
  sheet on a phone), its title opens the months and then the years. Its value is the native inputs'
  ("2026-11-22", "2026-11-22T23:59"), so it replaces `<Input type="date">` as it is; `min`, `max` and
  `isDisabled` say which days cannot be picked, `clearable` adds a Clear. **`TimeInput`** (new, forms): an hour
  from two lists, hours and minutes (`minuteStep`, 5 by default). **`Calendar` takes `compact`** (small square
  days with only their number, the picked one in the app's gradient even in a neighbouring month's corner, today
  in pink; its title opens the months, with their full names, and the years, laid over the days so the box keeps
  its size) **and `isDisabled`** (days dimmed and not clickable).
- **`SideNav` never scrolls its items:** when they do not fit the height (a short window, many items) it shows as
  many as fit, the current one always among them, and a last «More» row (⋯) opens the rest in a panel beside the
  rail; collapsed, the same with icons. «More» and «Collapse» never shrink: on a window too short even for one row,
  the rail scrolls. The rail is never taller than the window (`.app-shell > nav` has
  `min-height: 0`), so its bottom zone is never cut. On a phone its panel is as wide as the desktop rail (232px,
  85% of the screen at most) instead of 280px.
- **No width falls between phone and desktop:** the phone queries (`theme.css`, `MOBILE_QUERY`, Popover's sheet) are
  now exactly the complement of the desktop ones (`not all and (min-width: …)`). On a 1.5x screen a window can be
  767.3px wide, which matched neither `max-width: 767px` nor `min-width: 768px`, and the side nav lost its size.
- **`Popover` takes `placement="right"`:** beside the trigger (on its left when there is no room), top edges
  aligned.
- **`Carousel` takes `fixed`:** every item exactly `itemWidth`, so one alone (or a few) keeps that width instead of
  sharing the whole row.
- **`SectionNav` takes `column`:** a column (true) or a row (false) whatever the screen, for a page that measures its
  own room (a narrow window with a side bar open); left out, the screen decides as before (a column from md up).
- **`Select` takes `searchable`:** a search box at the top of the list, focused as it opens, that narrows the
  options as you type (accents and case do not matter); Enter picks the only one left. For long lists (tags, people).
- **`ScrollArrows` fades the row itself** (a mask) instead of laying a colour over it, so it reads the same on any
  background, a translucent bar included; `--scroll-veil` is gone.
- **`Modal` with no children** draws no empty body: a confirmation with nothing more to say is its title and buttons.
- **`Modal` with a `footer` has no X** in its title bar: its Cancel or Close is the way out (with Escape and a click
  outside); the X stays on a dialog with no buttons.
- **`Modal` scrolls inside by default:** `scrollBody` now defaults to `true`, so a long dialog keeps its title and
  footer and scrolls its body, never the page behind it (menus and pickers inside are drawn on the body, so
  nothing clips them); `scrollBody={false}` keeps the old growing dialog. The dialog is named by its title
  (`aria-labelledby`).
- **`SectionNav` on a phone:** its row has an arrow at each end that has more (ScrollArrows) and brings the open
  section into view; it takes `style`. **`OverlayScrollbar`** starts its track under a bar marked `data-pinned` (SectionNav is) when it is stuck right under the page header, so the thumb never runs over it.
- **`Field` takes `layout`:** `"row"` puts the label on the left and the control on the right
  (stacked again on a phone), as a settings page lists its fields; `"toggle"` keeps a Switch
  at the end of its label, the row as tall as a field.
- **The closed mobile `SideNav` casts no shadow:** only while it is open or sliding; closed,
  off the left edge, its shadow fell over the page.
- **`Table` takes `scrollY`:** its own box scrolls down as well as sideways, with the
  header pinned, so the sideways bar stays in sight however long the table (the wrapper
  needs a height); a hairline under the header and over the bottom marks rows hidden
  above and below, as the side ones do. `useScrollEdges` also gives `above`, `below` and
  `sideBar`, the width of a vertical bar.
- **`initials()` skips punctuation:** only words with letters or digits count, so
  "French · Evening" gives "FE" instead of "F·". Used by `Avatar` and `AvatarStack`.
- **`SectionTitle` takes a `tag`:** a node beside the title, such as a count `Pill`
  ("Students 14"), in place of writing the count into the title text.
- **One focus style for every control** (`theme.css`): a 2px accent outline, inside the
  control and only from the keyboard, in place of each browser's own (a click left a
  black outline the side nav or a card could cut). `HelpTip`, too small to hold it inside,
  draws it just outside its icon. On the app gradient (a primary `Button`, the chosen
  `Segmented` option) it is white, a step further in; `Segmented`'s first and last buttons
  take the frame's corners so their outline is not cut.
- **New `PlainButton`:** a button with no look of its own (a tree's item, a table's cell) that brings
  `type="button"`, the focus outline and the disabled look, so an app never writes a bare `<button>`.
- **`SectionTitle` is as tall as a small button,** with or without one, so sections side by side line up.
- **`SideNav` on a phone:** opening the panel moves the focus into it (the current item) and closing
  it moves it back.

## Before 1.0.0 (old numbering)

### 4.18.0

- **New (rich-text):** `maxLengthExtension(getMax)`, the limit `RichTextEditor` uses, for an
  app's own Tiptap editors: past it typing is refused and a paste puts in what fits.

### 4.17.3

- `RichTextEditor`: a link longer than 2000 characters is refused with the reason, the same
  cap as the apps' address fields.

### 4.17.2

- Tests: `npm test` runs `tests/*.test.ts` with Node's own runner (no dependencies). The first
  cover the calendar's arithmetic, now in `src/data/calendarDays.ts` (`calendarKey`, the six
  weeks of a month, a day's fill). No change for apps.

### 4.17.1

- `RichTextEditor`: a paste that does not fit in `maxLength` pastes what fits (as plain
  text), the way an input cuts it, instead of pasting nothing.

### 4.17.0

- `RichTextEditor` (rich-text): `maxLength`, the most characters of text it takes (formatting
  does not count). Typing or pasting past it is refused; shortening, or a value set from
  outside, always goes through. The editable element carries `data-maxlength`, so an app
  can say why a keystroke did nothing, as it does for an input's `maxLength`.

### 4.16.1

- `PageHeader`: a long title is cut with "…" (the whole of it on hover) instead of running
  off the page, and it gives way before the actions do.

### 4.16.0

- `Calendar`'s tooltip is only a card: it holds exactly what `tooltip` gives it, any
  component (CalendarTipRow lines, a bar, a list…), and wraps long text within 320 px.
  The date header of 4.15.0 is gone; the cell under the pointer already says the day.

### 4.15.1

- `Calendar`: near the bottom of the window the tooltip opens above the pointer.

### 4.15.0

- `Calendar`'s tooltip opens with the day as a leaf of a desk calendar (its number on the
  gradient, the weekday and the month beside it) over a hairline.
- `CalendarTipRow`: `icon` (on a wash of `color`, instead of the dot) and `detail` (a second,
  muted line under the label).

### 4.14.0

- **New:** `CalendarTipRow` (data), a line of a day's tooltip: a gradient dot in a badge's
  colour, what it is and a short value at the end ("23:59").
- `Calendar`'s tooltip: the date small and muted on top, more padding, rounder.

### 4.13.2

- `Calendar`: every cell is the same three rows (the day on top, the content in the middle,
  the badges at the bottom), at least 3.5 rem tall, and the calendar is never narrower than
  18 rem. Every cell lights up on hover, clickable or not, and the tooltip is drawn on the
  body, so a card around the calendar no longer clips it.

### 4.13.1

- `Calendar` in the house style: rounder cells (10 px) with 4 px between them, and the
  badges as small gradient spheres, a little bigger (10 px, 12 px when wide).

### 4.13.0

- `Calendar` gets its final look: its styles live in `theme.css`
  (`.calendar`) and size the type by the calendar's own width (container queries; under
  15 rem the weekdays shrink to a letter). Small corners, 1 px between cells, a wash on
  hover, the fill drawn under today's and the selected ring. The neighbouring months'
  days carry no data.
- **New on `CalendarDay`:** `bands` (the fill as stacked bands, with or without `percent`)
  and `tooltip` (a card that follows the pointer with the date on top, as a chart's).
- **New props:** `loading` (dimmed, not clickable) and `showNavigation`. `fill` is 50 by
  default (was 45). `CalendarBand` is exported.

### 4.12.0

- `Calendar`: each cell is a template: the day's number bold and centred on top, `content`
  (anything) centred in the middle and the badges along the bottom; shorter cells.
  `content` replaces `value`, `detail` and `status` (4.11.0, a day old; Solaula was the only
  one using them).

### 4.11.0

- **New:** `Calendar` (data): a month, Monday first and always six weeks tall, with arrows to
  move between months. Each day can be tinted with a colour (`fill` %) and carry a value, a
  detail in the app's colour, a status and badges (dots whose label shows on hover). Today
  is ringed in the gradient's lighter colour, the selected day in the app's colour;
  `onSelect` makes the days clickable (the neighbouring months' too). `legend` explains the
  colours (swatches) and the badges (dots). `calendarKey(date)` gives the "YYYY-MM-DD" a day
  is keyed by.

### 4.10.1

- `PasswordInput`: the eye sits inside the field (it showed under it).

### 4.10.0

- **New:** `PasswordInput` (forms): an Input for passwords with an eye at its end that
  shows what is typed and hides it again. Every Input prop but `type`; forwards its ref.

### 4.9.0

- **New:** `Spinner` (primitives): a busy circle in the current text colour, `size` in px,
  `label` for screen readers (null when the context already says it). With reduced motion
  it turns slowly instead of stopping. `Button loading` now uses it.

### 4.8.1

- `SideNavUser popoverWidth` and function children (4.7.0) removed again:
  no app uses them. `SideNavUser` is back to the rail-wide panel.

### 4.8.0

- **New:** `IconButton dot`: an accent dot on the corner, for a button whose
  panel is not at its defaults (a "Filters" button with filters on).

### 4.7.0

- `SideNavUser popoverWidth` and function children (removed in 4.8.1).

### 4.6.4

- **Fix:** a `Modal` with `scrollBody` or `bare` never gets shorter than
  18rem: in a lower window the backdrop scrolls instead of the content
  spilling out of a squeezed dialog.

### 4.6.3

- **Fix:** pressing a `Modal`'s scrollbar (a long dialog scrolls on its
  backdrop) no longer closes it as a click outside.

### 4.6.2

- `Textarea grow` removed: the growing box belongs to one dialog of an app,
  not to the design system. `Textarea` is back to its resize handle.

### 4.6.1

- `Textarea grow` grows up to half the screen's height (it stopped at
  240 px, with room left in the dialog).

### 4.6.0

- **New:** `Textarea grow`: it gets taller with each line (CSS `field-sizing:
  content`, no script) up to about ten lines, then scrolls with
  `custom-scrollbar`. Without `grow` it keeps the resize handle.
- **Fix:** `Modal`'s backdrop keeps no scrollbar gutter, so on a phone the
  full-screen dialog reaches the right edge (it left a 14 px strip).

### 4.5.1

- **Fix:** a square `Avatar` (and the `+N` chip of a square `AvatarStack`)
  rounds its corner with its size (md 8 px · lg 12 px · xl 16 px…) instead of
  8 px at every size, so a big logo no longer looks like a sharp tile.

### 4.5.0 (no breaking changes)

- **New:** `Avatar` (image or initials on the app gradient or a `color`; sizes
  sm 24 · md 32 · lg 40 · xl 56 px; `shape` circle/square; falls back to the
  initials when the image breaks) and `AvatarStack` (overlapping, `+N` chip);
  `initials()`. `SideNavUser` uses `Avatar`.
- **New:** `Button` and `IconButton` take `href` (+ `target`, `LinkComponent`
  like SideNav) and render a link styled as the button.
- **New exports:** `tokenize`, `splitLines`, `Token`, `TokenType`;
  `Tone`, `TONE_COLOR`; `SegmentedOption`; `useFieldControlId`, `useFieldLabelId`.
- **Generic value controls:** `Segmented<T>`, `Tabs<T>`, `Select<T>` (and
  `SelectOption<T>`, `PageHeader` tabs) take `T extends string = string`, so
  `onChange` receives the caller's union with no cast.
- **Field:** a `<div>` with a `<label for>` pointing at the control (`useId`);
  `as` keeps working (`"label"` wraps a single native input). Clicking a
  Field's label no longer deletes ChipEditor's first chip, picks Segmented's
  first option or toggles a Select. Controls get `aria-describedby` for the error.
- **ConfirmDialog:** `onConfirm: () => void | Promise<unknown>` is awaited with
  a busy button; closes on success, stays open on throw.
- **Layers:** Escape closes only the topmost layer; outside clicks inside a
  layer opened on top do not close the one below (Modal, Drawer, Popover,
  Select, Toolbar menu, SideNav).
- **Select** opens its list in a Popover (portal): no longer clipped by
  `overflow` parents; listeners only while open; `listbox`/`option` roles.
- **Toolbar**'s "···" menu is a Popover + Menu (portal, bottom sheet on phones).
- **Popover:** a panel taller than the window scrolls (`--popover-max-h`),
  repositioning runs once per frame, new `role` prop.
- **Table:** `wrapperClassName` for the scroll box.
- **useTheme:** one shared store (`useSyncExternalStore`), storage in try/catch.
- **SideNav:** active item on segment boundaries; one media-query listener for
  every rail row; `PageHeader` re-renders only when a SideNav mounts/unmounts.
- **Rich text:** strike and horizontal rules are out of the schema (no tool
  makes them); `h4` out of the allow-list; links get `target`/`rel` the same in
  the browser as on the server; `richTextToPlain` decodes entities on the
  server; no stray toolbar divider; output sanitized once typing pauses (and
  on blur/unmount); changing `placeholder`/`variant` no longer rebuilds the editor.
- **Performance:** the toast context no longer re-renders its consumers;
  OverlayScrollbar measures the layout only when it changes, not per scroll
  frame; the highlighter no longer copies the code per token.
- **Fixes:** `type="button"` on Pagination, Modal/Drawer close and toasts
  (they submitted an enclosing form); ScrollArrows' veil matches the surface
  (`--scroll-veil`, `--surface-bg`); CodeBlock line numbers at 70 % muted;
  HelpTip closes on scroll; toasts have `aria-live` and clear their timers.
- **theme.css:** `.text-muted` and `.bg-app-gradient` defined here (apps no
  longer need their own); `--surface-bg`; reduced motion also stops
  `.skeleton` and `.sidenav-backdrop`; removed the dead `.help-pop` and the
  `.sidenav-menu` rule.
- **Deprecated** (still working; removed once no app uses them): Modal `wide`
  → `size="lg"`; `inputCls` → `<Input>`; SideNav `logo`/`logoHref` →
  `top={<SideNavBrand/>}`; SideNav `mobileAction` → a SideNavAction in
  `bottom`; `SideNavButton` → `SideNavAction`; entry points
  `adje-shared-ui/ui`, `/toast`, `/PageHeader` → `adje-shared-ui`; tokens
  `--primary`, `--tertiary` (used by no component).

## Breaking changes in 4.0.0 (old numbering)

The whole codebase (comments, identifiers, default UI strings) moved from
Spanish to English. Public renames:

- Rich text: `HERRAMIENTAS_TEXTO` → `TEXT_TOOLS`; type `HerramientaTexto` →
  `TextTool`. Tool values: `"negrita"` → `"bold"`, `"cursiva"` → `"italic"`,
  `"subrayado"` → `"underline"`, `"lista"` → `"list"`, `"numerada"` →
  `"ordered"`, `"cita"` → `"quote"`, `"codigo"` → `"code"`, `"enlace"` →
  `"link"`, `"historial"` → `"history"` (`"h2"`/`"h3"` unchanged).
- `RichTextEditor` props: `herramientas` → `tools`; `variante` → `variant`,
  with values `"caja"` → `"box"` and `"plano"` → `"plain"`.
- Shortcuts: `esMac` → `isMac`, `useEsMac` → `useIsMac`, type `AccionConAtajo`
  → `ShortcutAction`.
- Code highlighting: `tokenizar` → `tokenize`, `porLineas` → `splitLines`, type
  `TipoToken` → `TokenType` (module `src/primitives/resaltado.ts` is now
  `src/primitives/highlight.ts`).
- Default UI strings (ConfirmDialog labels, placeholders, aria-labels) are now
  in English. Apps that relied on the Spanish defaults should pass their own
  labels.
- `ChoiceOption`: prop `marca` → `mark`. `ScrollArrows`: prop `paso` → `step`.
  `CodeBlock`: props `copiable` → `copyable`, `colorPorDefecto` →
  `defaultColor`, `numerosPorDefecto` → `defaultLineNumbers`.
- CSS classes in `theme.css`: `.principal` → `.app-shell`, `.borde-degradado` →
  `.gradient-border`, `.sin-scrollbar` → `.no-scrollbar`, `.codigo-scroll` →
  `.code-scroll`.
- Every other component and prop name was already English and is unchanged.
