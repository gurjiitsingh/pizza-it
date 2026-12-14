
"use client";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
 
  FaClock,
  FaPizzaSlice,
  FaExternalLinkAlt,
} from "react-icons/fa";

type Props = {
  outlet?: any;
};

export default function ContactUs({ outlet }: Props) {
  const name = outlet?.outletName || "Pizza Italia";

  const addressParts = [
    outlet?.addressLine1,
    outlet?.addressLine2,
    outlet?.city,
  ].filter(Boolean);

  const address =
    addressParts.length > 0
      ? addressParts.join(", ")
      : "Address not available";

  const phone = outlet?.phone || "";
  const phone2 = outlet?.phone2 || "";
  const email = outlet?.email || "";

  const mapQuery = encodeURIComponent(address);

  return (
    <section className="relative isolate overflow-hidden bg-[#FFF8F0] py-16 sm:py-20 lg:py-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#F47721]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#E66B16]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="mb-12 text-center sm:mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F47721]/25 bg-white px-4 py-2 shadow-sm">
            <FaPizzaSlice className="text-[#F47721]" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A34B18]">
              We'd Love to Hear From You
            </span>
          </div>

          <h2 className="font-serif text-4xl font-bold tracking-tight text-[#49200F] sm:text-5xl lg:text-6xl">
            Let's Get in <span className="text-[#F47721]">Touch</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#805C49] sm:text-base">
            Have a question, planning a visit, or craving something delicious?
            Get in touch with us. We'd be happy to welcome you to {name}.
          </p>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-gradient-to-r from-[#F47721] to-[#FFB45E]" />
        </div>

        {/* Main content */}
        <div className="grid items-stretch gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          {/* Contact information */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#64270D] via-[#82350F] to-[#4A1C0B] p-6 text-white shadow-[0_20px_60px_rgba(100,39,13,0.18)] sm:p-8 lg:p-10">
            {/* Decorative circles */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-white/10" />
            <FaPizzaSlice className="pointer-events-none absolute bottom-5 right-5 rotate-[-25deg] text-8xl text-white/[0.05]" />

            <div className="relative">
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#FFB45E]">
                Visit or Contact Us
              </span>

              <h3 className="mt-3 font-serif text-3xl font-bold leading-tight sm:text-4xl">
                {name}
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-6 text-orange-100/75">
                Great pizza, good times, and a warm welcome. We look forward
                to seeing you!
              </p>

              <div className="my-8 h-px bg-white/15" />

              <div className="space-y-6">
                {/* Address */}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex gap-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F47721] text-lg shadow-lg shadow-black/10 transition duration-300 group-hover:scale-110 group-hover:bg-[#FF923D]">
                    <FaMapMarkerAlt />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFB45E]">
                      Our Location
                    </p>
                    <p className="mt-1 text-sm leading-6 text-white/90">
                      {address}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-[#FFB45E]">
                      Get Directions
                      <FaExternalLinkAlt className="text-[10px] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </div>
                </a>

                {/* Phone */}
                {phone && (
                  <a
                    href={`tel:${phone}`}
                    className="group flex items-center gap-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-lg text-[#FFB45E] transition duration-300 group-hover:bg-[#F47721] group-hover:text-white">
                      <FaPhoneAlt />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFB45E]">
                        Call Us
                      </p>
                      <p className="mt-1 text-sm font-medium text-white/90 transition-colors group-hover:text-[#FFB45E]">
                        {phone}
                      </p>
                    </div>
                  </a>
                )}

                {/* Second phone */}
                {phone2 && (
                  <a
                    href={`tel:${phone2}`}
                    className="group flex items-center gap-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-lg text-[#FFB45E] transition duration-300 group-hover:bg-[#F47721] group-hover:text-white">
                      <FaPhoneAlt />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFB45E]">
                        Alternate Number
                      </p>
                      <p className="mt-1 text-sm font-medium text-white/90 transition-colors group-hover:text-[#FFB45E]">
                        {phone2}
                      </p>
                    </div>
                  </a>
                )}

                {/* Email */}
                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="group flex items-center gap-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-lg text-[#FFB45E] transition duration-300 group-hover:bg-[#F47721] group-hover:text-white">
                      <FaEnvelope />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFB45E]">
                        Email Us
                      </p>
                      <p className="mt-1 break-all text-sm font-medium text-white/90 transition-colors group-hover:text-[#FFB45E]">
                        {email}
                      </p>
                    </div>
                  </a>
                )}
              </div>

              {/* Bottom note */}
              <div className="mt-9 rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F47721]/20 text-[#FFB45E]">
                    <FaClock />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Ready to welcome you!
                    </p>
                    <p className="mt-1 text-xs text-orange-100/65">
                      Get in touch for visits and enquiries.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map section */}
          {/* <div className="group relative min-h-[380px] overflow-hidden rounded-3xl border border-[#EEDAC8] bg-white p-2 shadow-[0_15px_50px_rgba(100,39,13,0.10)] sm:min-h-[480px]">
            <div className="relative flex h-full min-h-[360px] flex-col overflow-hidden rounded-[20px] bg-[#F5E9DC] sm:min-h-[460px]">
              <iframe
                title={`${name} Location`}
                src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                width="100%"
                height="100%"
                className="absolute inset-0 h-full min-h-[360px] w-full border-0 sm:min-h-[460px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

             
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-10 sm:bottom-6 sm:left-6 sm:right-6">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/60 bg-white/90 p-4 shadow-lg backdrop-blur-md">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F47721] text-white">
                      <FaMapMarkerAlt />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#49200F]">
                        Find {name}
                      </p>
                      <p className="mt-1 truncate text-xs text-[#916B55]">
                        {address}
                      </p>
                    </div>
                  </div>

                  <FaExternalLinkAlt className="shrink-0 text-[#F47721]" />
                </div>
              </div>
            </div>
          </div> */}
        </div>

        {/* Bottom tagline */}
        <div className="mt-12 text-center sm:mt-16">
          <p className="font-serif text-xl font-semibold italic text-[#713514] sm:text-2xl">
            Good Food. Great Moments. <span className="text-[#F47721]">Pizza Italia.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
