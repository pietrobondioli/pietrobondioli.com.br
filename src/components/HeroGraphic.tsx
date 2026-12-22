import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import type { MouseEvent } from 'react';

export default function HeroGraphic() {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20, mass: 0.5 });

  const layerBackX = useTransform(smoothX, [-1, 1], [-8, 8]);
  const layerBackY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const layerMidX = useTransform(smoothX, [-1, 1], [6, -6]);
  const layerMidY = useTransform(smoothY, [-1, 1], [5, -5]);
  const layerFrontX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const layerFrontY = useTransform(smoothY, [-1, 1], [-10, 10]);

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative aspect-[4/3] w-full max-w-[340px] select-none overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 360 270" className="h-full w-full" fill="none" aria-hidden="true">
        <defs>
          <pattern id="hero-dot-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.9" fill="var(--border-strong)" opacity="0.55" />
          </pattern>
        </defs>

        <rect width="360" height="270" fill="url(#hero-dot-grid)" />

        {/* Back architectural contour lines */}
        <motion.g
          style={shouldReduceMotion ? {} : { x: layerBackX, y: layerBackY }}
          stroke="var(--border-strong)"
          strokeWidth="1"
          opacity="0.7"
        >
          <path d="M-20 198 C 48 164, 112 224, 180 176 C 248 128, 304 166, 380 112" />
          <path d="M-20 220 C 56 184, 126 244, 198 194 C 268 144, 314 184, 380 138" />
          <path d="M-20 96 C 54 128, 118 62, 190 92 C 254 118, 310 66, 380 86" />
          <path d="M-20 72 C 44 102, 116 34, 192 64 C 256 90, 314 44, 380 58" />
        </motion.g>

        {/* Mid topology graph edges */}
        <motion.g
          style={shouldReduceMotion ? {} : { x: layerMidX, y: layerMidY }}
          stroke="var(--accent)"
          strokeWidth="1.15"
          opacity="0.45"
        >
          <path d="M74 152 L144 96 L224 128 L292 82" />
          <path d="M144 96 L184 184 L224 128" />
          <path d="M74 152 L184 184 L276 196 L224 128" strokeDasharray="4 4" />
        </motion.g>

        {/* Front minimal system nodes */}
        <motion.g style={shouldReduceMotion ? {} : { x: layerFrontX, y: layerFrontY }}>
          <circle
            cx="144"
            cy="96"
            r="18"
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="1"
            opacity="0.9"
          />
          <circle cx="144" cy="96" r="4.5" fill="var(--accent)" />

          <circle
            cx="224"
            cy="128"
            r="11"
            fill="var(--bg)"
            stroke="var(--accent)"
            strokeWidth="1.3"
          />
          <circle cx="224" cy="128" r="3" fill="var(--accent)" />

          <circle cx="74" cy="152" r="5" fill="var(--bg)" stroke="var(--ink)" strokeWidth="1.3" />
          <circle cx="184" cy="184" r="5" fill="var(--bg)" stroke="var(--ink)" strokeWidth="1.3" />
          <circle cx="292" cy="82" r="4.5" fill="var(--accent)" opacity="0.85" />
          <circle
            cx="276"
            cy="196"
            r="4"
            fill="var(--bg)"
            stroke="var(--border-strong)"
            strokeWidth="1.3"
          />
        </motion.g>

        {/* Quiet corner coordinate ticks */}
        <g stroke="var(--muted)" strokeWidth="0.9" opacity="0.45">
          <path d="M16 16h12M16 16v12" />
          <path d="M344 254h-12M344 254v-12" />
        </g>
      </svg>
    </div>
  );
}
