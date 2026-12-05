import { motion, useReducedMotion } from "framer-motion";
import { CHURCH } from "../data/churchData";

/**
 * Circular animated text ring: the church name revolves around the hero logo.
 * Mobile/tablet only (`lg:hidden`) — desktop hero stays exactly as before.
 */
const DEFAULT_RING_TEXT = `${CHURCH.name} · `;

/** Repeat «text · » enough times to fill the 886-unit circular path. */
function buildRingText(text: string) {
  const label = `${text} · `;
  const repeats = Math.max(2, Math.ceil(40 / label.length));
  return label.repeat(repeats);
}

export default function HeroNameRing({
  fill = "#065f46",
  text,
}: {
  fill?: string;
  text?: string;
}) {
  const reduce = useReducedMotion();
  const ringText = text ? buildRingText(text) : DEFAULT_RING_TEXT.repeat(2);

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
          fill={fill}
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
            {ringText}
          </textPath>
        </text>
      </svg>
    </motion.div>
  );
}