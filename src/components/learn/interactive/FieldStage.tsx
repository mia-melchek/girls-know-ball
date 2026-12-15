import { useId } from 'react';

interface FieldDefsProps {
  idPrefix?: string;
}

/**
 * Shared SVG definitions for all Girls Know Ball on-field diagrams:
 * rich mowed green turf, subtle stadium spotlight, burgundy end zones,
 * dimensional player shadows, and vivid yellow-gold route markers.
 */
export function FieldSvgDefs({ idPrefix }: FieldDefsProps) {
  const autoId = useId().replace(/:/g, '');
  const p = idPrefix ?? autoId;

  return (
    <defs>
      <radialGradient id={`${p}-light`} cx="50%" cy="46%" r="60%">
        <stop offset="0%" stopColor="#5C9151" stopOpacity="0.44" />
        <stop offset="68%" stopColor="#3E6B3F" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#213821" stopOpacity="0.62" />
      </radialGradient>

      <linearGradient id={`${p}-ez`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5A1726" />
        <stop offset="50%" stopColor="#6B1E2E" />
        <stop offset="100%" stopColor="#48111D" />
      </linearGradient>

      <radialGradient id={`${p}-ivory-sphere`} cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFFDF9" />
        <stop offset="100%" stopColor="#D7C3AE" />
      </radialGradient>

      <pattern id={`${p}-grain`} width="12" height="12" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="3" r="0.6" fill="#FAF6F0" fillOpacity="0.06" />
        <circle cx="8" cy="9" r="0.6" fill="#182718" fillOpacity="0.15" />
      </pattern>

      <filter id={`${p}-shadow`} x="-35%" y="-35%" width="170%" height="170%">
        <feDropShadow dx="0" dy="3" stdDeviation="2.6" floodColor="#141E14" floodOpacity="0.52" />
      </filter>

      <filter id={`${p}-glow`} x="-45%" y="-45%" width="190%" height="190%">
        <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#FACC15" floodOpacity="0.75" />
      </filter>

      <marker
        id={`${p}-arrow-gold`}
        viewBox="0 0 10 10"
        refX="7"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#FACC15" />
      </marker>

      <marker
        id={`${p}-arrow-white`}
        viewBox="0 0 10 10"
        refX="7"
        refY="5"
        markerWidth="6"
        markerHeight="6"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#F7F1E8" />
      </marker>
    </defs>
  );
}

interface FieldTurfBackdropProps {
  width: number;
  height: number;
  stripes?: number;
  padX?: number;
  padY?: number;
  idPrefix: string;
}

export function FieldTurfBackdrop({
  width,
  height,
  stripes = 8,
  padX = 0,
  padY = 0,
  idPrefix,
}: FieldTurfBackdropProps) {
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;
  const stripeW = innerW / stripes;

  return (
    <g>
      <rect width={width} height={height} fill="#2B492C" />
      {Array.from({ length: stripes }).map((_, i) => (
        <rect
          key={i}
          x={padX + i * stripeW}
          y={padY}
          width={stripeW + 0.5}
          height={innerH}
          fill={i % 2 === 0 ? '#3E6B3F' : '#355D36'}
        />
      ))}
      <rect x={padX} y={padY} width={innerW} height={innerH} fill={`url(#${idPrefix}-grain)`} />
      <rect x={padX} y={padY} width={innerW} height={innerH} fill={`url(#${idPrefix}-light)`} />
    </g>
  );
}

export const FIELD_HIGHLIGHT = {
  gold: '#FACC15',
  goldSoft: 'rgba(250, 204, 21, 0.24)',
  burgundy: '#6B1E2E',
  defenseDark: '#231B19',
  cream: '#F7F1E8',
  terracotta: '#E07A5F',
} as const;
