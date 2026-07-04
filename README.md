# Thrivechi

> A beautiful, cross-platform React + React Native component that turns health data into an emotionally engaging "anti-tamagotchi" companion.

[![npm version](https://img.shields.io/npm/v/thrivechi.svg)](https://www.npmjs.com/package/thrivechi)
[![npm downloads](https://img.shields.io/npm/dm/thrivechi.svg)](https://www.npmjs.com/package/thrivechi)
[![CI](https://img.shields.io/github/actions/workflow/status/vali-mohammadi/thrivechi/ci.yml)](https://github.com/vali-mohammadi/thrivechi/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## What is it?

**Thrivechi** is a production-ready, animated health companion component extracted from the CheckApp wellness experience.

Instead of a fragile tamagotchi that punishes you for missing a day, this pet **thrives** the better you take care of yourself. Good habits visibly improve its mood, color, and energy. Neglect is reflected gently — never shaming, always encouraging.

Perfect for:
- Health & wellness apps
- Fitness trackers
- Mental health & mindfulness tools
- Habit-building products
- Any experience where you want to make abstract metrics feel alive and personal

## Why "anti-tamagotchi"?

Traditional virtual pets die or become sad when ignored. 

The anti-tamagotchi flips the script:

- Positive reinforcement: better health data → happier, healthier-looking pet
- Emotional connection without guilt
- Turns boring stats (heart rate, sleep, scans, etc.) into something users *care* about seeing improve

> "Most wellness apps punish you for missing a day. CheckApp's pet companion works the opposite way: neglect your health and the pet's state reflects it, but improve your habits and it visibly thrives."

## Installation

```bash
npm install thrivechi
# or
yarn add thrivechi
# or
pnpm add thrivechi
```

### Peer dependencies (React Native)

```bash
npm install @rive-app/react-native react-native-reanimated
```

> Web builds use a lightweight SVG + CSS animation fallback by default.

## Quick Start

### React (Web / Next.js / Vite)

```tsx
import { HealthPet } from 'thrivechi';

export default function Dashboard() {
  return (
    <HealthPet
      healthScore={82}
      mood="happy"
      zones={{
        head: 2,
        chest: 3,
        abdomen: 2,
        back: 1,
        arms: 3,
        legs: 2,
      }}
      size="lg"
      onPetThrive={() => console.log('Pet loved the improvement!')}
    />
  );
}
```

### React Native (Expo / bare)

```tsx
import { HealthPet } from 'thrivechi/native';

export default function CompanionScreen() {
  return (
    <HealthPet
      healthScore={65}
      mood="thinking"
      zones={{ head: 1, chest: 2 }}
      size={280}
      animated
    />
  );
}
```

## Props API

| Prop              | Type                                      | Default     | Description |
|-------------------|-------------------------------------------|-------------|-------------|
| `healthScore`     | `number` (0–100)                          | `50`        | Overall vitality. Drives global energy, sparkle intensity, and base tint strength. |
| `zones`           | `Partial<Record<Zone, HealthLevel>>`      | `{}`        | Per-body-zone health. See types below. |
| `mood`            | `Mood`                                    | `'idle'`    | Current emotional state / animation preset. |
| `size`            | `'sm' \| 'md' \| 'lg' \| number`          | `'md'`      | Visual size (preset or pixel width). |
| `animated`        | `boolean`                                 | `true`      | Enable/disable all motion and transitions. |
| `onMoodChange`    | `(mood: Mood) => void`                    | —           | Fires when internal mood transitions. |
| `onPetThrive`     | `(newHealth: number) => void`             | —           | Fires when health crosses a positive threshold (great for confetti / sound). |
| `onPetDecline`    | `(newHealth: number) => void`             | —           | Fires on negative health movement. |
| `theme`           | `ThemeConfig`                             | `defaultTheme` | Full control over colors and motion. |
| `riveAsset`       | `string \| RiveAsset` (RN only)           | bundled     | Custom `.riv` asset (advanced). |
| `ariaLabel`       | `string`                                  | `'Health companion'` | Accessibility label. |
| `style` / `className` | `ViewStyle \| CSSProperties`            | —           | Platform-appropriate styling override. |

### Types

```ts
type Zone = 'head' | 'chest' | 'abdomen' | 'back' | 'arms' | 'legs';
type HealthLevel = 0 | 1 | 2 | 3; // neutral | healthy | warning | critical

type Mood =
  | 'idle'
  | 'happy'
  | 'thinking'
  | 'sad'
  | 'excited'
  | 'sleeping';

interface ThemeConfig {
  colors?: {
    neutral?: string;   // default: #55C5BC
    healthy?: string;   // #04BB34
    warning?: string;   // #FF8C00
    critical?: string;  // #C75100
    background?: string;
  };
  animation?: {
    transitionDuration?: number; // ms
    reducedMotion?: boolean;
  };
}
```

## Customization

### Theming

Override the four health-state colors (applied as gentle tints over the translucent body):

```tsx
<HealthPet
  theme={{
    colors: {
      healthy: '#22C55E',
      warning: '#F59E0B',
      critical: '#EF4444',
    },
  }}
/>
```

Web also supports CSS custom properties:

```css
:root {
  --healthpet-neutral: #55c5bc;
  --healthpet-healthy: #04bb34;
}
```

### Sizes

```tsx
<HealthPet size="sm" />   {/* compact avatar */}
<HealthPet size="lg" />   {/* hero / full screen */}
<HealthPet size={320} />  {/* exact pixels */}
```

### Animation & Motion

- All animations respect `prefers-reduced-motion`.
- Pass `animated={false}` for static or low-power mode.
- Advanced: control transition timing via `theme.animation.transitionDuration`.
- On React Native, mood and zone changes are driven by Rive inputs for buttery 60fps performance.

### Using a Custom Rive File (React Native)

```tsx
import didiRiv from './assets/didi.riv';

<HealthPet riveAsset={didiRiv} mood="excited" zones={{...}} />
```

## Examples Gallery

### Thriving User

```tsx
<HealthPet
  healthScore={94}
  mood="excited"
  zones={{ head: 3, chest: 3, abdomen: 3, back: 3, arms: 3, legs: 3 }}
/>
```

### Mixed / Needs Attention

```tsx
<HealthPet
  healthScore={47}
  mood="thinking"
  zones={{ head: 2, chest: 1, abdomen: 0, back: 2, arms: 1, legs: 2 }}
/>
```

### Low Energy / Gentle Nudge

```tsx
<HealthPet healthScore={28} mood="sad" />
```

### Interactive Example (with state)

```tsx
function Companion() {
  const [score, setScore] = useState(55);
  const [mood, setMood] = useState<'idle' | 'happy'>('idle');

  const logGoodHabit = () => {
    const next = Math.min(100, score + 18);
    setScore(next);
    setMood('happy');
  };

  return (
    <>
      <HealthPet healthScore={score} mood={mood} onPetThrive={() => { /* celebrate */ }} />
      <button onClick={logGoodHabit}>Log healthy action</button>
    </>
  );
}
```

See the Storybook / docs site (coming soon) for live interactive demos.

## Contributing

We welcome contributions from the community!

1. Fork the repo
2. `pnpm install`
3. `pnpm dev` (starts web + RN examples under `examples/`)
4. Make your change + add tests/stories
5. `pnpm test && pnpm lint`
6. Open a PR

Please follow the existing code style and include updates to both web and native implementations where relevant.

See [CONTRIBUTING.md](CONTRIBUTING.md) for full guidelines.

## CI & Releases

All PRs run the following checks via GitHub Actions (see [.github/workflows/ci.yml](.github/workflows/ci.yml)):

- **Lint**, **Typecheck**, **Test** (matrix across Node 18/20/22), **Build**

We use **Changesets** for releases:

- Add a changeset with `pnpm changeset` when your change is user-facing.
- Merging to `main` may open a "Version Packages" PR.
- Merging the version PR publishes to npm (with provenance).

Full process, trusted publishing setup, and manual steps: see [docs/RELEASE.md](docs/RELEASE.md).

## License

MIT © [[Your Name / Org]]

---

## Short API Reference

**Main export**

```ts
// Web
export { HealthPet } from 'thrivechi';

// React Native
export { HealthPet } from 'thrivechi/native';
```

**Full component signature (simplified)**

```ts
function HealthPet(props: {
  healthScore?: number;
  zones?: Partial<Record<Zone, HealthLevel>>;
  mood?: Mood;
  size?: Size;
  animated?: boolean;
  theme?: ThemeConfig;
  onPetThrive?: (health: number) => void;
  onPetDecline?: (health: number) => void;
  // + platform style props
}): JSX.Element;
```

**Utility helpers** (exported)

```ts
import { 
  getOverallHealthFromZones, 
  getMoodFromHealthScore,
  defaultTheme 
} from 'thrivechi';
```

Full TypeScript definitions are included and exported.

---

Built with ❤️ as an open-source extraction from real production wellness work.

For issues, feature requests, or commercial support, open an issue or reach out on GitHub.
