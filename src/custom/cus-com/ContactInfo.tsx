
"use client";

import {
  FaMapMarkedAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaCalendarAlt,
} from "react-icons/fa";

export default function ContactInfo({ outlet, schedule }: any) {
  if (!outlet) return null;

  const contactCards = [
    {
      title: "Our Location",
      subtitle: "Come and visit us",
      icon: FaMapMarkedAlt,
      content: (
        <div className="space-y-1 text-sm leading-6 text-[#76513D]">
          <p className="font-bold text-[#713514]">
            {outlet.outletName}
          </p>
          <p>{outlet.addressLine1}</p>
          {outlet.addressLine2 && <p>{outlet.addressLine2}</p>}
          <p>{outlet.city}</p>
        </div>
      ),
    },
    {
      title: "Phone",
      subtitle: "We're happy to help",
      icon: FaPhoneAlt,
      content: (
        <div className="space-y-2 text-sm">
          {outlet.phone ? (
            <a
              href={`tel:${outlet.phone}`}
              className="block font-semibold text-[#76513D] transition-colors hover:text-[#E66B16]"
            >
              {outlet.phone}
            </a>
          ) : (
            <p className="text-[#A18B7D]">Not available</p>
          )}

          {outlet.phone2 && (
            <a
              href={`tel:${outlet.phone2}`}
              className="block font-semibold text-[#76513D] transition-colors hover:text-[#E66B16]"
            >
              {outlet.phone2}
            </a>
          )}
        </div>
      ),
    },
    {
      title: "Email",
      subtitle: "Send us a message",
      icon: FaEnvelope,
      content: outlet.email ? (
        <a
          href={`mailto:${outlet.email}`}
          className="break-all text-sm font-semibold text-[#76513D] transition-colors hover:text-[#E66B16]"
        >
          {outlet.email}
        </a>
      ) : (
        <p className="text-sm text-[#A18B7D]">Not available</p>
      ),
    },
    {
      title: "Opening Hours",
      subtitle: "Plan your visit",
      icon: FaCalendarAlt,
      content: (
        <div className="space-y-2 text-sm leading-6 text-[#76513D]">
          {schedule?.length > 0 ? (
            schedule.map((line: string, i: number) => (
              <p key={i}>{line}</p>
            ))
          ) : (
            <p className="text-[#A18B7D]">Hours not available</p>
          )}
        </div>
      ),
    },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#71300F] via-[#8F3B12] to-[#57230F] px-5 py-16 sm:px-8 sm:py-20 lg:py-24">

      {/* Decorative orange glows */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#F59E0B]/20 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-20 h-[30rem] w-[30rem] rounded-full bg-[#F47721]/20 blur-[110px]" />

      {/* Subtle background decoration */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <div className="absolute left-[10%] top-[15%] h-32 w-32 rounded-full border border-[#FFD08A]" />
        <div className="absolute bottom-[12%] right-[12%] h-52 w-52 rounded-full border border-[#FFD08A]" />
      </div>

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-12 text-center sm:mb-14">

          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-[#FFB45E]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#FFC078] sm:text-xs">
              We'd Love to Hear From You
            </span>

            <span className="h-px w-9 bg-[#FFB45E]" />
          </div>

          <h2 className="font-serif text-4xl font-medium text-white sm:text-5xl">
            Get in{" "}
            <span className="italic text-[#FFB45E]">
              Touch
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#F6D8BD] sm:text-base">
            Whether you're planning a visit, placing an order or simply
            have a question, we're always happy to help.
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {contactCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="group relative overflow-hidden rounded-2xl border border-white/70 bg-white p-6 text-center shadow-[0_12px_35px_rgba(40,15,5,0.16)] transition-all duration-300 hover:-translate-y-2 hover:border-[#FFB45E] hover:shadow-[0_20px_45px_rgba(30,10,0,0.25)] sm:p-7"
              >
                {/* Top accent */}
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#E66B16] via-[#FFB45E] to-[#E66B16] transition-transform duration-300 group-hover:scale-x-100" />

                {/* Icon */}
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F47721] to-[#D94F0B] text-xl text-white shadow-lg shadow-[#E66B16]/25 transition-all duration-300 group-hover:rotate-[-5deg] group-hover:scale-110">
                  <Icon />
                </div>

                {/* Card title */}
                <h3 className="text-base font-bold tracking-wide text-[#713514]">
                  {card.title}
                </h3>

                <p className="mb-5 mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#D47735]">
                  {card.subtitle}
                </p>

                {/* Divider */}
                <div className="mx-auto mb-5 h-px w-10 bg-[#F2B477] transition-all duration-300 group-hover:w-16 group-hover:bg-[#E66B16]" />

                {/* Card content */}
                <div className="min-h-[76px]">
                  {card.content}
                </div>
              </div>
            );
          })}

        </div>

        {/* Bottom message */}
        <div className="mt-12 text-center sm:mt-14">
          <p className="font-serif text-lg italic text-[#FFD09B] sm:text-xl">
            Great pizza, good times, and a warm welcome await.
          </p>

          <div className="mt-4 flex items-center justify-center gap-2 text-[#FFB45E]">
            <span className="h-px w-10 bg-[#FFB45E]/60" />
            <span className="text-xs">✦</span>
            <span className="h-px w-10 bg-[#FFB45E]/60" />
          </div>
        </div>

      </div>
    </section>
  );
}
