import {
  Crown,
  ShieldCheck,
  Heart,
  Award,
  ArrowRight,
} from "lucide-react";

const stats = [
  { label: "Years of Excellence", value: "25+" },
  { label: "Luxury Properties", value: "12" },
  { label: "Happy Guests Worldwide", value: "50K+" },
  { label: "Global Recognitions", value: "150+" },
];

export default function AboutUs() {
  const sideImage = "/Copy of ARP09062-HDR copy.jpg";

  const features = [
    {
      icon: <ShieldCheck size={18} />,
      title: "Assured Privacy & Safety",
      desc: "Luxury hospitality crafted with complete security, discretion, and peace of mind.",
    },
    {
      icon: <Heart size={18} />,
      title: "Personalized Guest Experiences",
      desc: "Thoughtful Indian hospitality blended with refined international service excellence.",
    },
  ];

  const values = [
    {
      title: "Timeless Heritage",
      desc: "Inspired by Sanskrit philosophy and India’s enduring traditions of warmth and care.",
    },
    {
      title: "Contemporary Luxury",
      desc: "Minimal architecture, elegant interiors, and elevated comfort for modern travelers.",
    },
    {
      title: "Enduring Promise",
      desc: "A premium hospitality brand designed to transcend generations and global borders.",
    },
  ];

  return (
    <section
      id="about"
      className="relative bg-bg text-text py-20 md:py-28 lg:py-36 overflow-hidden font-body"
    >
      {/* soft background glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[300px] w-[300px] rounded-full bg-surface/40 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

        {/* ================= HERO SECTION ================= */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* LEFT CONTENT */}
          <div className="space-y-8">

            <span className="flex items-center gap-3 text-primary uppercase tracking-[0.35em] text-xs font-semibold">
              <Crown size={16} />
              The AVYANTA Philosophy
            </span>

            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight">
              Luxury Without End,
              <br />
              <span className="font-playfair italic font-light text-primary">
                Hospitality Eternal
              </span>
            </h1>

            <div className="space-y-6 text-muted text-base lg:text-lg leading-relaxed max-w-2xl">

              <p>
                AVYANTA derives from the Sanskrit word meaning
                <strong> “boundless” and “eternal.”</strong>
                It symbolizes infinite comfort, refined elegance, and premium
                hospitality experiences that transcend time.
              </p>

              <p>
                Born in the sacred valleys of Uttarakhand — across Haridwar,
                Rishikesh, and Dehradun — AVYANTA blends spiritual serenity,
                Himalayan inspiration, and India’s timeless warmth with
                contemporary global luxury hotel standards.
              </p>

              <p>
                More than a hotel brand, AVYANTA is a promise of world-class
                service, personalized attention, minimal design philosophy,
                and unforgettable luxury stays crafted for discerning guests
                from India and across the world.
              </p>

            </div>

            {/* FEATURES */}
            <div className="grid sm:grid-cols-2 gap-6 pt-6">
              {features.map((f, i) => (
                <FeatureCard key={i} {...f} />
              ))}
            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative group">
            <div className="overflow-hidden rounded-2xl shadow-soft">
              <img loading="lazy"
                src={sideImage}
                alt="AVYANTA Luxury Hotel Hospitality Experience"
                className="w-full h-[420px] lg:h-[520px] object-cover transition duration-700 group-hover:scale-105"
              />
            </div>

            {/* BADGE */}
            <div className="absolute -bottom-6 sm:-bottom-10 left-4 sm:left-8 bg-white shadow-soft rounded-xl px-4 sm:px-6 py-4 sm:py-5 flex gap-3 sm:gap-4 border border-surface">
              <Award size={20} className="text-primary shrink-0" />
              <div>
                <p className="text-xs uppercase font-heading tracking-widest">
                  Established 1998
                </p>
                <p className="text-[10px] text-muted uppercase tracking-wide">
                  Trusted Luxury Hospitality
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* ================= STATS ================= */}
        <div className="mt-20 md:mt-28 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          {stats.map((s, i) => (
            <div key={i}>
              <h3 className="font-heading text-4xl md:text-5xl text-primary mb-3">
                {s.value}
              </h3>
              <p className="text-xs uppercase tracking-[0.25em] text-muted">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* ================= VALUES ================= */}
        <div className="mt-32 text-center">

          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl mb-16">
            The Essence of{" "}
            <span className="font-playfair italic text-primary font-light">
              AVYANTA
            </span>
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            {values.map((v, i) => (
              <div
                key={i}
                className="bg-white border border-surface rounded-2xl p-10 shadow-soft hover:-translate-y-2 transition duration-300"
              >
                <h4 className="uppercase font-heading text-xs mb-4 text-primary tracking-[0.25em]">
                  {v.title}
                </h4>
                <p className="text-muted text-sm leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>

        </div>

        {/* ================= CTA ================= */}
        <div className="mt-32 text-center">

          <h2 className="font-heading text-4xl md:text-5xl leading-tight mb-10">
            Begin Your{" "}
            <span className="font-playfair italic font-light text-primary">
              Infinite Stay
            </span>
          </h2>

          <button className="inline-flex items-center gap-3 bg-primary text-white px-10 py-4 rounded-full uppercase tracking-[0.25em] text-xs hover:opacity-90 transition shadow-soft">
            Book Your Luxury Experience
            <ArrowRight size={16} />
          </button>

          <p className="mt-6 text-xs uppercase tracking-[0.25em] text-muted">
            Infinite Comfort • Premium Hospitality • Timeless Elegance
          </p>

        </div>

      </div>
    </section>
  );
}

/* ================= FEATURE CARD ================= */
function FeatureCard({ icon, title, desc }) {
  return (
    <div className="bg-white border border-surface rounded-xl p-6 shadow-soft hover:-translate-y-1 transition">
      <div className="text-primary mb-3">{icon}</div>
      <h4 className="uppercase font-heading text-xs mb-2">
        {title}
      </h4>
      <p className="text-muted text-sm leading-relaxed">
        {desc}
      </p>
    </div>
  );
}