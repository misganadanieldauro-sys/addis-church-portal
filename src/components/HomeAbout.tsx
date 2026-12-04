import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Baby,
  BookOpenText,
  Briefcase,
  Broadcast,
  Buildings,
  Calendar,
  CaretDoubleDown,
  Confetti,
  Cross,
  Crown,
  FirstAidKit,
  Guitar,
  HandHeart,
  HandsPraying,
  Heart,
  House,
  MapPin,
  Megaphone,
  MicrophoneStage,
  MusicNotes,
  MusicNotesSimple,
  Quotes,
  ShieldCheck,
  Sparkle,
  Users,
  UsersThree,
} from "@phosphor-icons/react";
import {
  ARTICLES,
  CHURCH,
  EVENTS,
  FAITH_POINTS,
  LEADERS,
  LOGO_URL,
  MINISTRIES,
  SERVICE_TIMES,
} from "../data/churchData";
import type { Ministry, PageKey, Sermon } from "../types";
import MinistryJoinDialog from "./MinistryJoinDialog";
import HeroNameRing from "./HeroNameRing";

const EASE = [0.22, 1, 0.36, 1] as const;

const reveal = {
  initial: { opacity: 0, y: 28, filter: "blur(6px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.65, ease: EASE },
};

// Back-compat alias so any remaining {...fadeUp} spreads keep working.
const fadeUp = reveal;

const staggerParent = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, margin: "-60px" },
  variants: { show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } },
};

const staggerItem = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: EASE } },
};

const iconMap = {
  sunrise: Sparkle,
  children: Users,
  prayer: HandHeart,
  youth: Heart,
  choir: MusicNotes,
  book: Quotes,
} as const;

const ministryIcon: Record<Ministry["icon"], typeof Users> = {
  evangelism: Megaphone,
  followup: ShieldCheck,
  healing: FirstAidKit,
  teaching: BookOpenText,
  prayer: HandsPraying,
  youth: Sparkle,
  children: Baby,
  women: Heart,
  natanim: HandHeart,
  fellowship: House,
  family: UsersThree,
  professionals: Briefcase,
  building: Buildings,
  media: Broadcast,
  choirHa: MusicNotes,
  choirLe: MusicNotesSimple,
  choirShalom: MicrophoneStage,
  kabod: Crown,
  karis: Guitar,
};

function SectionTitle({
  kicker,
  title,
  desc,
}: {
  kicker: string;
  title: string;
  desc?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{ show: { transition: { staggerChildren: 0.1 } } }}
      className="mx-auto max-w-2xl text-center"
    >
      <motion.p
        variants={{
          hidden: { opacity: 0, y: 8, letterSpacing: "0.32em" },
          show: { opacity: 1, y: 0, letterSpacing: "0.2em" },
        }}
        transition={{ duration: 0.5, ease: EASE }}
        className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-700"
      >
        {kicker}
      </motion.p>
      <motion.h2
        variants={{
          hidden: { opacity: 0, y: 24, clipPath: "inset(0 0 100% 0)" },
          show: { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" },
        }}
        transition={{ duration: 0.7, ease: EASE }}
        className="mt-2 font-display text-2xl font-bold leading-snug text-slate-900 sm:text-3xl"
      >
        {title}
      </motion.h2>
      {desc && (
        <motion.p
          variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mt-3 text-sm leading-relaxed text-slate-600"
        >
          {desc}
        </motion.p>
      )}
    </motion.div>
  );
}


const HERO_LOGO_URL =
  "https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/attachments/5d4203a0-9c98-4474-95e2-9727b99c5257/1795099869913_images__1_.webp";

