import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { CaretDoubleDown, Cross, X } from "@phosphor-icons/react";
import { CHURCH, LOGO_URL } from "../data/churchData";

/**
 * Mobile-only welcome plaque (logo + church name + verse) that sits above the
 * page content instead of covering it. The hero headline and the church mark
 * stay readable on frame 1; the plaque dissolves as soon as the visitor starts
 * scrolling, so the reveal is driven by scroll intent, not by a loading gate.
 * Shown once per session, never at lg widths, never under reduced motion.
 */
const SEEN_KEY = "mekanisa-intro";

export default function SplashIntro({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();

  const [skip] = useState(() => {
    if (typeof window === "undefined") return true;
    if (window.matchMedia("(min-width: 1024px)").matches) return true;
    try {
      return window.sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      return false;
    }
  });

  const progress = useMotionValue(0);
  const plaqueY = useTransform(progress, [0, 1], [0, 48]);
  const plaqueScale = useTransform(progress, [0, 1], [1, 0.9]);
  const plaqueOpacity = useTransform(progress, [0, 0.65, 1], [1, 0.55, 0]);
  const markScale = useTransform(progress, [0, 1], [1, 1.18]);

  const closed = useRef(false);
  const dismiss = useCallback(() => {
    if (closed.current) return;
    closed.current = true;
    try {
      window.sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* storage unavailable — nothing to persist */
    }
    onDone();
  }, [onDone]);

  useEffect(() => {
    if (skip || reduce) dismiss();
  }, [skip, reduce, dismiss]);

  useEffect(() => {
    if (skip || reduce) return;
    let lastScroll = window.scrollY;
    let travelled = 0;

    const onScroll = () => {
      const now = window.scrollY;
      travelled += Math.max(0, now - lastScroll);
      lastScroll = now;
      progress.set(Math.min(1, travelled / 170));
      if (travelled >= 170) dismiss();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [skip, reduce, progress, dismiss]);

  if (skip || reduce) return null;

  return (
    <motion.div
      initial={{ y: 28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, delay: 1.4, ease: "easeOut" }}
      exit={{ y: 30, opacity: 0, transition: { duration: 0.3, ease: "easeInOut" } }}
      className="pointer-events-none fixed inset-x-3 bottom-3 z-[60] lg:hidden"
    >
      <motion.aside
        style={{ y: plaqueY, scale: plaqueScale, opacity: plaqueOpacity }}
        className="pointer-events-auto mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-stone-200 bg-white/95 p-3 shadow-xl shadow-emerald-950/10 backdrop-blur"
        aria-label={`${CHURCH.name} መግቢያ`}
      >
        <motion.div style={{ scale: markScale }} className="relative grid h-16 w-16 shrink-0 place-items-center">
          <motion.span
            aria-hidden
            animate={{ rotate: 360 }}
            transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-amber-300/80"
          />
          <motion.span
            aria-hidden
            animate={{ opacity: [0.45, 0.85, 0.45], scale: [1, 1.14, 1] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-1 rounded-full bg-emerald-200/60 blur-md"
          />
          <img
            src={LOGO_URL}
            alt={`${CHURCH.name} አርማ`}
            width={56}
            height={56}
            loading="eager"
            className="relative h-14 w-14 rounded-full object-contain"
          />
          <span
            aria-hidden
            className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-[#fdfcf8] text-amber-600 ring-1 ring-amber-200"
          >
            <motion.span
              className="block"
              animate={{ rotate: -360 }}
              transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
            >
              <Cross size={11} weight="fill" />
            </motion.span>
          </span>
        </motion.div>

        <div className="min-w-0 flex-1">
          <p className="font-display text-sm font-bold leading-snug text-slate-900">{CHURCH.name}</p>
          <p className="mt-0.5 text-[13px] text-slate-500">{CHURCH.verseRef}</p>
          <p className="mt-1.5 flex items-center gap-1 text-[13px] font-semibold text-emerald-800">
            <motion.span
              aria-hidden
              className="inline-flex"
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <CaretDoubleDown size={13} weight="bold" />
            </motion.span>
            ለመቀጠል ወደ ታች ይሸብልሉ
          </p>
        </div>

        <button
          type="button"
          onClick={dismiss}
          aria-label="መግቢያውን ዝለል"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-stone-300 text-slate-600 transition hover:bg-stone-100 active:scale-95"
        >
          <X size={14} weight="bold" />
        </button>
      </motion.aside>
    </motion.div>
  );
}