import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle, X } from "@phosphor-icons/react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import type { Ministry } from "../types";

const PHONE_RE = /^(\+251|0)?9\d{8}$/;

export default function MinistryJoinDialog({
  ministry,
  onClose,
}: {
  ministry: Ministry | null;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [nameError, setNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const ministryId = ministry?.id ?? null;

  useEffect(() => {
    if (ministryId === null) return;
    setName("");
    setPhone("");
    setNameError("");
    setPhoneError("");
    setSubmitted(false);
  }, [ministryId]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/[\s-]/g, "");
    let valid = true;

    if (cleanName.length < 2) {
      setNameError("እባክዎ ስምዎን ያስገቡ።");
      valid = false;
    } else {
      setNameError("");
    }

    if (!PHONE_RE.test(cleanPhone)) {
      setPhoneError("እባክዎ ትክክለኛ ስልክ ቁጥር ያስገቡ።");
      valid = false;
    } else {
      setPhoneError("");
    }

    if (!valid) return;
    setSubmitted(true);
  };

  return (
    <Dialog
      open={ministry !== null}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100dvh-2.5rem)] w-full max-w-[calc(100%-2.5rem)] overflow-y-auto overscroll-contain rounded-2xl border-stone-200 bg-white p-5 sm:max-w-md sm:p-6"
      >
        <DialogClose
          className="absolute top-3 right-3 grid h-10 w-10 place-items-center rounded-full text-slate-400 transition-colors hover:bg-stone-100 hover:text-slate-700 focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:outline-none"
          aria-label="ዝጋ"
        >
          <X size={20} />
        </DialogClose>
        {ministry === null ? null : submitted ? (
          <div className="flex flex-col items-center py-2 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald-50 text-emerald-700 sm:h-14 sm:w-14">
              <CheckCircle size={30} weight="fill" />
            </span>
            <DialogHeader className="mt-3 items-center text-center sm:mt-4">
              <DialogTitle className="font-display text-xl font-bold text-slate-900">
                እናመሰግናለን፣ {name.trim()}!
              </DialogTitle>
              <DialogDescription className="text-[15px] leading-relaxed text-slate-600">
                ስለ {ministry.title} አገልግሎት ያሳዩት ፍላጎት በዚህ መሣሪያ ላይ ተመዝግቧል።
              </DialogDescription>
            </DialogHeader>
            <p className="mt-3 rounded-xl border border-emerald-100 bg-emerald-50/60 px-3.5 py-2.5 text-sm leading-relaxed text-emerald-900">
              የአገልግሎቱ መሪ {ministry.lead} ጋር በቀጥታ ለመነጋገር ስልክ ቁጥርዎን{" "}
              <span className="font-semibold">{phone.trim()}</span> ይዘው ያግኙት።
            </p>
            <Button
              type="button"
              onClick={onClose}
              className="mt-5 min-h-11 w-full rounded-xl bg-emerald-800 py-2.5 text-[15px] font-bold text-white hover:bg-emerald-900"
            >
              ዝጋ
            </Button>
          </div>
        ) : (
          <div>
            <DialogHeader>
              <DialogTitle className="pr-8 font-display text-xl font-bold text-slate-900">
                ለመመዝገብ
              </DialogTitle>
              <DialogDescription className="sr-only">
                ስምዎን እና ስልክ ቁጥርዎን ያስገቡ፤ የአገልግሎቱ መሪ {ministry.lead} በቅርቡ ያገኝዎታል።
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3 sm:mt-5 sm:space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="join-ministry" className="text-sm font-semibold text-slate-800">
                  አገልግሎት
                </Label>
                <Input
                  id="join-ministry"
                  name="ministry"
                  value={ministry.title}
                  readOnly
                  aria-readonly="true"
                  tabIndex={-1}
                  className="h-11 cursor-default rounded-xl bg-stone-50 text-base text-slate-700 focus-visible:ring-0"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="join-name" className="text-sm font-semibold text-slate-800">
                  ሙሉ ስም
                </Label>
                <Input
                  id="join-name"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="ለምሳሌ፦ አበበ ከበደ"
                  aria-invalid={nameError ? true : undefined}
                  aria-describedby={nameError ? "join-name-error" : undefined}
                  className="h-11 rounded-xl text-base"
                />
                {nameError && (
                  <p id="join-name-error" className="text-[13px] font-medium text-red-600">
                    {nameError}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="join-phone" className="text-sm font-semibold text-slate-800">
                  ስልክ ቁጥር
                </Label>
                <Input
                  id="join-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09XXXXXXXX"
                  aria-invalid={phoneError ? true : undefined}
                  aria-describedby={phoneError ? "join-phone-error" : undefined}
                  className="h-11 rounded-xl text-base"
                />
                {phoneError && (
                  <p id="join-phone-error" className="text-[13px] font-medium text-red-600">
                    {phoneError}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="min-h-11 w-full rounded-xl bg-emerald-800 py-2.5 text-[15px] font-bold text-white hover:bg-emerald-900"
              >
                ላክ
              </Button>
              <p className="text-center text-[13px] leading-relaxed text-slate-500">
                መረጃው በዚህ መሣሪያ ላይ ብቻ ይቀመጣል፤ ወደ ርቀት አገልጋይ አይላክም።
              </p>
            </form>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}