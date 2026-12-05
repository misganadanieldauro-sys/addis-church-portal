import { motion, useReducedMotion } from "framer-motion";

interface Props {
  className?: string;
}

export default function ClergymanIllustration({ className }: Props) {
  const reduce = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 400 500"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="የቤተክርስቲያን አገልጋይ ምሳሌያዊ ስዕል"
      className={className}
      initial={reduce ? undefined : { opacity: 0, scale: 0.94 }}
      animate={reduce ? undefined : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* ── Background halo ── */}
      <motion.circle
        cx={200}
        cy={240}
        r={140}
        fill="url(#haloGrad)"
        animate={reduce ? undefined : { scale: [1, 1.06, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "200px 240px" }}
      />

      {/* ── Decorative ring ── */}
      <circle
        cx={200}
        cy={240}
        r={155}
        fill="none"
        stroke="#a7f3d0"
        strokeOpacity={0.25}
        strokeWidth={1.5}
        strokeDasharray="6 10"
      />

      {/* ── Sparkles / cross accents ── */}
      {/* Top-left sparkle */}
      <motion.g
        animate={reduce ? undefined : { opacity: [0.4, 1, 0.4], scale: [0.8, 1.1, 0.8] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0 }}
        style={{ transformOrigin: "80px 100px" }}
      >
        <path
          d="M80 92 L82 98 L88 100 L82 102 L80 108 L78 102 L72 100 L78 98 Z"
          fill="#fbbf24"
          opacity={0.9}
        />
      </motion.g>

      {/* Top-right cross accent */}
      <motion.g
        animate={reduce ? undefined : { opacity: [0.3, 1, 0.3], scale: [0.9, 1.15, 0.9] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        style={{ transformOrigin: "320px 120px" }}
      >
        <rect x={318} y={112} width={4} height={16} rx={2} fill="#a7f3d0" opacity={0.8} />
        <rect x={312} y={118} width={16} height={4} rx={2} fill="#a7f3d0" opacity={0.8} />
      </motion.g>

      {/* Bottom-left sparkle */}
      <motion.g
        animate={reduce ? undefined : { opacity: [0.5, 1, 0.5], scale: [0.85, 1.12, 0.85] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
        style={{ transformOrigin: "70px 380px" }}
      >
        <path
          d="M70 373 L72 378 L77 380 L72 382 L70 387 L68 382 L63 380 L68 378 Z"
          fill="#fbbf24"
          opacity={0.7}
        />
      </motion.g>

      {/* Bottom-right dot accent */}
      <motion.circle
        cx={330}
        cy={370}
        r={4}
        fill="#10b981"
        opacity={0.6}
        animate={reduce ? undefined : { opacity: [0.3, 0.8, 0.3], r: [3, 5, 3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* ── Clergyman figure group (breathing bob) ── */}
      <motion.g
        animate={reduce ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Body / torso */}
        <path
          d="M200 210 C200 210 145 230 140 280 L140 420 C140 435 155 445 200 445 C245 445 260 435 260 420 L260 280 C255 230 200 210 200 210 Z"
          fill="#064e3b"
        />

        {/* Shoulders */}
        <path
          d="M140 280 C130 275 115 280 110 300 L110 360 C110 370 120 375 135 370 L140 365 Z"
          fill="#064e3b"
        />
        <path
          d="M260 280 C270 275 285 280 290 300 L290 360 C290 370 280 375 265 370 L260 365 Z"
          fill="#064e3b"
        />

        {/* Stole (amber detail) */}
        <path
          d="M175 230 L170 380 L180 385 L185 235 Z"
          fill="#f59e0b"
          opacity={0.7}
        />
        <path
          d="M225 230 L230 380 L220 385 L215 235 Z"
          fill="#f59e0b"
          opacity={0.7}
        />

        {/* White clerical collar */}
        <rect x={180} y={210} width={40} height={18} rx={4} fill="#ffffff" />
        <rect x={192} y={210} width={16} height={18} rx={2} fill="#f0fdf4" />

        {/* Head */}
        <ellipse cx={200} cy={175} rx={38} ry={42} fill="#d4a574" />

        {/* Hair */}
        <path
          d="M162 165 C162 140 175 130 200 130 C225 130 238 140 238 165 C238 155 230 142 200 142 C170 142 162 155 162 165 Z"
          fill="#1c1917"
        />

        {/* Eyes */}
        <ellipse cx={186} cy={175} rx={4} ry={4.5} fill="#1c1917" />
        <ellipse cx={214} cy={175} rx={4} ry={4.5} fill="#1c1917" />
        {/* Eye highlights */}
        <circle cx={187.5} cy={173.5} r={1.5} fill="#ffffff" opacity={0.8} />
        <circle cx={215.5} cy={173.5} r={1.5} fill="#ffffff" opacity={0.8} />

        {/* Eyebrows */}
        <path d="M179 167 Q186 164 192 167" stroke="#1c1917" strokeWidth={1.5} fill="none" strokeLinecap="round" />
        <path d="M208 167 Q214 164 221 167" stroke="#1c1917" strokeWidth={1.5} fill="none" strokeLinecap="round" />

        {/* Nose */}
        <path d="M200 178 Q198 186 200 188 Q202 186 200 178" fill="#c4956a" opacity={0.6} />

        {/* Gentle smile */}
        <path
          d="M190 195 Q200 202 210 195"
          stroke="#8b5e3c"
          strokeWidth={2}
          fill="none"
          strokeLinecap="round"
        />

        {/* Ears */}
        <ellipse cx={162} cy={178} rx={6} ry={9} fill="#d4a574" />
        <ellipse cx={238} cy={178} rx={6} ry={9} fill="#d4a574" />

        {/* ── Hands ── */}
        {/* Left hand */}
        <path
          d="M155 340 C150 335 148 325 155 320 L170 318 C175 318 178 322 176 328 L172 340 Z"
          fill="#d4a574"
        />
        {/* Right hand */}
        <path
          d="M245 340 C250 335 252 325 245 320 L230 318 C225 318 222 322 224 328 L228 340 Z"
          fill="#d4a574"
        />

        {/* ── Bible (open) ── */}
        {/* Left page */}
        <path
          d="M160 310 C160 300 170 295 200 295 L200 355 C170 355 160 350 160 340 Z"
          fill="#fdfcf8"
          stroke="#e7e5e4"
          strokeWidth={1}
        />
        {/* Right page */}
        <path
          d="M240 310 C240 300 230 295 200 295 L200 355 C230 355 240 350 240 340 Z"
          fill="#fefce8"
          stroke="#e7e5e4"
          strokeWidth={1}
        />
        {/* Bible spine */}
        <line x1={200} y1={295} x2={200} y2={355} stroke="#92400e" strokeWidth={2} />

        {/* Page lines (text suggestion) */}
        <line x1={170} y1={310} x2={195} y2={310} stroke="#d6d3d1" strokeWidth={1} opacity={0.5} />
        <line x1={170} y1={318} x2={195} y2={318} stroke="#d6d3d1" strokeWidth={1} opacity={0.5} />
        <line x1={170} y1={326} x2={195} y2={326} stroke="#d6d3d1" strokeWidth={1} opacity={0.5} />
        <line x1={170} y1={334} x2={190} y2={334} stroke="#d6d3d1" strokeWidth={1} opacity={0.5} />
        <line x1={205} y1={310} x2={230} y2={310} stroke="#d6d3d1" strokeWidth={1} opacity={0.5} />
        <line x1={205} y1={318} x2={230} y2={318} stroke="#d6d3d1" strokeWidth={1} opacity={0.5} />
        <line x1={205} y1={326} x2={230} y2={326} stroke="#d6d3d1" strokeWidth={1} opacity={0.5} />
        <line x1={205} y1={334} x2={225} y2={334} stroke="#d6d3d1" strokeWidth={1} opacity={0.5} />

        {/* Cross on Bible cover (glow shimmer) */}
        <motion.g
          animate={reduce ? undefined : { opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect x={197} y={298} width={6} height={14} rx={2} fill="#fbbf24" />
          <rect x={193} y={302} width={14} height={5} rx={2} fill="#fbbf24" />
        </motion.g>

        {/* Bible glow */}
        <motion.ellipse
          cx={200}
          cy={325}
          rx={50}
          ry={35}
          fill="url(#bibleGlow)"
          animate={reduce ? undefined : { opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.g>

      {/* ── Gradient definitions ── */}
      <defs>
        <radialGradient id="haloGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.15} />
          <stop offset="50%" stopColor="#10b981" stopOpacity={0.08} />
          <stop offset="100%" stopColor="#064e3b" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="bibleGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.4} />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity={0} />
        </radialGradient>
      </defs>
    </motion.svg>
  );
}
