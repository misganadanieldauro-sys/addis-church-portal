import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Calendar,
  CaretRight,
  Envelope,
  FacebookLogo,
  List,
  MapPin,
  Phone,
  TelegramLogo,
  TiktokLogo,
  X,
  YoutubeLogo,
} from "@phosphor-icons/react";
import { CHURCH, LOGO_URL, NAV_ITEMS, SERVICE_TIMES } from "../data/churchData";
import type { PageKey } from "../types";

interface NavbarProps {
  page: PageKey;
  onNavigate: (page: PageKey) => void;
  onGive: () => void;
  onPrayer: () => void;
}

export function ChurchMark({ size = 44 }: { size?: number }) {
  return (
    <img
      src={LOGO_URL}
      alt={`${CHURCH.name} አርማ`}
      width={size}
      height={size}
      loading="eager"
      className="h-full w-full rounded-full object-contain"
    />
  );
}

export default function Navbar({ page, onNavigate, onGive }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  // Pages whose first screen is owned by the full-height hero motif on mobile:
  // the bar stays out of the way on load and slides in once the visitor scrolls.
  const isFullHero = page === "home" || page === "ministers";

  const [hidden, setHidden] = useState(
    () =>
      isFullHero &&
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 1023px)").matches,
  );

  useEffect(() => {
    if (!isFullHero) {
      setHidden(false);
      return;
    }

    const desktop = window.matchMedia("(min-width: 1024px)");

    const sync = () => {
      if (desktop.matches) {
        setHidden(false);
        return;
      }
      const y = window.scrollY;
      setHidden((prev) => {
        if (y < 48) return true;
        if (y >= 120) return false;
        return prev;
      });
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    desktop.addEventListener("change", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      desktop.removeEventListener("change", sync);
    };
  }, [isFullHero]);

  const barHidden = hidden && !open;

  const go = (key: PageKey) => {
    onNavigate(key);
    setOpen(false);
  };

  return (
    <>
    <motion.header
      animate={
        reduce
          ? { opacity: barHidden ? 0 : 1 }
          : isFullHero
            ? { clipPath: barHidden ? "inset(0 0 100% 100% round 16px)" : "inset(0 0 0% 0% round 0px)", opacity: barHidden ? 0 : 1 }
            : { y: barHidden ? "-110%" : "0%", opacity: 1 }
      }
      transition={{ duration: 0.3, ease: "easeOut" }}
      style={{ pointerEvents: barHidden ? "none" : "auto" }}
      className={`z-50 border-b border-stone-200/80 bg-[#fdfcf8]/90 backdrop-blur-lg ${
        isFullHero ? "fixed inset-x-0 top-0 lg:sticky" : "sticky top-0"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20">
        <button
          onClick={() => go("home")}
          className="flex min-w-0 items-center gap-3 text-left"
          aria-label={CHURCH.name}
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-emerald-200 bg-white p-0.5 shadow-sm sm:h-12 sm:w-12">
            <ChurchMark size={40} />
          </span>
          <span className="hidden min-w-0 sm:block">
            <span className="block truncate font-display text-[15px] font-bold leading-tight text-slate-900 sm:text-base">
              {CHURCH.name}
            </span>
            <span className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-500">
              <MapPin size={11} weight="bold" className="text-amber-600" />
              <span>ጀሞ ሚካኤል</span>
              <span aria-hidden="true" className="relative grid h-2 w-2 shrink-0 place-items-center">
                <span className="absolute inset-0 rounded-full bg-amber-400/30 blur-[1.5px]" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 shadow-[0_0_4px_rgba(217,119,6,0.45)] ring-1 ring-amber-200/70" />
              </span>
              <span>አዲስ አበባ</span>
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => go(item.key)}
              className={`relative rounded-lg px-3 py-2 text-sm font-medium transition ${
                page === item.key
                  ? "text-emerald-800"
                  : "text-slate-600 hover:bg-stone-100 hover:text-slate-900"
              }`}
            >
              {item.label}
              {page === item.key && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-emerald-700"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {isFullHero && !barHidden && !reduce ? (
            <motion.button
              layoutId="mobile-menu-trigger"
              onClick={() => setOpen((v) => !v)}
              aria-label="ምናሌ"
              className="grid h-10 w-10 place-items-center rounded-xl border border-stone-300 text-slate-700 transition hover:bg-stone-100 lg:hidden"
            >
              {open ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
            </motion.button>
          ) : (
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="ምናሌ"
              className="grid h-10 w-10 place-items-center rounded-xl border border-stone-300 text-slate-700 transition hover:bg-stone-100 lg:hidden"
            >
              {open ? <X size={18} weight="bold" /> : <List size={18} weight="bold" />}
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="overflow-hidden border-t border-stone-200 bg-[#fdfcf8] lg:hidden"
          >
            <div className="space-y-1 px-4 py-3">
              <div className="mb-2 flex items-center gap-2.5 border-b border-stone-200 pb-3 sm:hidden">
                <div className="min-w-0">
                  <p className="truncate font-display text-[13px] font-bold leading-tight text-slate-900">
                    {CHURCH.name}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-[13px] text-slate-500">
                    <MapPin size={12} weight="bold" className="text-amber-600" />
                    <span>ጀሞ ሚካኤል</span>
                    <span aria-hidden="true" className="relative grid h-2 w-2 shrink-0 place-items-center">
                      <span className="absolute inset-0 rounded-full bg-amber-400/30 blur-[1.5px]" />
                      <span className="relative h-1.5 w-1.5 rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 shadow-[0_0_4px_rgba(217,119,6,0.45)] ring-1 ring-amber-200/70" />
                    </span>
                    <span>አዲስ አበባ</span>
                  </p>
                </div>
              </div>
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.key}
                  onClick={() => go(item.key)}
                  className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                    page === item.key
                      ? "bg-emerald-50 text-emerald-800"
                      : "text-slate-700 hover:bg-stone-100"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-2">
                <button
                  onClick={() => {
                    setOpen(false);
                    onGive();
                  }}
                  className="w-full rounded-xl border border-amber-300 bg-amber-50 px-3 py-2.5 text-sm font-semibold text-amber-900"
                >
                  መስጠት
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>

    {/* Blended floating hamburger: shown only while the full-screen logo hero owns
        the first viewport (home + ministers, mobile). Transparent fill so it reads
        as part of each hero instead of the cream navbar. Uses shared layoutId for
        seamless morph into the in-bar button. */}
    <AnimatePresence>
      {barHidden && isFullHero && (
        <motion.button
          key="floating-menu"
          layoutId={reduce ? undefined : "mobile-menu-trigger"}
          initial={reduce ? { opacity: 0 } : { opacity: 0.8 }}
          animate={{ opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0 }}
          transition={reduce ? { duration: 0 } : { layout: { duration: 0.3, ease: "easeOut" }, opacity: { duration: 0.15 } }}
          onClick={() => setOpen(true)}
          aria-label="ምናሌ"
          aria-expanded={open}
          className={`fixed right-4 top-4 z-50 grid h-10 w-10 place-items-center rounded-xl border bg-transparent transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70 lg:hidden ${
            page === "ministers"
              ? "border-emerald-100/30 text-emerald-50 hover:bg-emerald-50/10 active:bg-emerald-50/20"
              : "border-emerald-900/20 text-emerald-900 hover:bg-emerald-900/5 active:bg-emerald-900/10"
          }`}
        >
          <List size={18} weight="bold" />
        </motion.button>
      )}
    </AnimatePresence>
    </>
  );
}

export function SiteFooter({
  onNavigate,
}: {
  onNavigate: (page: PageKey) => void;
  onGive: () => void;
  onPrayer: () => void;
}) {
  return (
    <footer className="border-t border-emerald-900/30 bg-emerald-950 text-emerald-50">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-x-5 gap-y-8 px-5 py-10 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-10 sm:px-8 sm:py-12 lg:grid-cols-[repeat(4,minmax(0,1fr))]">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white p-1">
              <ChurchMark size={40} />
            </span>
            <div>
              <p className="font-display text-sm font-bold leading-tight">{CHURCH.name}</p>
            </div>
          </div>
          <div className="mt-4 flex justify-center gap-2 sm:justify-start">
            {[
              { href: CHURCH.socials.youtube, icon: YoutubeLogo, label: "YouTube" },
              { href: CHURCH.socials.telegram, icon: TelegramLogo, label: "Telegram" },
              { href: CHURCH.socials.facebook, icon: FacebookLogo, label: "Facebook" },
              { href: CHURCH.socials.tiktok, icon: TiktokLogo, label: "TikTok" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="grid h-9 w-9 place-items-center rounded-full border border-emerald-800 text-emerald-100 transition hover:bg-emerald-900"
              >
                <s.icon size={16} weight="fill" />
              </a>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <p className="text-[13px] font-bold uppercase tracking-wider text-amber-300">ገጾች</p>
          <ul className="mt-3 grid grid-cols-2 gap-2 sm:block sm:space-y-2.5">
            {NAV_ITEMS.filter((item) => item.key !== "sermons").map((item) => (
              <li key={item.key}>
                <button
                  onClick={() => onNavigate(item.key)}
                  className="flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border border-emerald-900/60 bg-emerald-900/25 px-3 py-2.5 text-left text-sm text-emerald-100/80 transition hover:text-white active:bg-emerald-900/60 sm:min-h-0 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-0"
                >
                  <span className="min-w-0">{item.label}</span>
                  <CaretRight
                    size={12}
                    weight="bold"
                    className="shrink-0 text-amber-300 sm:hidden"
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <p className="text-[13px] font-bold uppercase tracking-wider text-amber-300">የአምልኮ ሰዓታት</p>
          <ul className="mt-3 divide-y divide-emerald-900/50 sm:divide-y-0 sm:space-y-2.5">
            {SERVICE_TIMES.slice(0, 4).map((s) => (
              <li
                key={s.id}
                className="flex items-center justify-between gap-3 py-2.5 text-emerald-100/80 sm:py-0 lg:items-start"
              >
                <span className="flex min-w-0 items-start gap-2">
                  <Calendar size={14} className="mt-0.5 shrink-0 text-amber-300" />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-snug text-emerald-50">
                      {s.day}
                    </span>
                    <span className="block text-[13px] leading-snug">{s.title}</span>
                  </span>
                </span>
                <span className="shrink-0 whitespace-nowrap rounded-md bg-emerald-900/40 px-2 py-1 text-[13px] font-semibold text-amber-200 sm:bg-transparent sm:px-0 sm:py-0 sm:text-emerald-200/70">
                  {s.time}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0">
          <p className="text-[13px] font-bold uppercase tracking-wider text-amber-300">አድራሻችን</p>
          <ul className="mt-3 space-y-2.5 text-sm text-emerald-100/80">
            <li>
              <a
                href={CHURCH.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[44px] items-start gap-3 rounded-lg bg-emerald-900/25 p-3 text-sm leading-relaxed transition hover:text-amber-200 hover:underline sm:min-h-0 sm:rounded-none sm:bg-transparent sm:p-0"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-900/60 text-amber-300 sm:h-4 sm:w-4 sm:bg-transparent">
                  <MapPin size={14} />
                </span>
                ጀሞ ሚካኤል፣ ከመብራቱ ወደ አየር ጤና በሚወስደው መንገድ 400 ሜትር እንደሄዱ በስተቀኝ ያገኙናል
              </a>
            </li>
            <li>
              <a
                href={`tel:${CHURCH.phone}`}
                className="flex min-h-[44px] items-center gap-3 rounded-lg bg-emerald-900/25 p-3 text-sm transition hover:text-amber-200 sm:min-h-0 sm:rounded-none sm:bg-transparent sm:p-0"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-900/60 text-amber-300 sm:h-4 sm:w-4 sm:bg-transparent">
                  <Phone size={14} />
                </span>
                {CHURCH.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CHURCH.email}`}
                className="flex min-h-[44px] items-start gap-3 rounded-lg bg-emerald-900/25 p-3 text-sm transition hover:text-amber-200 sm:min-h-0 sm:rounded-none sm:bg-transparent sm:p-0"
              >
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-900/60 text-amber-300 sm:h-4 sm:w-4 sm:bg-transparent">
                  <Envelope size={14} />
                </span>
                <span className="min-w-0 break-all">{CHURCH.email}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-emerald-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 px-5 py-4 text-center text-[13px] text-emerald-200/70 sm:px-8 sm:py-4">
          <p>
            © {ethiopianYear()} ዓ.ም {CHURCH.name}
          </p>
          <p className="text-emerald-200/60">በሚዲያ ቡድኑ የተዘጋጀ</p>
        </div>
      </div>
    </footer>
  );
}

function ethiopianYear(d = new Date()) {
  const gy = d.getFullYear();
  const ny = new Date(gy, 8, 11);
  if (gy % 4 === 3) ny.setDate(12);
  return d >= ny ? gy - 7 : gy - 8;
}