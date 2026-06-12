import { Quote } from "lucide-react";
import { useEffect, useState } from "react";

export default function Testimonials() {
  /* ================= TESTIMONIAL DATA ================= */
  const testimonials = [
    {
      name: "Neha Sharma",
      location: "Jaipur",
      role: "Privilege Member",
      image:
        "https://images.pexels.com/photos/36114638/pexels-photo-36114638.jpeg",
      text: "The attention to detail at this property is simply unmatched. The service was exceptional, the rooms were immaculate, and the golden hour views were magical.",
    },
    {
      name: "Rohit Mehta",
      location: "Delhi",
      role: "Safari Enthusiast",
      image:
        "https://images.pexels.com/photos/7581116/pexels-photo-7581116.jpeg",
      text: "Waking up to birdsong and sipping chai on the verandah felt surreal. The safari guides were knowledgeable and made every drive unforgettable.",
    },
    {
      name: "Ananya Kapoor",
      location: "Mumbai",
      role: "Luxury Traveller",
      image:
        "https://images.pexels.com/photos/7581115/pexels-photo-7581115.jpeg",
      text: "From the private machans to the farm-to-fork dining, everything felt curated and intimate. Easily one of the best stays of my life.",
    },
    {
      name: "Arjun Singh",
      location: "Bangalore",
      role: "Wildlife Photographer",
      image:
        "https://images.pexels.com/photos/7580984/pexels-photo-7580984.jpeg",
      text: "Perfect blend of wilderness and comfort. The naturalists helped me capture incredible wildlife shots. Highly recommended for nature lovers.",
    },
  ];

  const [index, setIndex] = useState(0);

  /* ================= AUTO SLIDE ================= */
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const t = testimonials[index];

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-bg overflow-hidden">

      {/* Soft background glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[220px] w-[520px] rounded-full bg-primary/10 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-14">
          <p className="text-primary uppercase tracking-[0.4em] text-[10px] font-bold mb-3">
            Guest Experience
          </p>

          <h2 className="font-heading text-3xl md:text-4xl tracking-[0.14em] uppercase text-text">
            What Our{" "}
            <span className="text-primary italic normal-case tracking-normal">
              Patrons
            </span>{" "}
            Say
          </h2>

          <div className="mx-auto mt-5 h-px w-40 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        </div>


        {/* ================= CARD ================= */}
        <div className="relative group transition-all duration-500">
          <div className="relative rounded-3xl border border-border bg-bg/80 p-8 md:p-12 backdrop-blur-2xl shadow-soft overflow-hidden">

            <Quote className="absolute -top-4 -right-4 h-32 w-32 text-text/[0.04] rotate-12 pointer-events-none" />

            <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">

              {/* Profile */}
              <div className="relative shrink-0">
                <div className="absolute inset-0 rounded-full bg-primary blur-md opacity-25" />
                <img loading="lazy"
                  src={t.image}
                  alt={t.name}
                  className="relative h-28 w-28 rounded-full object-cover ring-1 ring-primary/40 p-1 bg-bg"
                />
              </div>

              {/* Content */}
              <div className="text-center md:text-left">

                {/* Stars */}
                <div className="flex justify-center md:justify-start gap-1 mb-4 text-primary">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>

                <p className="text-lg md:text-xl italic leading-relaxed text-text/85 transition-all duration-500">
                  “{t.text}”
                </p>

                <div className="mt-8">
                  <h4 className="text-sm font-black tracking-[0.28em] uppercase">
                    {t.name}
                  </h4>

                  <p className="text-[10px] text-text/55 uppercase tracking-[0.22em] mt-2">
                    {t.role} • {t.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-primary/35 to-transparent" />
          </div>
        </div>


        {/* ================= DOTS ================= */}
        <div className="mt-10 flex justify-center gap-3">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === index
                  ? "w-8 bg-primary"
                  : "w-2 bg-text/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
