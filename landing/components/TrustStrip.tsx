import { ShieldCheck } from "lucide-react";
import type { Locale } from "../i18n/config";

interface TrustStripProps {
  locale: Locale;
  dict: {
    trust: {
      heading: string;
      subtitle: string;
    };
  };
}

export default function TrustStrip({ locale, dict }: TrustStripProps) {
  const isRTL = locale === "he";

  return (
    <section
      id="trust"
      aria-labelledby="trust-strip-heading"
      dir={isRTL ? "rtl" : "ltr"}
      className="relative isolate overflow-hidden border-y border-[#B8860B]/30 bg-[linear-gradient(110deg,#FFFDF7_0%,#FFF4D8_50%,#FFFDF7_100%)] px-6 py-10 text-center sm:py-12"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 mx-auto h-24 max-w-3xl bg-[#F5C542]/10 blur-3xl"
      />

      <div className="mx-auto flex max-w-5xl flex-col items-center">
        <ShieldCheck
          aria-hidden="true"
          className="h-10 w-10 text-[#B8860B] sm:h-11 sm:w-11"
          strokeWidth={1.5}
        />
        <h2
          id="trust-strip-heading"
          className="mt-3 text-xl font-semibold leading-snug tracking-tight text-[#3D2914] sm:text-2xl md:text-3xl"
        >
          {dict.trust.heading}
        </h2>
        <p className="mt-2 text-sm font-normal leading-relaxed text-[#806537] sm:mt-3 sm:text-base md:text-lg">
          {dict.trust.subtitle}
        </p>
        <div
          aria-hidden="true"
          className="mt-5 h-0.5 w-10 rounded-full bg-[#B8860B]"
        />
      </div>
    </section>
  );
}
