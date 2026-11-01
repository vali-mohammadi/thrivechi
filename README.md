# snuglet

A React Native component that shows a health value (0 to 100) as a small mascot face inside a progress ring.

> The package is currently named `thrivechi` in code (`package.json`, imports, and the component name).

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## What it does

Higher values give a fuller ring, a bigger smile, and a greener color. Lower values give a flat or slightly frowning mouth and a red ring. The mascot rewards good numbers and never shows a "dead" state, which is the idea behind "anti-tamagotchi".

| Value  | Level | Default color |
|--------|-------|---------------|
| 0-29   | low   | `#ef4444` |
| 30-69  | mid   | `#f59e0b` |
| 70-100 | high  | `#22c55e` |

## Installation

Not published to npm yet. Clone the repo and build it:

```bash
git clone https://github.com/vali-mohammadi/thrivechi.git
cd thrivechi
npm install
npm run build
```

Peer dependencies: `react` (>=18), `react-native` (>=0.76), `react-native-svg` (>=12).

## Quick Start

```tsx
import { Thrivechi } from 'thrivechi';

export default function Screen() {
  return <Thrivechi value={72} size={160} showValue={false} />;
}
```

`Thrivechi` is also the default export. The component is React Native only; it is built on `react-native` and `react-native-svg`.

## Props

```ts
interface ThrivechiProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  showValue?: boolean;
  animated?: boolean;
  label?: string;
  theme?: {
    low?: string;
    mid?: string;
    high?: string;
    bg?: string;
  };
}
```

| Prop          | Type      | Default    | Description |
|---------------|-----------|------------|-------------|
| `value`       | `number`  | required   | Health value. Clamped to 0-100. |
| `size`        | `number`  | `120`      | Width and height in pixels. |
| `strokeWidth` | `number`  | `10`       | Ring thickness. Also scales the mouth stroke. |
| `showValue`   | `boolean` | `true`     | Show the rounded percentage label. See the known issue below. |
| `animated`    | `boolean` | `true`     | Scales the whole mascot with the value (0.92 to 1.08). There is no transition animation. |
| `label`       | `string`  | `'Health'` | Accessibility label. |
| `theme`       | object    | see above  | Overrides for `low`, `mid`, `high` (ring and face colors) and `bg` (background ring, default `#e5e7eb`). |

The root view has `accessibilityRole="progressbar"` and reports the value as `0` to `100`.

### Known issue

With `showValue` on, the label is a string rendered directly inside a `View`. React Native requires strings to be inside `<Text>`, so keep `showValue={false}` until this is fixed.

### Theming

```tsx
<Thrivechi
  value={40}
  theme={{ low: '#dc2626', mid: '#d97706', high: '#16a34a', bg: '#f3f4f6' }}
/>
```

## Exports

```ts
import { Thrivechi, type ThrivechiProps } from 'thrivechi'; // named
import Thrivechi from 'thrivechi';                          // default (same component)
```

## Example

`example/App.tsx` is a demo screen with -10 / +10 buttons that change the value. It imports the component from `../src`, so it is not a standalone app. Copy it into a React Native or Expo project to run it.

## Contributing

1. Fork and clone the repo.
2. `npm install`
3. Edit the component in `src/Thrivechi.tsx`.
4. `npm run typecheck` to check types.
5. `npm run build` to build `lib/` with react-native-builder-bob.
6. Open a pull request.

`package.json` also defines `npm run lint`, `npm test`, `npm run test:ci`, and `npm run clean`. The repo has no ESLint config and no test files yet, so lint and test do not run meaningfully today.

Bugs and feature requests: use the [issue tracker](https://github.com/vali-mohammadi/thrivechi/issues).

## License

MIT, Vali Ollah Mohammadi
