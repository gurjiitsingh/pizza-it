
"use client";

import Link from "next/link";
import React from "react";
import { useLanguage } from "@/store/LanguageContext";
import { Cinzel, Lato, Roboto, Abel } from "next/font/google";
import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaPizzaSlice,
} from "react-icons/fa";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const abel = Abel({
  subsets: ["latin"],
  weight: "400",
});

const fonts = {
  Cinzel: cinzel,
  Abel: abel,
  Lato: lato,
  Roboto: roboto,
};

const fontTitle =
  fonts[process.env.NEXT_PUBLIC_FONT_TITLE as keyof typeof fonts] || cinzel;

const fontDescription =
  fonts[process.env.NEXT_PUBLIC_FONT_DESCRIPTION as keyof typeof fonts] || lato;

const fontPrice =
  fonts[process.env.NEXT_PUBLIC_FONT_PRICE as keyof typeof fonts] || roboto;

type FooterLink = {
  href: string;
  name: string;
};

type Props = {
  outlet?: any;
};

export default function Footer({ outlet }: Props) {
  const { TEXT, BRANDING } = useLanguage();

  // Branding fallbacks
  const fallbackBrand = {
    brand_name:
      outlet?.outletName || BRANDING?.brand_name || "Pizza Restaurant",

    poweredBy: BRANDING?.poweredBy || "Powered by",

    poweredByUrl:
      BRANDING?.poweredByUrl || "https://www.gstadeveloper.com",

    copyright: {
      prefix: BRANDING?.copyright?.prefix || "Copyright ©",
      suffix:
        BRANDING?.copyright?.suffix || "All Rights Reserved by",

      company:
        outlet?.outletName ||
        BRANDING?.copyright?.company ||
        "",
    },
  };

  const fallbackText = {
    logo_alt: TEXT?.logo_alt || "Restaurant Logo",

    sections: {
      links: {
        title: BRANDING?.sections?.links?.title || "Explore",
        items: BRANDING?.sections?.links?.items || [
          { name: "Home", href: "/" },
          { name: "Menu", href: "/menu" },
          { name: "About Us", href: "/about" },
          { name: "Contact", href: "/contact" },
          { name: "Table Reservation", href: "/reservation" },
          { name: "Allergens", href: "/allergene" },
        ],
      },

      company: {
        title: BRANDING?.sections?.company?.title || "Information",
        items: BRANDING?.sections?.company?.items || [
          { name: "Privacy Policy", href: "/privacy" },
          { name: "Terms of Service", href: "#" },
        ],
      },

      social: {
        title: BRANDING?.sections?.social?.title || "Follow Us",
      },
    },
  };

  // Safely get website hostname
  const getHostname = (url?: string) => {
    if (!url) return "";

    try {
      return new URL(
        url.startsWith("http") ? url : `https://${url}`
      ).hostname;
    } catch {
      return url;
    }
  };

  const companyName =
    getHostname(outlet?.web) ||
    outlet?.outletName ||
    fallbackBrand.brand_name;

  const poweredByHostname = getHostname(fallbackBrand.poweredByUrl);

  return (
    <footer className="relative -mb-20 isolate overflow-hidden bg-gradient-to-br from-[#64270D] via-[#82350F] to-[#4A1C0B] pt-16 text-[#FFF7EF] sm:pt-20">

      {/* Background orange glows */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-[#F47721]/20 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-[#F59E0B]/15 blur-[130px]" />

      {/* Decorative circles */}
      <div className="pointer-events-none absolute right-[12%] top-20 h-40 w-40 rounded-full border border-[#FFB45E]/10" />
      <div className="pointer-events-none absolute bottom-24 left-[35%] h-56 w-56 rounded-full border border-[#FFB45E]/[0.07]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* Main footer content */}
        <div className="grid grid-cols-1 gap-12 border-b border-[#FFB45E]/20 pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:pb-16">

          {/* Brand section */}
          <div className="min-w-0 lg:pr-8">

            {/* Logo */}
            <Link
              href="/"
              className="inline-flex max-w-full items-center rounded-2xl border border-white/70 bg-white px-4 py-2 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                className="h-20 w-auto max-w-[220px] object-contain"
                src={outlet?.logo || "/logo.png"}
                alt={fallbackText.logo_alt}
              />
            </Link>

            {/* Brand name */}
            <h3
              className={`${fontPrice.className} mt-5 text-lg font-bold tracking-wide text-[#FFB45E]`}
            >
              {fallbackBrand.brand_name}
            </h3>

            {/* Description */}
            <p className="mt-4 max-w-sm text-sm leading-7 text-[#F1D3BE]">
              Freshly prepared pizzas, delicious flavours and quality
              ingredients come together to make every meal special.
              From classic favourites to exciting new tastes, there's
              always something delicious waiting for you.
            </p>

            {/* Decorative ornament */}
            <div className="mt-6 flex items-center gap-3 text-[#FFB45E]">
              <span className="h-px w-10 bg-[#FFB45E]/50" />
              <FaPizzaSlice className="text-sm" />
              <span className="h-px w-10 bg-[#FFB45E]/50" />
            </div>
          </div>

          {/* Explore links */}
          <div>
            <h3
              className={`${fontTitle.className} mb-6 text-lg font-semibold tracking-wider text-[#FFB45E]`}
            >
              {fallbackText.sections.links.title}
            </h3>

            <ul className="space-y-3">
              {fallbackText.sections.links.items.map(
                (item: FooterLink, idx: number) => (
                  <li key={`${item.href}-${idx}`}>
                    <Link
                      href={item.href}
                      className={`${fontDescription.className} group inline-flex items-center gap-2 text-sm text-[#F1D3BE] transition-all duration-300 hover:translate-x-1 hover:text-[#FFB45E]`}
                    >
                      <span className="text-[10px] text-[#F47721] opacity-0 transition-opacity group-hover:opacity-100">
                        ✦
                      </span>
                      {item.name}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h3
              className={`${fontTitle.className} mb-6 text-lg font-semibold tracking-wider text-[#FFB45E]`}
            >
              {fallbackText.sections.company.title}
            </h3>

            <ul className="space-y-3">
              {fallbackText.sections.company.items.map(
                (item: FooterLink, idx: number) => (
                  <li key={`${item.href}-${idx}`}>
                    <Link
                      href={item.href}
                      className={`${fontDescription.className} group inline-flex items-center gap-2 text-sm text-[#F1D3BE] transition-all duration-300 hover:translate-x-1 hover:text-[#FFB45E]`}
                    >
                      <span className="text-[10px] text-[#F47721] opacity-0 transition-opacity group-hover:opacity-100">
                        ✦
                      </span>
                      {item.name}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Social media */}
          <div>
            <h3
              className={`${fontTitle.className} mb-6 text-lg font-semibold tracking-wider text-[#FFB45E]`}
            >
              {fallbackText.sections.social.title}
            </h3>

            <p className="max-w-xs text-sm leading-7 text-[#F1D3BE]">
              Follow along for delicious updates, new menu favourites
              and a little extra pizza happiness.
            </p>

            {/* Social media links */}
            <div className="mt-6 flex items-center gap-3">

              {/* Add your actual social URLs when available */}
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FFB45E]/30 bg-white/[0.07] text-[#FFB45E] transition-all duration-300 hover:-translate-y-1 hover:border-[#FFB45E] hover:bg-[#F47721] hover:text-white"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FFB45E]/30 bg-white/[0.07] text-[#FFB45E] transition-all duration-300 hover:-translate-y-1 hover:border-[#FFB45E] hover:bg-[#F47721] hover:text-white"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FFB45E]/30 bg-white/[0.07] text-[#FFB45E] transition-all duration-300 hover:-translate-y-1 hover:border-[#FFB45E] hover:bg-[#F47721] hover:text-white"
              >
                <FaWhatsapp />
              </a>

            </div>
          </div>

        </div>

        {/* Closing message */}
        <div className="py-8 text-center">
          <p className="font-serif text-lg italic tracking-wide text-[#FFB45E] sm:text-xl">
            Made with Passion. Served with Love.
          </p>

          <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.25em] text-[#E8C3A9]">
            Fresh flavours • Great moments • Always delicious
          </p>
        </div>

      </div>

      {/* Footer bottom */}
      <div className="relative border-t border-[#FFB45E]/20 bg-[#3D170A]/70 px-5 py-5 sm:px-8">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">

          {/* Powered by */}
          <p className="text-xs text-[#E8C3A9]">
            {fallbackBrand.poweredBy}{" "}
            <a
              href={fallbackBrand.poweredByUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#FFB45E] transition-colors hover:text-white"
            >
              {poweredByHostname}
            </a>
          </p>

          {/* Copyright */}
          <p className="text-xs leading-6 text-[#E8C3A9]">
            {fallbackBrand.copyright.prefix} {new Date().getFullYear()}{" "}
            {fallbackBrand.copyright.suffix}{" "}
            <span className="font-semibold text-[#FFB45E]">
              {companyName}
            </span>
          </p>

        </div>
      </div>

    </footer>
  );
}
