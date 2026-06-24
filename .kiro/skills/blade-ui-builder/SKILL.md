---
name: blade-ui-builder
description: >-
  Build or rebuild web UI with Razorpay's Blade design system (@razorpay/blade) —
  components and design tokens only, no raw hex or magic pixels. Use this skill whenever
  the user wants to build, rebuild, recreate, or "Blade-ify" any page, screen, component,
  dashboard, form, landing page, or event page using Blade, Razorpay's design system, or
  blade.razorpay.com — even if they only say "use Blade", paste a Razorpay/Blade mockup,
  or ask to convert an existing design (Figma, screenshot, HTML, another site) into Blade.
  Also use it for setting up a Blade project, wiring up BladeProvider/theme tokens, fixing
  Blade build or TypeScript errors, or choosing the right Blade component/token for a UI.
---

# Building UI with Blade

Blade is Razorpay's design system. The whole point of using it is that the design decisions
— color, spacing, type, elevation, radius — are already made and encoded as **tokens** and
**components**. Your job is to compose those primitives faithfully, never to reach around
them with raw CSS. A reviewer can tell instantly when a build respects the system (tokens
everywhere, real components, sensible hierarchy) versus when it fights it (hardcoded hex,
magic pixels, divs styled by hand). Aim for the former.

This skill assumes you may be working from a reference — a screenshot, a Figma frame, an
existing page's HTML, or a written brief — and rebuilding it in Blade.

## The workflow

Work in this order. Each step has a reason; don't skip the research, because Blade's API is
specific and guessing wastes more time than checking.

### 1. Pull the real content first

If you're recreating an existing page, extract the actual copy, structure, and hierarchy
before touching code — titles, dates, names, section order, button labels, microcopy.
Search the source HTML or read the screenshot carefully. Getting the content right is half
the "copy & story" battle, and it stops you from inventing placeholder text that reads as
templated.

### 2. Research the exact Blade API — don't guess

Blade ships an authoritative, AI-readable knowledge base. **Always consult it** rather than
recalling props from memory, because prop names and allowed token values are strict and the
component will throw on invalid input.

The fastest source is the `@razorpay/blade-mcp` package on unpkg (no install needed):

- Component docs: `https://unpkg.com/@razorpay/blade-mcp/knowledgebase/components/<Name>.md`
  (e.g. `Box.md`, `Card.md`, `Button.md`, `Avatar.md`, `Badge.md`, `Text.md`, `Heading.md`).
  Each file lists the component's TypeScript props, hard constraints, and a worked example.
- Icon names: `https://unpkg.com/@razorpay/blade-mcp/knowledgebase/general/AvailableIcons.md`
- Setup + tokens: `https://unpkg.com/@razorpay/blade-mcp/knowledgebase/general/Usage.md`
- A ready-made Vite template lives under `.../base-blade-template/`.

If a Blade MCP server is connected, use its tools instead — same knowledge base.

Read **`references/blade-components.md`** in this skill for a distilled cheat sheet of the
components and tokens you'll reach for most, so you don't have to fetch all of them.

### 3. Scaffold (or wire up) the project

Set up a Vite + React + TypeScript app wrapped in `BladeProvider`. The exact, tested config
— `package.json`, `main.tsx`, `vite.config.ts`, install command — is in
**`references/blade-setup.md`**. Follow it precisely; the install and build steps have a few
non-obvious requirements that will otherwise cost you time.

### 4. Plan the design before coding

A faithful rebuild still benefits from one deliberate pass. Decide the token palette (which
`surface.background.*`, text, and feedback tokens you'll use), the type scale (`Display` /
`Heading` sizes and `Text` variants), the layout (responsive `Box` flex structure), and the
**one signature element** the page is remembered by. Write this down in a sentence or two.
The goal is restraint: spend boldness in one place and keep everything else quiet and
system-true. If the brief pins the visual direction (e.g. "light theme, match this page"),
follow it exactly rather than reinterpreting.

If a `frontend-design` skill is available, use it here for the aesthetic direction — then
translate every decision into Blade tokens.

### 5. Build with tokens and components only

Compose the UI from Blade components. Hold these rules, which is what "systems thinking"
actually means in a review:

- **No raw hex, no magic pixels** where a token exists. Colors come from `surface.*` /
  `feedback.*` tokens; spacing/padding/gap from `spacing.0`–`spacing.11`; radius, elevation,
  and type from their token scales.
- **`Box` is the layout primitive** — use its prop-based flex/spacing API instead of writing
  CSS. Reserve `styled-components` for the rare thing Blade can't express, and even then read
  values from `theme.colors.*` / `theme.spacing.*`.
- **Make it data-driven.** Type the content as a `props` object with a sensible default and
  render from it. This makes the component reusable and theme-agnostic instead of a one-off,
  which is exactly what reviewers reward.
- **Accessibility is a floor, not a bonus.** Semantic heading levels, labelled controls,
  `accessibilityLabel` on icon-only/standalone elements, contrast-safe token pairings, and
  ≥44px touch targets (use `size="large"` on primary buttons).
- **One obvious primary action.** Exactly one filled primary `Button` per view; everything
  else is `secondary`/`tertiary`. Give actions real states — loading, success, hover/press/
  focus come for free from Blade, so use them and add feedback (a `Badge`, an `Indicator`,
  a toast) when an action completes.
- **Tune the copy.** Short, warm, active-voice labels. The same verb through a whole flow
  ("Add to Calendar" → "Added to Calendar").

### 6. Verify the build, then fix what it surfaces

Run `npm run build` (which runs `tsc` then `vite build`). Blade's types are strict and will
catch most mistakes. A clean type-check plus a successful bundle is your evidence the page is
real. Several common errors are expected the first time — **`references/blade-gotchas.md`**
lists them with fixes (peer-deps, spacing-typed props, theme typing, error-boundary types,
the dev terminal plugin). Consult it the moment a build fails instead of guessing.

For a true rendering check beyond type-checking, confirm the color/space tokens you used
actually exist (they resolve from `@razorpay/blade/tokens` → `bladeTheme`); an invalid token
string compiles but renders wrong.

## What "good" looks like

The same five lenses a careful reviewer applies — use them as your own checklist before you
call it done:

- **Aesthetics** — consistent spacing rhythm, a real type scale, tokens used harmoniously,
  restraint and polish.
- **Ease of use** — one obvious primary action, scannable hierarchy, low cognitive load,
  accessible.
- **Copy & story** — tight, warm microcopy; the moment feels like something.
- **Interactions** — real hover/press/focus/loading states, feedback, intentional motion.
- **Systems thinking** — proper Blade tokens and components, a reusable props API,
  theme-agnostic.

## Reference files

- `references/blade-setup.md` — exact project scaffold, install command, and build setup.
- `references/blade-components.md` — distilled component + token cheat sheet.
- `references/blade-gotchas.md` — known build/TypeScript pitfalls and their fixes.
- `assets/EventPage.example.tsx` — a complete, building worked example (a Luma event page
  rebuilt in Blade) to use as a structural blueprint.
