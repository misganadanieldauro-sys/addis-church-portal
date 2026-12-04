import { motion, useReducedMotion } from "framer-motion";
import { CHURCH } from "../data/churchData";

/**
 * Circular animated text ring: the church name revolves around the hero logo.
 * Mobile/tablet only (`lg:hidden`) — desktop hero stays exactly as before.
 */
const RING_TEXT = `${CHURCH.name} · `;

export default function HeroNameRing() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 lg:hidden"
      animate={reduce ? undefined : { rotate: 360 }}
      transition={reduce ? undefined : { duration: 40, repeat: Infinity, ease: "linear" }}
    >
      <svg viewBox="0 0 340 340" className="h-full w-full overflow-visible">
        <defs>
          <path
            id="hero-name-circle"
            fill="none"
            d="M 170,170 m -142,0 a 142,142 0 1,1 284,0 a 142,142 0 1,1 -284,0"
          />
        </defs>
        <text
          className="font-display"
          fill="#065f46"
          fontSize="15"
          fontWeight="600"
          letterSpacing="0.1em"
        >
          <textPath
            href="#hero-name-circle"
            startOffset="0"
            textLength="886"
            lengthAdjust="spacing"
          >
            {RING_TEXT.repeat(2)}
          </textPath>
        </text>
      </svg>
    </motion.div>
  );
}