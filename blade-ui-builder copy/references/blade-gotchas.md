# Blade gotchas — known build/TypeScript pitfalls and fixes

These all surfaced on a real first build. Reach for this file the moment a build fails;
fixing from this list is faster than diagnosing from scratch.

## 1. `npm install` fails with `ERESOLVE` (React Native peer wants React 19)

Blade depends on `@floating-ui/react-native` → `react-native`, whose peer asks for React 19.
A React 18 web app fails strict peer resolution.

**Fix:** `npm install --legacy-peer-deps`. (Web-only build; the RN dep is never bundled.)

## 2. `minWidth`/`minHeight` reject `0` or `"0"`

In current Blade, `Box`'s `minWidth`/`minHeight` are typed to the **spacing token scale**, not
`string | number` (unlike `width`/`height`/`maxWidth`, which take CSS strings). So `minWidth={0}`
and `minWidth="0"` both fail type-check.

**Fix:** use a spacing token: `minWidth="spacing.0"`.

```tsx
// ❌ <Box minWidth={0}> / <Box minWidth="0">
// ✅
<Box minWidth="spacing.0">…</Box>
```

## 3. `props.theme.typography` — "Property 'typography' does not exist on type 'DefaultTheme'"

styled-components' `DefaultTheme` interface isn't augmented by Blade, so inside
`createGlobalStyle`/`styled(...)` the `theme` is untyped.

**Fix:** import Blade's `Theme` type and cast.

```tsx
import type { Theme } from '@razorpay/blade/components';
font-family: ${(props) => (props.theme as Theme).typography.fonts.family.text}
```

## 4. `react-error-boundary` v6 — `error` is `unknown`

In v6, `FallbackProps.error` is `unknown` and the `onError` callback's `error` is `unknown`,
so `error.message` won't type-check.

**Fix:** type the fallback with `FallbackProps` and narrow.

```tsx
import type { FallbackProps } from 'react-error-boundary';

export const ErrorFallback = ({ error }: FallbackProps): JSX.Element => {
  const message = error instanceof Error ? error.message : String(error);
  // …
};
```

## 5. `vite build` fails: cannot resolve `virtual:terminal/console`

`vite-plugin-terminal` (in the official template for dev logging) injects a virtual import that
Rollup can't resolve during the production build.

**Fix:** remove `vite-plugin-terminal` from `vite.config.ts` (keep only `react()`), or scope it
to the dev server only.

## 6. `Box` `backgroundColor` rejects most tokens

`backgroundColor` accepts **only** `transparent`, `surface.background.*`, and `overlay.*`. You
can't put a text/feedback color there. For colored panels use `surface.background.primary.intense`
(azure) or another surface, and color the text with `surface.text.staticWhite.*`.

## 7. `Card` children / padding constraints

`Card` accepts **only** `CardHeader` / `CardBody` / `CardFooter` (no fragments, no bare nodes),
its `backgroundColor` is limited to the three gray surfaces, and `padding` to
`spacing.0|3|4|5|7`. Put arbitrary layout inside `CardBody`.

## 8. `Text variant="caption"` size limits / `Button variant="tertiary"` color limits

Caption text only allows `size` `small|medium`. Tertiary buttons only allow
`color` `primary|white`. The component throws otherwise — check the constraint section of the
component's `.md` when unsure.

## Verifying tokens actually exist

An invalid token string passes `tsc` (props are typed loosely as `string` in places) but
renders wrong. To be sure, confirm the path exists in the resolved theme — e.g. grep
`node_modules/@razorpay/blade/build/lib/web/production/tokens/theme/bladeTheme.js` for the key,
or check the `Usage.md` token guide.
