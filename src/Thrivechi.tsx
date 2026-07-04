import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import Svg, {
  Circle,
  Path,
  G,
} from 'react-native-svg';

export interface ThrivechiProps {
  /** Health value 0-100. Higher = thrives (happier, greener, bigger smile) */
  value: number;
  /** Size in pixels (default 120) */
  size?: number;
  /** Stroke / border thickness */
  strokeWidth?: number;
  /** Show numeric label */
  showValue?: boolean;
  /** Enable simple animation (scale + color transition) */
  animated?: boolean;
  /** Optional label for a11y */
  label?: string;
  /** Theme overrides */
  theme?: {
    low?: string; // e.g. critical red
    mid?: string;
    high?: string; // thriving green
    bg?: string;
  };
}

const defaultTheme = {
  low: '#ef4444',
  mid: '#f59e0b',
  high: '#22c55e',
  bg: '#e5e7eb',
};

function clamp(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), max);
}

function getHealthLevel(value: number) {
  const v = clamp(value, 0, 100);
  if (v < 30) return 'low';
  if (v < 70) return 'mid';
  return 'high';
}

function getMoodElements(level: 'low' | 'mid' | 'high', size: number) {
  const cx = size / 2;
  const cy = size / 2;
  const r = (size - 18) / 2; // eye area

  // Eyes (two small circles or arcs)
  const eyeY = cy - r * 0.15;
  const eyeOffset = r * 0.35;
  const eyeR = Math.max(3, r * 0.12);

  // Mouth path depends on level (smile curve)
  let mouth: string;
  const mouthY = cy + r * 0.35;
  const mouthWidth = r * 0.6;

  if (level === 'high') {
    // big happy smile
    mouth = `M ${cx - mouthWidth} ${mouthY} Q ${cx} ${mouthY + r * 0.45} ${cx + mouthWidth} ${mouthY}`;
  } else if (level === 'mid') {
    // slight smile
    mouth = `M ${cx - mouthWidth} ${mouthY} Q ${cx} ${mouthY + r * 0.2} ${cx + mouthWidth} ${mouthY}`;
  } else {
    // flat / slight frown
    mouth = `M ${cx - mouthWidth} ${mouthY + 2} Q ${cx} ${mouthY} ${cx + mouthWidth} ${mouthY + 2}`;
  }

  return { cx, cy, eyeY, eyeOffset, eyeR, mouth };
}

/**
 * Thrivechi
 * A living mascot health indicator.
 * The more you "take care" (higher value), the more it thrives visually:
 * - Color shifts low(red) -> mid(amber) -> high(green)
 * - Face expression goes from flat/frown -> slight smile -> big grin
 * - Slight pop animation on value change when animated=true
 */
export function Thrivechi({
  value,
  size = 120,
  strokeWidth = 10,
  showValue = true,
  animated = true,
  label = 'Health',
  theme = {},
}: ThrivechiProps) {
  const t = { ...defaultTheme, ...theme };
  const v = clamp(value, 0, 100);
  const level = getHealthLevel(v);
  const color = level === 'high' ? t.high : level === 'mid' ? t.mid : t.low;

  const { cx, cy, eyeY, eyeOffset, eyeR, mouth } = getMoodElements(level, size);

  const progress = v / 100;

  // Simple "thrive" scale effect (bigger when healthy)
  const scale = animated ? 0.92 + progress * 0.16 : 1;

  const containerStyle = [
    styles.container,
    {
      width: size,
      height: size,
      transform: [{ scale }],
    },
  ];

  // Background ring + colored progress ring using two circles
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - progress);

  return (
    <View
      style={containerStyle}
      accessible={true}
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ now: Math.round(v), min: 0, max: 100, text: `${Math.round(v)}%` }}
    >
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Background ring */}
        <Circle
          cx={cx}
          cy={cy}
          r={r}
          stroke={t.bg}
          strokeWidth={strokeWidth}
          fill="none"
        />

        {/* Progress ring (thrive amount) */}
        <Circle
          cx={cx}
          cy={cy}
          r={r}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circ}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          // rotate to start from top
          originX={cx}
          originY={cy}
          rotation={-90}
        />

        {/* Mascot face group */}
        <G>
          {/* Simple head fill (soft) */}
          <Circle
            cx={cx}
            cy={cy}
            r={r * 0.72}
            fill={color}
            fillOpacity={0.15}
          />

          {/* Eyes */}
          <Circle cx={cx - eyeOffset} cy={eyeY} r={eyeR} fill={color} />
          <Circle cx={cx + eyeOffset} cy={eyeY} r={eyeR} fill={color} />

          {/* Eyebrows / expression hint for high */}
          {level === 'high' && (
            <>
              <Path
                d={`M ${cx - eyeOffset - eyeR} ${eyeY - eyeR * 1.6} Q ${cx - eyeOffset} ${eyeY - eyeR * 2.1} ${cx - eyeOffset + eyeR} ${eyeY - eyeR * 1.6}`}
                stroke={color}
                strokeWidth={2}
                fill="none"
              />
              <Path
                d={`M ${cx + eyeOffset - eyeR} ${eyeY - eyeR * 1.6} Q ${cx + eyeOffset} ${eyeY - eyeR * 2.1} ${cx + eyeOffset + eyeR} ${eyeY - eyeR * 1.6}`}
                stroke={color}
                strokeWidth={2}
                fill="none"
              />
            </>
          )}

          {/* Mouth */}
          <Path
            d={mouth}
            stroke={color}
            strokeWidth={Math.max(2.5, strokeWidth * 0.35)}
            fill="none"
            strokeLinecap="round"
          />
        </G>
      </Svg>

      {showValue && (
        <View style={[styles.labelWrap, { width: size }]}>
          <View style={[styles.label, { color }]}>{Math.round(v)}%</View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  labelWrap: {
    position: 'absolute',
    bottom: -2,
    alignItems: 'center',
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});

export default Thrivechi;
