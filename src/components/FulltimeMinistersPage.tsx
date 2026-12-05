import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Books,
  Calendar,
  CaretDoubleDown,
  CheckCircle,
  Clock,
  HandHeart,
  Heart,
  MapPin,
  Megaphone,
  MusicNotes,
  ShieldCheck,
} from "@phosphor-icons/react";
import { FULL_TIME_MINISTERS } from "../data/churchData";
import type { PageKey } from "../types";
import HeroLogoMotif from "./HeroLogoMotif";
import MinisterDirectory from "./MinisterDirectory";
import avatarFemale from "../assets/avatar-female.svg";
import avatarMale from "../assets/avatar-male.svg";

interface Props {
  onNavigate: (page: PageKey) => void;
  onGive: () => void;
  onPrayer: () => void;
}

const CALLING_POINTS = [
  {
    icon: Books,
    title: "የቃሉ አገልግሎት",
    text: "በስብከት፣ በትምህርትና በመጽሐፍ ቅዱስ ጥናት ማዕከል የሚደረግ የቀን ሙሉ አገልግሎት።",
  },
  {
    icon: HandHeart,
    title: "የእረኝነት እንክብካቤ",
    text: "ለቤተሰቦች፣ ለታመሙና ለተቸገሩ አባላት የሚደረግ የጸሎትና የጉብኝት አገልግሎት።",
  },
  {
    icon: Megaphone,
    title: "የወንጌል ስርጭት",
    text: "በሰፈር፣ በትምህርት ቤትና በማህበረሰብ ውስጥ ወንጌልን ማድረስና አዳዲስ አማኞችን ማጸናት።",
  },
  {
    icon: ShieldCheck,
    title: "የመሪነት ስልጠና",
    text: "አዳዲስ አገልጋዮችን ማሰልጠንና የአገልግሎት ቡድኖችን ማስተባበር።",
  },
];

