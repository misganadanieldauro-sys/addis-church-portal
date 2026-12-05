import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cross } from "@phosphor-icons/react";
import HeroNameRing from "./HeroNameRing";

/**
 * Animated church-logo motif shared by the homepage hero and the
 * full-time ministers hero: rotating dashed amber ring, three orbiting
 * cross badges, soft glow and a floating white logo medallion.
 */
export const HERO_LOGO_URL =
  "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/attachments/5d4203a0-9c98-4474-95e2-9727b99c5257/1795099869913_images__1_.webp";

interface Props {
  /** Background class for the three orbiting cross badges. */
  badgeBg?: string;
  /** Fill color of the rotating ring text. */
  ringTextFill?: string;
  /** Optional text that revolves around the logo (defaults to the church name). */
  ringText?: string;
  /** Alt text for the logo medallion. */
  logoAlt?: string;
  /**
   * Opt-in replacement for the three orbiting cross badges: expect exactly
   * three portraits (top, bottom-left, bottom-right). When omitted or shorter
   * than three entries the original cross badges render unchanged.
   */
  orbitAvatars?: { src: string; alt: string }[];
  /**
   * When true, the ring rotation, the three badge counter-rotations and their
   * pulse are frozen on viewports narrower than 1024px, so the avatars sit
   * still at top / bottom-left / bottom-right. Desktop stays unchanged.
   */
  staticOrbitOnMobile?: boolean;
  /**
   * When true, all orbit badges (avatars and crosses) are hidden below the
   * 1024px breakpoint, leaving only the dashed ring, revolving text, glow and
   * floating medallion. Desktop is unchanged.
   */
  hideAvatarsOnMobile?: boolean;
}

export default function HeroLogoMotif({
  badgeBg = "bg-[#fdfcf8]",
  ringTextFill = "#065f46",
  ringText,
  logoAlt = "የቤተክርስቲያኑ ምልክት",
  orbitAvatars,
  staticOrbitOnMobile = false,
  hideAvatarsOnMobile = false,
}: Props) {
  const reduce = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window === "undefined" || window.matchMedia("(min-width: 1024px)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => setIsDesktop(event.matches);
    setIsDesktop(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // Reduced-motion users never see orbit motion; pages that opt in with
  // `staticOrbitOnMobile` also freeze it below the 1024px breakpoint.
  const orbitStatic = Boolean(reduce) || (staticOrbitOnMobile && !isDesktop);
  const avatars =
    orbitAvatars && orbitAvatars.length >= 3 && !(hideAvatarsOnMobile && !isDesktop)
      ? orbitAvatars
      : null;
  const badgePad = avatars ? "p-0.5" : "p-1";
  // When opted in and below the desktop breakpoint, drop every orbit badge
  // entirely (avatars AND the cross fallback) so the mobile motif stays clean.
  const hideBadges = hideAvatarsOnMobile && !isDesktop;

  const renderBadge = (index: number, size: number) => {
    const avatar = avatars?.[index];
    if (!avatar) return <Cross size={size} weight="fill" />;
    return (
      <img
        src={avatar.src}
        alt={avatar.alt}
        loading="lazy"
        decoding="async"
        width={28}
        height={28}
        className="block h-7 w-7 rounded-full object-cover ring-1 ring-amber-200/70"
      />
    );
  };

  return (
    <div className="relative grid h-[min(82vw,340px)] w-[min(82vw,340px)] place-items-center sm:h-[360px] sm:w-[360px]">
      <HeroNameRing fill={ringTextFill} text={ringText} />

      <motion.div
        aria-hidden
        animate={reduce ? undefined : { opacity: [0.5, 0.9, 0.5], scale: [1, 1.08, 1] }}
        transition={reduce ? undefined : { duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-6 rounded-full bg-emerald-200/40 blur-3xl"
      />

      <motion.div
        animate={orbitStatic ? undefined : { opacity: [0.7, 1, 0.7], rotate: 360 }}
        transition={
          orbitStatic
            ? undefined
            : {
                rotate: { duration: 26, repeat: Infinity, ease: "linear" },
                opacity: { duration: 8, repeat: Infinity, ease: "easeInOut" },
              }
        }
        className="absolute inset-0 rounded-full border-2 border-dashed border-amber-300/70"
      >
        {!hideBadges && (
        <>
        <span
          className={`absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full ${badgeBg} ${badgePad} text-amber-600`}
        >
          <motion.span
            className="block"
            animate={orbitStatic ? undefined : { rotate: -360 }}
            transition={
              orbitStatic ? undefined : { duration: 26, repeat: Infinity, ease: "linear" }
            }
          >
            {renderBadge(0, 18)}
          </motion.span>
        </span>

        <span
          className={`absolute left-[14.64%] top-[85.36%] -translate-x-1/2 -translate-y-1/2 rounded-full ${badgeBg} ${badgePad} text-emerald-600`}
        >
          <motion.span
            className="block"
            animate={
              orbitStatic
                ? undefined
                : { opacity: [0.4, 1, 0.4], scale: [0.9, 1.1, 0.9], rotate: -360 }
            }
            transition={
              orbitStatic
                ? undefined
                : {
                    rotate: { duration: 26, repeat: Infinity, ease: "linear" },
                    opacity: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                    scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                  }
            }
          >
            {renderBadge(1, 16)}
          </motion.span>
        </span>

        <span
          className={`absolute left-[85.36%] top-[85.36%] -translate-x-1/2 -translate-y-1/2 rounded-full ${badgeBg} ${badgePad} text-amber-500`}
        >
          <motion.span
            className="block"
            animate={
              orbitStatic
                ? undefined
                : { opacity: [0.4, 1, 0.4], scale: [0.9, 1.1, 0.9], rotate: -360 }
            }
            transition={
              orbitStatic
                ? undefined
                : {
                    rotate: { duration: 26, repeat: Infinity, ease: "linear" },
                    opacity: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 },
                    scale: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 },
                  }
            }
          >
            {renderBadge(2, 16)}
          </motion.span>
        </span>
        </>
        )}
      </motion.div>

      <motion.div
        whileHover={reduce ? undefined : { scale: 1.03 }}
        animate={reduce ? undefined : { y: [0, -8, 0], scale: [1, 1.02, 1] }}
        transition={reduce ? undefined : { duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="relative grid place-items-center rounded-full bg-white p-5 shadow-lg ring-1 ring-emerald-100"
      >
        <img
          src={HERO_LOGO_URL}
          alt={logoAlt}
          loading="eager"
          className="h-[46vw] max-h-[185px] w-[46vw] max-w-[185px] rounded-full object-contain sm:h-[220px] sm:w-[220px]"
        />
      </motion.div>
    </div>
  );
}