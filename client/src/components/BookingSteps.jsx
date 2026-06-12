import { Building2, BedDouble, ClipboardList, CreditCard, ChevronRight } from "lucide-react";

const steps = [
  {
    icon: Building2,
    title: "Choose Hotel",
    desc: "Browse a refined selection of stays designed for comfort and care.",
    stepNum: "01",
  },
  {
    icon: BedDouble,
    title: "Select Room",
    desc: "Pick the room type that matches your pace, preferences, and ease.",
    stepNum: "02",
  },
  {
    icon: ClipboardList,
    title: "Enter Details",
    desc: "Add essential details—kept simple, clear, and thoughtfully guided.",
    stepNum: "03",
  },
  {
    icon: CreditCard,
    title: "Make Payment",
    desc: "Complete securely and receive instant confirmation with confidence.",
    stepNum: "04",
  },
];

export default function BookingSteps() {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-bg text-text overflow-hidden">
      {/* Soft warm glow (brand brown) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] sm:w-[650px] lg:w-[900px] h-[260px] sm:h-[280px] lg:h-[320px] bg-primary/10 blur-[110px] rounded-full pointer-events-none" />

      {/* Top + bottom fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg via-bg/80 to-bg pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl tracking-[0.12em] text-text uppercase">
            How It Works
          </h2>

          <p className="mt-3 sm:mt-4 text-text/60 uppercase tracking-[0.3em] text-[9px] sm:text-[10px] font-bold">
            Four simple steps, thoughtfully guided
          </p>

          <div className="mx-auto mt-5 sm:mt-6 h-[1px] w-40 sm:w-48 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        </div>

        {/* Steps */}
        <div className="grid gap-5 sm:gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-4 relative">
          {steps.map((s, index) => {
            const Icon = s.icon;

            return (
              <div
                key={s.title}
                className="group relative p-6 sm:p-7 lg:p-8 rounded-2xl border border-border bg-muted/30 backdrop-blur-xl
                           transition-all duration-500 hover:border-primary/35 hover:-translate-y-2 shadow-soft"
              >
                {/* Step number watermark */}
                <span className="absolute top-4 right-5 sm:right-6 text-4xl font-heading font-bold text-text/[0.06] group-hover:text-primary/15 transition-colors duration-500">
                  {s.stepNum}
                </span>

                {/* Icon */}
                <div className="relative mx-auto mb-6 sm:mb-7 lg:mb-8 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center">
                  {/* subtle ring */}
                  <div className="absolute inset-0 rounded-2xl border border-primary/20 scale-110 group-hover:rotate-45 transition-transform duration-700" />

                  <div className="flex h-full w-full items-center justify-center rounded-2xl bg-primary shadow-soft">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-bg" />
                  </div>
                </div>

                {/* Text */}
                <div className="text-center">
                  <h3 className="font-heading text-base sm:text-lg tracking-wide text-text group-hover:text-primary transition-colors uppercase">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 sm:mt-3 text-sm leading-relaxed text-text/65 group-hover:text-text/80 transition-colors font-body">
                    {s.desc}
                  </p>
                </div>

                {/* Desktop connector */}
                {index !== steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-6 -translate-y-1/2 z-20">
                    <ChevronRight className="text-primary/25 h-6 w-6 animate-pulse" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile hint */}
        <div className="mt-10 sm:mt-12 lg:hidden flex items-center justify-center gap-3 opacity-50">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/60" />
          <span className="text-[10px] uppercase tracking-[0.35em] text-text/60">
            Scroll
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/60" />
        </div>

        {/* Bottom line */}
        <div className="mt-12 sm:mt-16 lg:mt-20 flex items-center justify-center gap-4 opacity-40">
          <div className="h-px w-full bg-gradient-to-r from-transparent to-primary/60" />
          <div className="h-2 w-2 rotate-45 border border-primary/60" />
          <div className="h-px w-full bg-gradient-to-l from-transparent to-primary/60" />
        </div>
      </div>
    </section>
  );
}