export default function FulltimeMinistersPage({ onNavigate, onGive, onPrayer }: Props) {
  const deptCount = new Set(FULL_TIME_MINISTERS.map((m) => m.department)).size;
  const reduce = useReducedMotion();

  return (
    <div className="bg-[#fdfcf8]">
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-stone-200 bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-950 text-emerald-50">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 left-0 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="relative mx-auto flex max-w-7xl flex-col px-4 pb-14 pt-0 lg:grid lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10 lg:py-20">
          <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.05 }}
            className="mx-auto mt-10 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-5xl lg:mx-0 lg:mt-5"
          >
            ሙሉ ጊዜ አገልጋዮች
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.12 }}
            className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-emerald-100/80 sm:text-base lg:mx-0"
          >
            ቤተክርስቲያናችን ከእግዚአብሔር ጋር በጥልቅ ቅርርብ የተመሠረተች ናት፤ ሙሉ ጊዜ አገልጋዮቿም ሕይወታቸውን ለጸሎትና ለቃሉ ሰጥተው ምዕመናንን በፍቅር ለማገልገል ራሳቸውን የቀደሱ ናቸው። እያንዳንዱ አገልጋይ ከእግዚአብሔር ጋር በዕለት ተዕለት ኅብረት እየተመላለሰ፣ ማኅበረሰቡን በጸሎት፣ በምክርና በእረኝነት ለመንከባከብ ሙሉ ጊዜውን የሰጠ ነው።
          </motion.p>
          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-3 lg:mx-0">
            {[
              { k: `${FULL_TIME_MINISTERS.length}`, v: "ሙሉ ጊዜ አገልጋዮች" },
              { k: `${deptCount}`, v: "የአገልግሎት ክፍሎች" },
            ].map((s) => (
              <div
                key={s.v}
                className="rounded-xl border border-emerald-800/70 bg-emerald-900/40 px-3 py-3 text-center"
              >
                <p className="font-display text-xl font-bold text-amber-300">{s.k}</p>
                <p className="mt-0.5 text-[11px] text-emerald-200/70">{s.v}</p>
              </div>
            ))}
          </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: reduce ? 0 : 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="relative order-1 mx-auto flex min-h-[100svh] w-full max-w-sm flex-col items-center justify-center lg:order-2 lg:min-h-0 lg:max-w-none"
          >
            <div className="pointer-events-none absolute -inset-6 hidden rounded-full bg-amber-400/10 blur-3xl lg:block" />
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-full bg-amber-400/10 blur-3xl lg:hidden"
              animate={
                reduce
                  ? undefined
                  : { opacity: [0.45, 1, 0.45], scale: [0.96, 1.06, 0.96] }
              }
              transition={
                reduce
                  ? undefined
                  : { duration: 4, repeat: Infinity, ease: "easeInOut" }
              }
            />
            <HeroLogoMotif
              staticOrbitOnMobile
              hideAvatarsOnMobile
              badgeBg="bg-emerald-950"
              ringTextFill="#a7f3d0"
              ringText="ሙሉ ጊዜ አገልጋዮች"
              orbitAvatars={[
                {
                  src: avatarFemale,
                  alt: "የሴት አገልጋይ ምስል",
                },
                {
                  src: avatarMale,
                  alt: "የወንድ አገልጋይ ምስል",
                },
                {
                  src: avatarFemale,
                  alt: "የሴት አገልጋይ ምስል",
                },
              ]}
            />
            <div className="pointer-events-none absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 lg:hidden">
              <motion.span
                aria-hidden
                animate={reduce ? undefined : { y: [0, 6, 0], opacity: [0.6, 1, 0.6] }}
                transition={
                  reduce ? undefined : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
                }
                className="block text-amber-300"
              >
                <CaretDoubleDown size={22} weight="bold" />
              </motion.span>
            </div>
          </motion.div>
        </div>
      </section>
      {/* ── Minister directory ─────────────────────────────────── */}
      <MinisterDirectory onPrayer={onPrayer} />

      {/* ── What is full-time ministry ──────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm sm:p-9">
          <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:items-center sm:gap-2 sm:text-left">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-50 text-emerald-800">
              <Books size={17} weight="bold" />
            </span>
            <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
              የሙሉ ጊዜ አገልግሎት ምንድን ነው?
            </h2>
          </div>
          <p className="mx-auto mt-3 max-w-3xl text-center text-sm leading-relaxed text-slate-600 sm:mx-0 sm:text-left">
            የሙሉ ጊዜ አገልግሎት ማለት ጊዜያቸውንና ሃይላቸውን ሙሉ በሙሉ ለቤተክርስቲያኗ
            መንፈሳዊ ስራ የሰጡ የተቀደሱ አገልጋዮች ናቸው — በቃሉ፣ በጸሎት፣ በእረኝነትና በወንጌል
            ስርጭት ያገለግላሉ። እነሱ የሚሰሩት ስራ የተለያየ ቢሆንም ግባቸው አንድ ነው፦
            ሰዎች ክርስቶስን እንዲያውቁና በእምነት እንዲያድጉ ማገዝ።
          </p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {CALLING_POINTS.map((p) => (
              <div
                key={p.title}
                className="flex flex-col items-center gap-3 rounded-xl border border-stone-100 bg-[#fdfcf8] p-4 text-center sm:flex-row sm:items-start sm:gap-3 sm:text-left"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-amber-100 text-amber-800">
                  <p.icon size={16} weight="bold" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{p.title}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Support banner ─────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <div className="relative overflow-hidden rounded-3xl bg-emerald-950 p-7 text-emerald-50 sm:p-10">
          <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-amber-400/15 blur-3xl" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                አገልጋዮችን በጸሎትና በስጦታ ደግፉ
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-emerald-100/80">
                ሙሉ ጊዜ አገልጋዮች በጸሎታችሁና በስጦታችሁ ይበረታታሉ። ጸሎታችሁን አቅርቡ፤ ለአገልግሎቱ
                ደግሞ አስተዋጽኦ ያድርጉ።
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[11px] text-emerald-100/70">
                {[
                  "የጸሎት ስምምነት",
                  "የስጦታ ድጋፍ",
                  "የአገልግሎት ተሳትፎ",
                ].map((t) => (
                  <li key={t} className="inline-flex items-center gap-1.5">
                    <CheckCircle size={13} weight="fill" className="text-amber-300" /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col">
              <button
                onClick={onPrayer}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-emerald-950 shadow-sm transition hover:bg-amber-400 active:scale-95"
              >
                <Heart size={15} weight="fill" /> ጸሎቴን አቅርብ
              </button>
              <button
                onClick={onGive}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-700 bg-emerald-900/60 px-6 py-3 text-sm font-semibold text-emerald-50 transition hover:bg-emerald-800 active:scale-95"
              >
                <HandHeart size={15} weight="bold" /> መስጠትና ድጋፍ
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Quick links ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { key: "sermons" as PageKey, label: "ስብከቶችን ያዳምጡ", icon: MusicNotes },
            { key: "events" as PageKey, label: "ፕሮግራሞችን ይመልከቱ", icon: Calendar },
            { key: "about" as PageKey, label: "ስለ እኛ ይወቁ", icon: Clock },
            { key: "contact" as PageKey, label: "አድራሻችንን ያግኙ", icon: MapPin },
          ].map((l) => (
            <button
              key={l.key}
              onClick={() => onNavigate(l.key)}
              className="group flex items-center justify-between rounded-xl border border-stone-200 bg-white px-4 py-3.5 text-left text-xs font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-800"
            >
              <span className="inline-flex items-center gap-2">
                <l.icon size={15} className="text-amber-600" /> {l.label}
              </span>
              <ArrowRight
                size={14}
                className="text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-emerald-700"
              />
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}