import { useId } from 'react';
import { motion, useReducedMotion, type MotionValue } from 'framer-motion';

interface DrawnPathProps {
  d: string;
  /** 0–1 scroll progress; the path is drawn this far along. */
  progress: MotionValue<number>;
  dashed?: boolean;
  stroke?: string;
  strokeOpacity?: number;
  strokeWidth?: number;
}

/**
 * An SVG path that draws itself as `progress` goes from 0 to 1. A dashed
 * path is revealed through a mask, because animating `pathLength` takes
 * over `stroke-dasharray` and would erase the dash pattern. Place inside
 * an <svg>; under reduced motion the path is simply drawn in full.
 */
export function DrawnPath({
  d,
  progress,
  dashed = false,
  stroke = 'var(--color-primary)',
  strokeOpacity = 0.55,
  strokeWidth = 1.5,
}: DrawnPathProps) {
  const reduce = useReducedMotion();
  const maskId = `draw-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

  if (!dashed) {
    return (
      <motion.path
        d={d}
        stroke={stroke}
        strokeOpacity={strokeOpacity}
        strokeWidth={strokeWidth}
        vectorEffect="non-scaling-stroke"
        fill="none"
        style={reduce ? undefined : { pathLength: progress }}
      />
    );
  }

  return (
    <>
      <mask id={maskId} maskUnits="userSpaceOnUse">
        <motion.path
          d={d}
          stroke="#fff"
          strokeWidth={strokeWidth * 4}
          fill="none"
          style={reduce ? undefined : { pathLength: progress }}
        />
      </mask>
      <path
        d={d}
        stroke={stroke}
        strokeOpacity={strokeOpacity}
        strokeWidth={strokeWidth}
        strokeDasharray="5 6"
        fill="none"
        mask={`url(#${maskId})`}
      />
    </>
  );
}
