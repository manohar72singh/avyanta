import React, { useMemo } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  PhoneCall,
} from "lucide-react";

// Official WhatsApp SVG for authentic look
const WhatsAppIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export default function Contact() {

  const WHATSAPP_NUMBER = "918679222309";
  const WHATSAPP_TEXT = "Hi AVYANTA, I want to know about bookings.";
  const MAP_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3489.584138619364!2d78.241783!3d30.205412!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39092396be6d16d3%3A0x91807d31063d6799!2sAvyanta%20Saklana%20Haveli!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin";

  const details = useMemo(
    () => [
      {
        icon: Phone,
        title: "Call Us",
        value: "+91 8679222309",
        sub: "Mon–Sun, 9:00 AM – 9:00 PM",
      },
      {
        icon: Mail,
        title: "Email",
        value: "avyantahotels@gmail.com",
        sub: "We reply within 24 hours",
      },
      {
        icon: MapPin,
        title: "Visit",
        value: "1, Manjola Village Bhogpur-Kaudasi Road, Bhogpur, Ranipokhari, Rishikesh, Uttarakhand 248143",
        sub: "Reception & lounge desk",
      },
      {
        icon: Clock,
        title: "Helpdesk",
        value: "24×7 Available",
        sub: "Bookings & assistance",
      },
    ],
    []
  );

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_TEXT
  )}`;

  return (
    <main className="relative bg-bg overflow-hidden">

      {/* glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-[220px] w-[220px] bg-primary/10 rounded-full blur-[120px]" />

      {/* --- Floating Icons Side Section --- */}
      <div className="fixed bottom-6 right-4 sm:right-6 z-50 flex flex-col gap-3">
        
        {/* Call Now Icon with Bounce Animation */}
        <a
          href={`tel:+918679222309`}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-primary shadow-lg hover:scale-110 transition active:scale-95 animate-bounce"
          style={{ animationDuration: '3s' }}
          title="Call Now"
        >
          <PhoneCall className="h-6 w-6 text-white" />
        </a>

        {/* WhatsApp Icon with Soft Pulse Animation */}
        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] shadow-lg hover:scale-110 transition active:scale-95"
          title="WhatsApp Chat"
        >
          {/* Outer Ping Effect */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20"></span>
          <WhatsAppIcon className="relative h-7 w-7 text-white" />
        </a>

      </div>

      {/* section */}
      <section className="pt-14 sm:pt-20 md:pt-24 pb-14 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="max-w-2xl">
            <div className="inline-flex border border-border px-4 py-2 rounded-full text-[10px] uppercase tracking-widest">
              Contact AVYANTA
            </div>

            <h1 className="mt-4 font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight">
              Let’s plan your{" "}
              <span className="text-primary italic">comfortable</span>{" "}
              stay
            </h1>

            <p className="mt-3 text-sm sm:text-base text-text/70">
              Contact us via phone, email, or visit our location.
            </p>
          </div>

          {/* Contact Cards Grid */}
          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {details.map((d) => {
              const Icon = d.icon;
              return (
                <div
                  key={d.title}
                  className="border border-border rounded-2xl p-4 sm:p-5 backdrop-blur-xl hover:border-primary/40 transition"
                >
                  <div className="flex gap-3 sm:gap-4">
                    <div className="h-9 w-9 sm:h-10 sm:w-10 flex items-center justify-center bg-primary/15 rounded-lg border border-primary/25">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase text-text/60">{d.title}</p>
                      <p className="text-sm sm:text-base font-semibold break-words">{d.value}</p>
                      <p className="text-xs text-text/60">{d.sub}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Map */}
          <div className="mt-8 border border-border rounded-2xl overflow-hidden">
            <div className="px-4 py-3 text-xs uppercase">Our Location</div>
            <div className="h-[220px] sm:h-[300px] md:h-[350px] lg:h-[420px]">
              <iframe
                src={MAP_EMBED_URL}
                className="w-full h-full"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}