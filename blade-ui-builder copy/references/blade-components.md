# Blade components & tokens — cheat sheet

Distilled from the Blade knowledge base. For full prop tables, fetch the per-component file:
`https://unpkg.com/@razorpay/blade-mcp/knowledgebase/components/<Name>.md`.

Everything imports from `@razorpay/blade/components`. Tokens come from `@razorpay/blade/tokens`.

## Tokens (use these, never raw values)

**Spacing** (`spacing.0`–`spacing.11`): used for `padding*`, `margin*`, `gap`, and — note —
`minWidth`/`minHeight`. Roughly: `spacing.0`=0, `.3`=8px, `.4`=12px, `.5`=16px, `.7`=24px,
`.8`=32px, `.10`=48px, `.11`=56px.

**Color** (verified paths in `bladeTheme`):
- Surfaces (for `Box`/`Card` `backgroundColor`): `surface.background.gray.{subtle|moderate|intense}`
  (in light theme: `subtle`≈light gray page, `intense`≈white card), `surface.background.primary.{subtle|intense}`
  (`intense`=Razorpay azure), also `sea` and `cloud`.
- Text (`Text`/`Heading` `color`): `surface.text.gray.{normal|subtle|muted|disabled}`,
  `surface.text.primary.normal`, `surface.text.staticWhite.{normal|subtle|muted}` (for text on
  dark/colored surfaces), `surface.text.staticBlack.*`.
- Icons (`color` on icons): `surface.icon.gray.{normal|subtle|muted}`,
  `surface.icon.primary.normal`, `surface.icon.staticWhite.{normal|subtle}`.
- Borders: `surface.border.gray.{normal|subtle|muted}`, `surface.border.primary.{normal|muted}`.
- Feedback colors (for `Badge`/`Indicator`/`Alert` `color`): `positive`, `negative`, `notice`,
  `information`, `neutral`, plus `primary`.

**Elevation**: `lowRaised` | `midRaised` | `highRaised` (on `Box`; `Card` accepts it too).
**Radius**: `medium` | `large` | `xlarge` (e.g. `Card` `borderRadius`).

## Layout

**`Box`** — the layout primitive. Prop-based flex/spacing/sizing, all responsive via
`{ base, xs, s, m, l, xl }` objects. Key props: `display`, `flexDirection`, `alignItems`,
`justifyContent`, `gap`, `padding*`/`margin*` (spacing tokens), `width`/`height`/`maxWidth`
(strings like `"360px"`, `"100%"`), `minWidth`/`minHeight` (**spacing tokens**, e.g.
`"spacing.0"`), `backgroundColor` (**only** `transparent`, `surface.background.*`, `overlay.*`),
`borderRadius`, `elevation`, `as` (`section`/`main`/`header`/…).

```tsx
<Box display="flex" flexDirection={{ base: 'column', l: 'row' }} gap="spacing.7">…</Box>
```

**`Card`** — visual container with border/shadow. Children **must** be `CardHeader` /
`CardBody` / `CardFooter` only (no fragments, no bare nodes). `backgroundColor` limited to the
three gray surfaces. `padding` limited to `spacing.0|3|4|5|7`. Put custom content inside
`CardBody`.

**`Divider`** — `orientation`, `variant` (`normal|subtle|muted`), `thickness`, spacing via
`marginY` etc.

## Typography

- **`Heading`** — `size` `small|medium|large|xlarge|2xlarge`, `weight` `regular|semibold`,
  `as` (`h1`–`h6`/`span`), `color`. Maps size→semantic tag automatically.
- **`Display`** — oversized hero text (`size` `small|medium|large|xlarge`).
- **`Text`** — `variant` `body|caption` (caption only allows `size` `small|medium`),
  `size` `xsmall|small|medium|large`, `weight` `regular|medium|semibold`, `color`,
  `truncateAfterLines`, `as` (`p|span|label|…`).

## Actions

- **`Button`** — `variant` `primary|secondary|tertiary` (tertiary only with
  `color` `primary|white`), `size` `xsmall|small|medium|large` (use `large` for ≥44px targets),
  `icon={IconName}`, `iconPosition`, `isLoading`, `isDisabled`, `isFullWidth`, `onClick`, `href`.
- **`Link`** — `variant` `anchor|button`, `size`, `color`, `icon`, `iconPosition`, `href`,
  `target`, `rel`. Can nest inline inside `Text`.
- **`IconButton`** — for clickable icon-only controls (needs `accessibilityLabel`).

## Display / status

- **`Avatar`** — `name` (→ initials), `src`, `size`, `variant` `circle|square`, `color`
  (`primary|information|negative|neutral|notice|positive`), `href`. **`AvatarGroup`** wraps
  `Avatar`s with `maxCount` and shared `size`.
- **`Badge`** — `color`, `emphasis` `subtle|intense`, `size`, `icon`; children = string label.
- **`Indicator`** — status dot, `color`, `emphasis`, optional string `children` label,
  `accessibilityLabel`. Great for "LIVE"/online states.

## Icons

Import by name from `@razorpay/blade/components` and pass as `icon={CalendarIcon}` or render
standalone `<CalendarIcon size="medium" color="surface.icon.gray.subtle" />`. Full list:
`https://unpkg.com/@razorpay/blade-mcp/knowledgebase/general/AvailableIcons.md`. Common ones:
`RazorpayIcon`, `FigmaIcon`, `CalendarIcon`, `ClockIcon`, `MapPinIcon`, `TicketIcon`,
`ShareIcon`, `UsersIcon`, `ChevronRightIcon`, `ExternalLinkIcon`, `CheckCircleIcon`,
`ArrowRightIcon`, `PlusIcon`, `SparklesIcon`.

## Other components worth knowing

`Alert`, `Modal`, `Drawer`, `Tabs`, `Accordion`, `Table`, `List`, `Tooltip`, `Toast`
(`useToast`), `Spinner`, `ProgressBar`, `Skeleton`, all the inputs (`TextInput`,
`SelectInput`, `Dropdown`, `Checkbox`, `Radio`, `Switch`, `DatePicker`), and charts. Fetch the
matching `.md` when you need one.
