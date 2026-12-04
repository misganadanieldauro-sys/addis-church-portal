import { motion, useReducedMotion } from "framer-motion";

/**
 * Quiet full-width scripture band placed between the growth/giving section
 * and the footer on the home page. Matches the existing emerald/amber/stone
 * design system — no new palette, fonts, or layout language.
 */
export default function ScriptureDivider() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-label="የቅዱስ መጽሐፍ ክፍል"
      className="flex items-center justify-center border-y border-stone-200 bg-[#fdfcf8] px-5 py-12 sm:px-8 sm:py-16"
    >
      <motion.div
        initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto flex w-full max-w-3xl flex-col items-center text-center"
      >
        <span className="flex items-center gap-3" aria-hidden="true">
          <span className="h-px w-10 bg-amber-500/70 sm:w-14" />
          <span className="h-1.5 w-1.5 rotate-45 bg-amber-500" />
          <span className="h-px w-10 bg-amber-500/70 sm:w-14" />
        </span>

        <p className="mt-5 font-display text-xl font-bold leading-relaxed text-emerald-950 sm:text-2xl lg:text-[28px]">
          ኢየሱስ ክርስቶስ ትናንትና፥ ዛሬም ለዘላለምም ያው ነው።
        </p>

        <p className="mt-3 text-[13px] font-semibold uppercase tracking-[0.2em] text-amber-700">
          ዕብ 13:8
        </p>

        <span className="mt-5 flex items-center gap-3" aria-hidden="true">
          <span className="h-px w-10 bg-amber-500/70 sm:w-14" />
          <span className="h-1.5 w-1.5 rotate-45 bg-amber-500" />
          <span className="h-px w-10 bg-amber-500/70 sm:w-14" />
        </span>
      </motion.div>
    </section>
  );
}