export function HomePage({
  onNavigate,
  onGive,
  onPrayer,
}: {
  onNavigate: (page: PageKey) => void;
  onGive: () => void;
  onPrayer: () => void;
  onPlay: (sermon: Sermon) => void;
}) {
  const reduce = useReducedMotion();

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const motifScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const motifOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.35]);

  const [joinTarget, setJoinTarget] = useState<Ministry | null>(null);

  const joinMinistry = (m: Ministry) => {
    setJoinTarget(m);
  };

  return (
    <div>
      {/* HERO */}
      <section ref={heroRef} className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50 via-[#fdfcf8] to-[#fdfcf8]" />
        <img
          src={LOGO_URL}
          alt=""
          aria-hidden
          className="pointer-events-none absolute -right-24 top-6 h-80 w-80 opacity-[0.06] sm:h-[26rem] sm:w-[26rem]"
        />
        <div className="relative mx-auto flex max-w-7xl flex-col px-4 pb-14 pt-0 lg:grid lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-10 lg:pt-16">
          <motion.div
            {...(reduce ? {} : staggerParent)}
            viewport={{ once: true, margin: "-40px" }}
            className="order-2 lg:order-1 lg:self-center lg:py-4"
          >
            <motion.h1
              variants={staggerItem}
              className="mt-0 font-display text-3xl font-bold leading-[1.35] text-slate-900 sm:text-4xl lg:text-[2.7rem]"
            >
              እንኳን ወደ <span className="text-emerald-800">{CHURCH.name}</span> በደህና መጡ
            </motion.h1>
            <motion.p
              variants={staggerItem}
              className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-[15px]"
            >
              የክርስቶስን ወንጌል ለሁሉም በማድረስ፣ አማኞችን በሕያው የእግዚአብሔር ቃል በማነጽና ለፍሬያማ መንፈሳዊ አገልግሎት ለማብቃት እንተጋለን።
            </motion.p>

            <motion.div
              variants={staggerItem}
              className="mt-6 flex flex-wrap gap-2.5"
            >
              <button
                onClick={() => onNavigate("about")}
                className="flex items-center rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-900 active:scale-95"
              >
                ስለ እኛ
              </button>
              <button
                onClick={() => onNavigate("contact")}
                className="flex items-center rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-stone-50 active:scale-95"
              >
                አድራሻ
              </button>
            </motion.div>

          </motion.div>

          <motion.div
            style={reduce ? undefined : { scale: motifScale, opacity: motifOpacity }}
            className="relative order-1 mb-0 flex min-h-[100svh] flex-col items-center justify-center lg:order-2 lg:mb-0 lg:min-h-0 lg:px-0"
          >
            <div className="relative grid h-[min(82vw,340px)] w-[min(82vw,340px)] place-items-center sm:h-[360px] sm:w-[360px]">
              <HeroNameRing />
              <motion.div
                animate={reduce ? undefined : { opacity: [0.5, 0.9, 0.5], scale: [1, 1.08, 1] }}
                transition={reduce ? undefined : { duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-6 rounded-full bg-emerald-200/40 blur-3xl"
              />
              <motion.div
                animate={reduce ? undefined : { opacity: [0.7, 1, 0.7], rotate: 360 }}
                transition={
                  reduce
                    ? undefined
                    : {
                        rotate: { duration: 26, repeat: Infinity, ease: "linear" },
                        opacity: { duration: 8, repeat: Infinity, ease: "easeInOut" },
                      }
                }
                className="absolute inset-0 rounded-full border-2 border-dashed border-amber-300/70"
              >
                <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fdfcf8] p-1 text-amber-600">
                  <motion.span
                    className="block"
                    animate={reduce ? undefined : { rotate: -360 }}
                    transition={reduce ? undefined : { duration: 26, repeat: Infinity, ease: "linear" }}
                  >
                    <Cross size={18} weight="fill" />
                  </motion.span>
                </span>
                <span className="absolute left-[14.64%] top-[85.36%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fdfcf8] p-1 text-emerald-600">
                  <motion.span
                    className="block"
                    animate={
                      reduce ? undefined : { opacity: [0.4, 1, 0.4], scale: [0.9, 1.1, 0.9], rotate: -360 }
                    }
                    transition={
                      reduce
                        ? undefined
                        : {
                            rotate: { duration: 26, repeat: Infinity, ease: "linear" },
                            opacity: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                            scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                          }
                    }
                  >
                    <Cross size={16} weight="fill" />
                  </motion.span>
                </span>
                <span className="absolute left-[85.36%] top-[85.36%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#fdfcf8] p-1 text-amber-500">
                  <motion.span
                    className="block"
                    animate={
                      reduce ? undefined : { opacity: [0.4, 1, 0.4], scale: [0.9, 1.1, 0.9], rotate: -360 }
                    }
                    transition={
                      reduce
                        ? undefined
                        : {
                            rotate: { duration: 26, repeat: Infinity, ease: "linear" },
                            opacity: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 },
                            scale: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 },
                          }
                    }
                  >
                    <Cross size={16} weight="fill" />
                  </motion.span>
                </span>
              </motion.div>
              <motion.div
                whileHover={reduce ? undefined : { scale: 1.03 }}
                animate={reduce ? undefined : { y: [0, -8, 0], scale: [1, 1.02, 1] }}
                transition={reduce ? undefined : { duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="relative grid place-items-center rounded-full bg-white p-5 shadow-lg ring-1 ring-emerald-100"
              >
                <img
                  src={HERO_LOGO_URL}
                  alt="የቤተክርስቲያኑ ምልክት"
                  loading="eager"
                  className="h-[46vw] max-h-[185px] w-[46vw] max-w-[185px] rounded-full object-contain sm:h-[220px] sm:w-[220px]"
                />
              </motion.div>
            </div>
            <p className="mt-6 hidden max-w-xs text-center text-[13px] font-semibold leading-relaxed tracking-wide text-emerald-800 sm:max-w-sm lg:block">
              “ኢየሱስ ክርስቶስ ትናንትና፥ ዛሬም ለዘላለምም ያው ነው።” · ዕብ 13:8
            </p>
            <div className="pointer-events-none absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 lg:hidden">
              <motion.span
                aria-hidden
                animate={reduce ? undefined : { y: [0, 6, 0], opacity: [0.6, 1, 0.6] }}
                transition={reduce ? undefined : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="text-amber-600"
              >
                                 <CaretDoubleDown size={22} weight="bold" />
               </motion.span>
             </div>
          </motion.div>
        </div>
      </section>

      {/* WELCOME */}
      <section className="mx-auto max-w-7xl px-4 pt-2 pb-2">
        <motion.div
          {...fadeUp}
          className="relative overflow-hidden rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50 via-[#fdfcf8] to-amber-50 p-6 sm:p-9"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-amber-200/40 blur-3xl" />
          <div className="relative grid items-center gap-7 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <h2 className="mt-4 font-display text-2xl font-bold leading-snug text-slate-900 sm:text-3xl">
                እንኳን ወደ ቤተክርስትያናችን በደህና መጡ
              </h2>

              <div className="mt-4 space-y-3 rounded-2xl border border-stone-200 bg-white/85 p-4 sm:p-5">
                <p className="text-sm font-semibold leading-relaxed text-emerald-900">
                  በጌታችን በኢየሱስ ክርስቶስ ስም የተወደዳችሁ ቅዱሳንና ወዳጆች፦
                </p>
                <p className="text-sm font-semibold leading-relaxed text-slate-800">
                  እንኳን ወደ ቤተክርስቲያናችን ይፋዊ ድረ-ገጽ በደህና መጣችሁ!
                </p>
                <p className="text-sm leading-relaxed text-slate-600">
                  ቤተክርስቲያናችን የእግዚአብሔር ፍቅር የሚገለጥባት፣ የእውነት ቃል የሚሰበክባት እና እያንዳንዱ አማኝ በመንፈሳዊ ማንነቱ የሚያድግባት መንፈሳዊ ቤተሰብ ናት። በዚህ ድረ-ገጽ አማካኝነት የቃሉን ትምህርቶች፣ የአምልኮ ፕሮግራሞቻችንን፣ እና ልዩ ልዩ አገልግሎቶቻችንን እንድትከታተሉ በታላቅ ደስታ እንጋብዛችኋለን።
                </p>
                <p className="text-sm leading-relaxed text-slate-600">
                  በሕይወታችሁ ውስጥ እውነተኛ ሰላም፣ ፈውስ እና ትስፋ የሚገኘው በክርስቶስ ኢየሱስ ብቻ ነው። በኅብረታችን መካከል ተገኝታችሁ አብረን እንድናመልክ፣ በመንፈሳዊ ሕይወት አብረን እንድንጠነክር፣ እና ወንጌልን ለሌሎች በማድረስ የእግዚአብሔርን መንግሥት አብረን እንድናሰፋ ሁልጊዜ በራችን ክፍት ነው።
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-stone-200 pt-3">
                  <div className="flex items-center gap-2.5">
                    <div>
                      <p className="text-xs font-bold text-slate-900">ፓስተር አስቻለው ሞላ</p>
                      
                    </div>
                  </div>
                  <p className="text-right text-xs font-semibold text-amber-800">
                    እግዚአብሔር አብዝቶ ይባርካችሁ!
                  </p>
                </div>
              </div>

              <p className="hidden mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
                በጌታችን በኢየሱስ ክርስቶስ ፍቅር ሞቅ ያለ አቀባበል እናደርግልዎታለን። አብረን እንጸልይ፣ ቃሉን እንማር፣
                በጋራ እናገልግል።
              </p>

              <div className="hidden" aria-hidden="true">
                <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                {[
                  {
                    Icon: Sparkle,
                    title: "መንፈሳዊ እድገት",
                    text: "የእግዚአብሔርን ቃል በጥልቀት ማጥናትና በሕይወት መለማመድ።",
                  },
                  {
                    Icon: Heart,
                    title: "የፍቅር ሕብረት",
                    text: "በጸሎትና በእውነተኛ የወንድማማችነት ፍቅር የተሳሰረ ማህበረሰብ።",
                  },
                  {
                    Icon: HandHeart,
                    title: "የተልእኮ አገልግሎት",
                    text: "ፍቅርን በተግባር በማሳየት የተቸገሩትን መደገፍና ወንጌልን ማድረስ።",
                  },
                ].map(({ Icon, title, text }, i) => (
                  <motion.div
                    key={title}
                    {...fadeUp}
                    transition={{ ...fadeUp.transition, delay: 0.08 + i * 0.06 }}
                    className="rounded-2xl border border-stone-200 bg-white/90 p-3.5 transition hover:border-emerald-300 hover:shadow-sm"
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-800">
                      <Icon size={17} weight="bold" />
                    </span>
                    <p className="mt-2 text-xs font-bold text-slate-900">{title}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{text}</p>
                  </motion.div>
                ))}
              </div>
              </div>

              
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative hidden lg:block"
            >
              <div className="pointer-events-none absolute -inset-2 rounded-[1.75rem] bg-gradient-to-br from-emerald-200/50 to-amber-200/40 blur" />
              <img
                src="https://dala-prod-public-storage.s3.eu-west-1.amazonaws.com/attachments/5d4203a0-9c98-4474-95e2-9727b99c5257/1796390851802_Gemini_Generated_Image_7v4q9i7v4q9i7v4q.webp"
                alt="የቤተክርስትያናችን ህንፃ ውጫዊ እይታ"
                loading="lazy"
                className="relative w-full rounded-2xl border border-emerald-200/70 object-cover shadow-lg"
              />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* SCHEDULE */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <SectionTitle
          kicker="የሳምንቱ መርሃ ግብር"
          title="የአገልግሎት ሰዓታት"
          desc="ሁሉም ሰዓታት በኢትዮጵያ አቆጣጠር ናቸው። የሳምንቱ የጋራ ጉባኤዎች መርሃ ግብር — በሁሉም አገልግሎት ላይ እንኳን በደህና መጡ።"
        />
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_TIMES.map((s, i) => {
            const Icon = iconMap[s.icon];
            return (
              <motion.div
                key={s.id}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.04 }}
                className="group rounded-2xl border border-stone-200 bg-white p-5 transition hover:border-emerald-300 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-800 transition group-hover:bg-emerald-100">
                    <Icon size={18} weight="bold" />
                  </span>
                  <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-800">
                    {s.day}
                  </span>
                </div>
                <h3 className="mt-3 text-sm font-bold text-slate-900">{s.title}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                  <Calendar size={12} /> {s.time}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{s.detail}</p>
                <p className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
                  <MapPin size={11} /> {s.place}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* MINISTRIES */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <SectionTitle
          kicker="አገልግሎቶች"
          title="በአገልግሎት ውስጥ ይሳተፉ"
          desc="እያንዳንዱ ሰው ስጦታውን የሚጠቀምበት ቦታ አለው። ከስድስቱ አገልግሎቶች አንዱን ይምረጡ።"
        />
        <div className="mt-8 grid gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
          {MINISTRIES.map((m, i) => {
            const Icon = ministryIcon[m.icon];
            return (
              <motion.div
                key={m.id}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.04 }}
                role="button"
                tabIndex={0}
                aria-label={`${m.title} — ተቀላቀል`}
                onClick={() => joinMinistry(m)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    joinMinistry(m);
                  }
                }}
                className="group flex cursor-pointer items-start gap-2.5 rounded-2xl border border-stone-200 bg-white p-3.5 transition hover:border-amber-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-700 transition group-hover:bg-amber-100">
                  <Icon size={17} weight="bold" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold leading-snug text-slate-900">{m.title}</h3>
                  <p className="mt-0.5 text-[13px] font-semibold leading-snug text-emerald-800">
                    {m.tagline}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* EVENTS + GIVING */}
      <section className="bg-emerald-950 py-12 text-emerald-50">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 lg:grid-cols-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-300">
              የሚመጡ ፕሮግራሞች
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold">በጋራ የምንገኝባቸው ጊዜያት</h2>
            <ul className="mt-5 space-y-2.5">
              {EVENTS.slice(0, 3).map((e) => (
                <li
                  key={e.id}
                  className="rounded-xl border border-emerald-800 bg-emerald-900/50 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold">{e.title}</p>
                    <span className="shrink-0 rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-200">
                      {e.date}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-emerald-200/70">
                    {e.time} · {e.place}
                  </p>
                </li>
              ))}
            </ul>
            <button
              onClick={() => onNavigate("events")}
              className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200"
            >
              ሁሉንም ፕሮግራሞች <ArrowRight size={12} weight="bold" />
            </button>
          </div>

          <div className="rounded-2xl border border-amber-500/30 bg-emerald-900/40 p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-300">
              መስጠትና ድጋፍ
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold">በፍቅር ይሳተፉ</h2>
            <p className="mt-3 text-xs leading-relaxed text-emerald-100/80">
              አስራትዎን፣ በኩራትዎንና ልዩ መዋጮዎን በኢትዮጵያ ንግድ ባንክ ወይም በቴሌብር በቀላሉ ማስተላለፍ
              ይችላሉ። ሁሉም የባንክ መረጃዎች በአንድ ጠቅታ ይቀዳሉ።
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                onClick={onGive}
                className="flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-emerald-950 transition hover:bg-amber-400 active:scale-95"
              >
                <HandHeart size={15} weight="fill" /> የመስጠት መመሪያ
              </button>
              <button
                onClick={onPrayer}
                className="flex items-center gap-2 rounded-xl border border-emerald-700 px-4 py-2.5 text-xs font-semibold text-emerald-50 transition hover:bg-emerald-900"
              >
                <Heart size={14} weight="fill" /> ጸሎት ይጠይቁ
              </button>
            </div>
            <p className="mt-4 border-t border-emerald-800 pt-3 text-[11px] text-emerald-200/60">
              {CHURCH.verseRef} · “{CHURCH.verse}”
            </p>
          </div>
        </div>
      </section>
      <MinistryJoinDialog
        ministry={joinTarget}
        onClose={() => setJoinTarget(null)}
      />
    </div>
  );
}

export function AboutPage({ onPrayer }: { onPrayer: () => void }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="grid items-center gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative grid place-items-center rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-amber-50 p-10"
        >
          <img src={LOGO_URL} alt={`${CHURCH.name} አርማ`} className="h-52 w-52 object-contain" />
          <p className="mt-4 text-center font-display text-sm font-bold text-emerald-900">
            {CHURCH.name}
          </p>
          <p className="text-[11px] text-emerald-800/70">{CHURCH.latin}</p>
        </motion.div>

        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-700">
            ስለ እኛ
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold leading-snug text-slate-900 sm:text-3xl">
            ከ{CHURCH.founded} ጀምሮ በመካኒሳ የሚገኝ የእምነት ቤት
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            {CHURCH.name} በመካኒሳ አካባቢ የሚኖሩ ቤተሰቦችን በቃሉ ለማገልገል የተመሠረተ ሙሉ ወንጌል
            ቤተክርስትያን ነው። ህፃናትን፣ ወጣቶችን፣ እናቶችንና አባቶችን በአንድ የፍቅር ቤተሰብ ውስጥ
            በማሰባሰብ በጸሎት፣ በትምህርትና በአገልግሎት እናድጋለን።
          </p>

          <div className="mt-6 grid grid-cols-3 gap-2.5">
            {[
              { k: "36+", v: "ዓመታት አገልግሎት" },
              { k: "1,400+", v: "የጉባኤ አባላት" },
              { k: "6", v: "የአገልግሎት ክፍሎች" },
            ].map((s) => (
              <div key={s.v} className="rounded-2xl border border-stone-200 bg-white p-3 text-center">
                <p className="font-display text-xl font-bold text-emerald-800">{s.k}</p>
                <p className="mt-0.5 text-[10px] text-slate-500">{s.v}</p>
              </div>
            ))}
          </div>

          <button
            onClick={onPrayer}
            className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900 active:scale-95"
          >
            <Heart size={16} weight="fill" /> የጸሎት ጥያቄ ይላኩ
          </button>
        </div>
      </div>

      <div className="mt-14">
        <SectionTitle kicker="እምነታችን" title="ስድስቱ የእምነት መሠረቶች" />
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {FAITH_POINTS.map((f, i) => (
            <motion.div
              key={f.id}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.04 }}
              className="rounded-2xl border border-stone-200 bg-white p-5"
            >
              <p className="text-[11px] font-bold text-amber-700">{f.verse}</p>
              <h3 className="mt-1.5 text-sm font-bold text-slate-900">{f.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <SectionTitle kicker="መሪዎች" title="የአገልግሎት ባልደረቦች" />
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {LEADERS.map((l, i) => (
            <motion.div
              key={l.id}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.04 }}
              className="flex gap-3 rounded-2xl border border-stone-200 bg-white p-4"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-emerald-50 font-display text-sm font-bold text-emerald-800">
                {l.initials}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-900">{l.name}</p>
                <p className="text-[11px] font-semibold text-amber-700">{l.role}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{l.bio}</p>
                <p className="mt-1 text-[10px] text-slate-400">ከ{l.since} ጀምሮ</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <SectionTitle kicker="መንፈሳዊ ጽሑፎች" title="ለማንበብ" />
        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {ARTICLES.map((a) => (
            <article key={a.id} className="rounded-2xl border border-stone-200 bg-white p-5">
              <h3 className="font-display text-sm font-bold text-slate-900">{a.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{a.excerpt}</p>
              <p className="mt-3 text-[10px] text-slate-400">
                {a.author} · {a.minutes} ደቂቃ ንባብ
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}