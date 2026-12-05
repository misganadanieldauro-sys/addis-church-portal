import { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Calendar,
  Envelope,
  Phone,
  Quotes,
  Sparkle,
  UsersThree,
} from "@phosphor-icons/react";
import { FULL_TIME_MINISTERS } from "../data/churchData";
import type { FullTimeMinister } from "../types";

interface Props {
  onPrayer: () => void;
}

export default function MinisterDirectory({ onPrayer }: Props) {
  const reduce = useReducedMotion();

  const departments = useMemo(
    () => ["ሁሉም", ...Array.from(new Set(FULL_TIME_MINISTERS.map((m) => m.department)))],
    [],
  );
  const [active, setActive] = useState(departments[0]);
  const shown = useMemo(
    () =>
      active === "ሁሉም"
        ? FULL_TIME_MINISTERS
        : FULL_TIME_MINISTERS.filter((m) => m.department === active),
    [active],
  );

  const deptCount = (d: string) =>
    d === "ሁሉም"
      ? FULL_TIME_MINISTERS.length
      : FULL_TIME_MINISTERS.filter((m) => m.department === d).length;

  return (
    <section className="mx-auto max-w-7xl px-4 pt-12 pb-4">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="text-[13px] font-semibold tracking-wide text-amber-700">
            ኤፌሶን 4፥11 — አንዳንዶችን ፓስተሮችና መምህራን…
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            የአገልግሎት ክፍሎች
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            በአገልግሎት ክፍል የተለያዩ የአገልጋዮች ዝርዝር እነሆ።
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 self-center rounded-full border border-stone-200 bg-white px-3 py-1.5 text-[13px] font-medium text-slate-500 sm:self-auto">
          <UsersThree size={14} className="text-emerald-700" /> {shown.length} አገልጋዮች
        </span>
      </div>

      {/* Filter tabs */}
      <div className="relative mt-5 -mx-4 sm:mx-0">
        <div
          role="tablist"
          aria-label="የአገልግሎት ክፍሎች"
          className="flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 pb-1 motion-safe:scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
        >
          {departments.map((d) => (
            <button
              key={d}
              role="tab"
              aria-selected={active === d}
              onClick={(event) => {
                setActive(d);
                event.currentTarget.scrollIntoView({
                  behavior: reduce ? "auto" : "smooth",
                  inline: "center",
                  block: "nearest",
                });
              }}
              className={`relative inline-flex min-h-[44px] shrink-0 snap-center items-center justify-center rounded-full px-4 text-[13px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600/50 ${
                active === d
                  ? "text-white"
                  : "border border-stone-200 bg-white text-slate-600 hover:border-emerald-300 hover:text-emerald-800"
              }`}
            >
              {active === d && (
                <motion.span
                  layoutId="dept-pill"
                  className="absolute inset-0 rounded-full bg-emerald-800 shadow-sm"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">
                {d} · {deptCount(d)}
              </span>
            </button>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-[#fdfcf8] to-transparent sm:hidden" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-[#fdfcf8] to-transparent sm:hidden" />
      </div>

      {/* Photo card grid */}
      <motion.div
        layout={!reduce}
        className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {shown.map((m, i) => (
            <MinisterCard
              key={m.id}
              minister={m}
              index={i}
              reduce={!!reduce}
              onPrayer={onPrayer}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty state */}
      {shown.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
          <UsersThree size={28} className="mx-auto text-stone-400" />
          <p className="mt-3 text-sm font-semibold text-slate-700">
            በዚህ ክፍል አገልጋይ የለም።
          </p>
          <button
            onClick={() => setActive(departments[0])}
            className="mt-3 text-sm font-semibold text-emerald-800 underline"
          >
            ሁሉንም አገልጋዮች አሳይ
          </button>
        </div>
      )}
    </section>
  );
}

/* ─── Individual card ─────────────────────────────────────────────────── */

function MinisterCard({
  minister: m,
  index,
  reduce,
  onPrayer,
}: {
  minister: FullTimeMinister;
  index: number;
  reduce: boolean;
  onPrayer: () => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.article
      layout={!reduce}
      initial={reduce ? undefined : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: "easeOut", delay: index * 0.04 }}
      whileHover={reduce ? undefined : { y: -6 }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:border-emerald-200 hover:shadow-md"
    >
      {/* Photo area */}
      <div className="relative aspect-[4/5] overflow-hidden">
        {!imgError ? (
          <img
            src={m.photo}
            alt={m.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-800 to-emerald-600">
            <span className="font-display text-3xl font-bold text-amber-200">
              {m.initials}
            </span>
          </div>
        )}
        {/* Gradient scrim */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-emerald-950/85 via-emerald-950/25 to-transparent" />
        {/* Overlay text */}
        <div className="absolute inset-x-0 bottom-0 p-4">
          <h3 className="font-display text-lg font-bold text-white drop-shadow-sm">
            {m.name}
          </h3>
          <p className="mt-0.5 text-[13px] font-semibold text-amber-300">{m.role}</p>
          <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-amber-50/90 px-2 py-0.5 text-[13px] font-semibold text-amber-900">
            <Sparkle size={11} weight="fill" /> {m.department}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm leading-relaxed text-slate-600">{m.bio}</p>

        {/* Verse */}
        <p className="mt-3 flex items-start gap-1.5 rounded-lg bg-stone-50 px-3 py-2 text-[13px] italic leading-relaxed text-stone-600">
          <Quotes size={13} weight="fill" className="mt-0.5 shrink-0 text-amber-600" />
          {m.verse}
        </p>

        {/* Meta */}
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Calendar size={13} className="text-amber-600" /> {m.since}
          </span>
          <span className="inline-flex items-center gap-1">
            <Phone size={13} className="text-emerald-700" /> {m.phone}
          </span>
        </div>

        {/* Actions */}
        <div className="mt-4 flex gap-2 pt-1">
          <button
            onClick={onPrayer}
            className="flex-1 rounded-lg bg-emerald-800 px-3 py-2 text-[13px] font-semibold text-white transition hover:bg-emerald-900 active:scale-95"
          >
            በጸሎት አስብ
          </button>
          <a
            href={`mailto:${m.email}`}
            className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-stone-200 px-3 py-2 text-[13px] font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-800"
          >
            <Envelope size={13} /> ያግኙ
          </a>
        </div>
      </div>
    </motion.article>
  );
}