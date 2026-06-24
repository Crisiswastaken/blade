# Blade project setup (Vite + React + TS)

A tested, minimal scaffold for a web Blade app. Mirrors the official
`@razorpay/blade-mcp/base-blade-template` with the production-build fixes already applied.

## Install

```bash
npm install @razorpay/blade styled-components framer-motion react react-dom
npm install -D @vitejs/plugin-react-swc vite typescript @types/react @types/react-dom \
  @types/styled-components react-error-boundary
```

Then install with the legacy resolver:

```bash
npm install --legacy-peer-deps
```

**Why `--legacy-peer-deps`:** Blade declares a React Native peer
(`@floating-ui/react-native` → `react-native`) that requests React 19. A web app on React 18
trips npm's strict peer resolver. The legacy resolver is the standard, safe workaround for
web-only Blade installs.

> On Windows PowerShell, if `npm` is blocked by execution policy, call `npm.cmd` directly.

## `vite.config.ts`

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

export default defineConfig({
  plugins: [react()],
});
```

> The official template adds `vite-plugin-terminal` for dev logging. It injects a
> `virtual:terminal` import that **breaks `vite build`** (Rollup can't resolve it). Drop it,
> or only enable it for the dev server. Omitting it is the simplest reliable choice.

## `src/main.tsx` — wrap the app in `BladeProvider`

```tsx
import ReactDOM from 'react-dom/client';
import { LazyMotion } from 'framer-motion';
import { createGlobalStyle } from 'styled-components';
import { BladeProvider } from '@razorpay/blade/components';
import type { Theme } from '@razorpay/blade/components';
import { ErrorBoundary } from 'react-error-boundary';
import { bladeTheme } from '@razorpay/blade/tokens';
import '@razorpay/blade/fonts.css';

import { ErrorFallback } from './ErrorFallback';
import App from './App';

const GlobalStyles = createGlobalStyle`
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 0;
    font-family: ${(props) => (props.theme as Theme).typography.fonts.family.text}
  }
  h1, h2, h3, h4, h5, h6 {
    font-family: ${(props) => (props.theme as Theme).typography.fonts.family.heading};
  }
`;

const loadFeatures = () => import('./features.ts').then((res) => res.default);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <BladeProvider themeTokens={bladeTheme} colorScheme="light">
    <LazyMotion strict features={loadFeatures}>
      <GlobalStyles />
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <App />
      </ErrorBoundary>
    </LazyMotion>
  </BladeProvider>,
);
```

`src/features.ts`:

```ts
import { domAnimation } from 'framer-motion';
export default domAnimation;
```

- `themeTokens={bladeTheme}` + `colorScheme="light"` (or `"dark"`) selects the theme.
- `'@razorpay/blade/fonts.css'` must be imported once, at the entry, or fonts won't load.
- `(props.theme as Theme)` cast is needed because styled-components' `DefaultTheme` isn't
  augmented by Blade — see `blade-gotchas.md`.

## `package.json` scripts

```json
{
  "scripts": {
    "dev": "vite --open",
    "build": "tsc && vite build",
    "preview": "vite preview"
  }
}
```

`npm run build` type-checks **and** bundles; treat a clean run as your verification gate.
