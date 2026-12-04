import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bank, CaretDown, Check, Copy, Envelope, HandHeart, Phone, X } from "@phosphor-icons/react";
import { toast } from "sonner";
import { BANK_ACCOUNTS, CHURCH, GIVING_PURPOSES } from "../data/churchData";
import type { PrayerRequest } from "../types";

const PRAYER_KEY = "mekanisa-prayer-requests";

function Shell({
  title,
  subtitle,
  titleClassName,
  onClose,
  children,
}: {
  title: string;
  subtitle?: string;
  titleClassName?: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 640px)");
    setIsDesktop(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Body scroll lock
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);

  // Escape key closes
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleDragEnd = useCallback(
    (_: unknown, info: { offset: { y: number }; velocity: { y: number } }) => {
      if (info.offset.y > 90 || info.velocity.y > 500) onClose();
    },
    [onClose],
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-emerald-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <motion.div
        ref={sheetRef}
        initial={reduce ? { opacity: 0 } : { y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={reduce ? { opacity: 0 } : { y: 80, opacity: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        drag={!isDesktop && !reduce ? "y" : false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.5 }}
        onDragEnd={handleDragEnd}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="flex max-h-[85dvh] w-full flex-col overflow-hidden rounded-t-3xl border border-stone-200 bg-[#fdfcf8] shadow-2xl sm:max-w-2xl sm:rounded-3xl sm:max-h-[85vh]"
      >
        {/* Drag handle — mobile only */}
        <div className="flex shrink-0 justify-center pt-3 pb-1 sm:hidden">
          <div className="h-1 w-10 rounded-full bg-stone-300" />
        </div>

        {/* Sticky header */}
        <div className="shrink-0 border-b border-stone-200/70 px-5 pt-2 pb-3 sm:p-7 sm:pb-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                className={`font-display font-bold leading-snug text-balance text-slate-900 ${
                  titleClassName ?? "text-xl sm:text-2xl"
                }`}
              >
                {title}
              </h2>
              {subtitle ? <p className="mt-1 text-[13px] text-slate-500">{subtitle}</p> : null}
            </div>
            <button
              onClick={onClose}
              aria-label="ዝጋ"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-stone-300 text-slate-500 transition hover:bg-stone-100"
            >
              <X size={18} weight="bold" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-4 sm:px-7 sm:pb-7">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}

function CopyRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success(`${label} ተቀድቷል`);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("መቅዳት አልተቻለም። እባክዎ እራስዎ ይጻፉ።");
    }
  };

  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-stone-200 bg-white px-3 py-3">
      <div className="min-w-0 flex-1">
        <p className="text-[13px] text-slate-500">{label}</p>
        <p className="mt-0.5 break-all font-mono text-base font-semibold leading-snug tracking-wider text-slate-900">
          {value}
        </p>
      </div>
      <button
        onClick={copy}
        aria-label={`${label} ቅዳ`}
        className="flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-3 text-[13px] font-medium text-emerald-800 transition hover:bg-emerald-100 active:scale-95 sm:min-h-0 sm:px-2.5 sm:py-2.5"
      >
        {copied ? <Check size={16} weight="bold" /> : <Copy size={16} weight="bold" />}
        <span className="sm:hidden">{copied ? "ተቀድቷል" : "ቅዳ"}</span>
      </button>
    </div>
  );
}

export function GivingModal({ onClose }: { onClose: () => void }) {
  return (
    <Shell
      title="የባንክ ሂሳብ ቁጥሮች"
      subtitle="አስራትዎን፣ በኩራትዎንና ልዩ መዋጮዎን በቀላሉ ማስተላለፍ ይችላሉ።"
      titleClassName="text-base sm:text-xl"
      onClose={onClose}
    >
      {/* Giving purposes — collapsible on mobile, grid on desktop */}
      <details className="group sm:hidden">
        <summary className="flex cursor-pointer items-center justify-between rounded-xl border border-stone-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-900">
          የመዋጮ ዓይነቶች
          <CaretDown size={16} weight="bold" className="text-slate-400 transition-transform group-open:rotate-180" />
        </summary>
        <div className="mt-2 space-y-2">
          {GIVING_PURPOSES.map((p) => (
            <div key={p.id} className="rounded-xl border border-stone-200 bg-white p-3">
              <div className="flex items-center gap-2">
                <HandHeart size={16} weight="bold" className="text-amber-600" />
                <p className="text-sm font-semibold text-slate-900">{p.title}</p>
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-slate-500">{p.detail}</p>
            </div>
          ))}
        </div>
      </details>

      {/* Desktop: full grid unchanged */}
      <div className="hidden gap-2 sm:grid sm:grid-cols-2">
        {GIVING_PURPOSES.map((p) => (
          <div key={p.id} className="rounded-xl border border-stone-200 bg-white p-3">
            <div className="flex items-center gap-2">
              <HandHeart size={16} weight="bold" className="text-amber-600" />
              <p className="text-sm font-semibold text-slate-900">{p.title}</p>
            </div>
            <p className="mt-1 text-[13px] leading-relaxed text-slate-500">{p.detail}</p>
          </div>
        ))}
      </div>

      {/* Bank accounts */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-4 space-y-2"
      >
        <CopyRow label="የሂሳብ ባለቤት" value={BANK_ACCOUNTS[0].holder} />
        <div className="mt-3 space-y-2">
          {BANK_ACCOUNTS.map((account) => (
            <div
              key={account.number}
              className="rounded-xl border border-stone-200 bg-white p-3"
            >
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-emerald-50 text-emerald-800">
                  <Bank size={16} weight="bold" />
                </span>
                <p className="text-sm font-semibold text-slate-900">{account.bank}</p>
              </div>
              <div className="mt-2">
                <CopyRow label="የሂሳብ ቁጥር" value={account.number} />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </Shell>
  );
}

const PRAYER_TOPICS = [
  "ጤና",
  "ቤተሰብ",
  "ስራ",
  "ትምህርት",
  "መንፈሳዊ እድገት",
  "ሌላ",
];

export function PrayerModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState<PrayerRequest>({
    name: "",
    phone: "",
    topic: PRAYER_TOPICS[0],
    message: "",
  });
  const [privateNote, setPrivateNote] = useState(true);
  const [sending, setSending] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    try {
      const prev = JSON.parse(localStorage.getItem(PRAYER_KEY) ?? "[]") as PrayerRequest[];
      setCount(prev.length);
    } catch {
      setCount(0);
    }
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.name.trim().length < 2) {
      toast.error("እባክዎ ስምዎን ያስገቡ።");
      return;
    }
    if (form.message.trim().length < 10) {
      toast.error("የጸሎት ጥያቄው ቢያንስ 10 ፊደል መሆን አለበት።");
      return;
    }
    setSending(true);
    try {
      const prev = JSON.parse(localStorage.getItem(PRAYER_KEY) ?? "[]") as PrayerRequest[];
      localStorage.setItem(
        PRAYER_KEY,
        JSON.stringify([
          { ...form, private: privateNote, createdAt: new Date().toISOString() },
          ...prev,
        ]),
      );
      setCount(prev.length + 1);
      toast.success("ጸሎትዎ ተመዝግቧል። የጸሎት ቡድናችን ይጸልያል።");
      setForm({ name: "", phone: "", topic: PRAYER_TOPICS[0], message: "" });
      setTimeout(onClose, 700);
    } catch {
      toast.error("መላክ አልተቻለም። እባክዎ እንደገና ይሞክሩ።");
    } finally {
      setSending(false);
    }
  };

  return (
    <Shell
      title="የጸሎት ጥያቄ"
      subtitle="ጥያቄዎን በሚስጥር ይናገሩ። የጸሎት ቡድናችን በየሳምንቱ ይጸልያል።"
      onClose={onClose}
    >
      <form onSubmit={submit} className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium text-slate-600" htmlFor="prayer-name">
              ስም
            </label>
            <input
              id="prayer-name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="ሙሉ ስምዎ"
              className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-600"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600" htmlFor="prayer-phone">
              ስልክ (አማራጭ)
            </label>
            <input
              id="prayer-phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="09xx xxx xxx"
              className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-600"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-slate-600" htmlFor="prayer-topic">
            የጥያቄ ዓይነት
          </label>
          <select
            id="prayer-topic"
            value={form.topic}
            onChange={(e) => setForm({ ...form, topic: e.target.value })}
            className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-600"
          >
            {PRAYER_TOPICS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-medium text-slate-600" htmlFor="prayer-message">
            የጸሎት ጥያቄዎ
          </label>
          <textarea
            id="prayer-message"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            rows={4}
            placeholder="የጸሎት ጥያቄዎን በአማርኛ ይጻፉ..."
            className="mt-1 w-full resize-none rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-emerald-600"
          />
        </div>

        <label className="flex items-center gap-2 text-xs text-slate-600">
          <input
            type="checkbox"
            checked={privateNote}
            onChange={(e) => setPrivateNote(e.target.checked)}
            className="h-4 w-4 rounded border-stone-300 accent-emerald-700"
          />
          ጥያቄዬ ሚስጥራዊ እንዲሆን እፈልጋለሁ
        </label>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-xs text-slate-500">
            <Envelope size={14} /> ወይም {CHURCH.email} ይላኩ
          </p>
          <button
            type="submit"
            disabled={sending}
            className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 active:scale-[0.98] disabled:opacity-60"
          >
            {sending ? "በመላክ ላይ..." : "ጥያቄውን ላክ"}
          </button>
        </div>
        <p className="flex items-center gap-2 text-[11px] text-slate-400">
          <Phone size={12} /> አስቸኳይ ጉዳይ ካለ በቀጥታ {CHURCH.phone} ይደውሉ።
        </p>
        {count > 0 && (
          <p className="rounded-xl bg-emerald-50 px-3 py-2 text-[11px] font-medium text-emerald-800">
            በዚህ መሣሪያ ላይ {count} የጸሎት ጥያቄ ተመዝግቧል።
          </p>
        )}
      </form>
    </Shell>
  );
}

export function ModalHost({
  which,
  onClose,
}: {
  which: "giving" | "prayer" | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {which === "giving" && <GivingModal key="giving" onClose={onClose} />}
      {which === "prayer" && <PrayerModal key="prayer" onClose={onClose} />}
    </AnimatePresence>
  );
}