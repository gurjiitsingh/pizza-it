
"use client";

import React from "react";
import Link from "next/link";
import {
  FaPizzaSlice,
  FaLeaf,
  FaHeart,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";

export default function AboutUs() {
  return (
    <section className="relative overflow-hidden bg-[#FFF8F1] py-16 sm:py-20 lg:py-28">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[400px] w-[400px] rounded-full bg-[#F47721]/15 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#E66B16]/[0.08] blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

          {/* LEFT - IMAGE */}
          <div className="relative mx-auto w-full max-w-[570px]">

            {/* Decorative frame */}
           

            {/* Main image */}
            <div className="group relative h-[370px] overflow-hidden rounded-[24px] bg-[#F3D5B9] sm:h-[480px] lg:h-[550px]">

              <img
                src="/images/pizza-italia.jpg"
                alt="Freshly prepared Italian pizza with delicious toppings"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />

              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#421B0B]/60 via-transparent to-transparent" />

              {/* Image caption */}
              <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8">
                <p className="font-serif text-2xl italic text-white drop-shadow-lg sm:text-3xl">
                  A passion for great pizza.
                </p>

                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#FFC078]">
                  The Taste of Italy
                </p>
              </div>
            </div>

            {/* Floating brand badge */}
            <div className="absolute -bottom-7 -right-3 flex h-[105px] w-[105px] flex-col items-center justify-center rounded-full border-[5px] border-[#FFF8F1] bg-[#E66B16] text-center text-white shadow-xl sm:-bottom-8 sm:-right-7 sm:h-[125px] sm:w-[125px]">

              <FaPizzaSlice className="text-3xl sm:text-4xl" />

              <span className="mt-2 text-[8px] font-bold uppercase tracking-[0.2em] sm:text-[9px]">
                Pizza Italia
              </span>

              <span className="mt-1 text-xs text-[#FFE0B8]">✦</span>
            </div>

          </div>

          {/* RIGHT - CONTENT */}
          <div className="relative pt-5 lg:pt-0">

            {/* Eyebrow */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#E66B16]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#B65B24] sm:text-xs">
                Our Story & Passion
              </span>
            </div>

            {/* Main heading */}
            <h1 className="font-serif text-4xl font-medium leading-[1.15] text-[#54250F] sm:text-5xl lg:text-[60px]">
              A Passion for
              <span className="block italic text-[#E66B16]">
                Italian Pizza.
              </span>
            </h1>

            {/* Intro */}
            <p className="mt-7 text-base font-semibold leading-7 text-[#71452E]">
              Bringing the authentic taste of Italian-inspired pizza
              to every meal, every gathering and every special moment.
            </p>

            {/* Description */}
            <p className="mt-4 text-sm leading-8 text-[#806B5D] sm:text-base">
              At Pizza Italia, we believe great pizza is about more than
              just food. It is about bringing people together, sharing
              good times and creating memories over delicious flavours.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#806B5D] sm:text-base">
              From classic pizza favourites to exciting flavour
              combinations, we bring together delicious toppings,
              quality ingredients and a passion for great taste.
              Every pizza is an invitation to enjoy something special.
            </p>

            {/* Highlights */}
            <div className="mt-8 grid grid-cols-2 gap-5 border-y border-[#EBD5C1] py-6">

              <div>
                <span className="mb-2 block text-xl text-[#E66B16]">
                  <FaLeaf />
                </span>

                <h3 className="text-sm font-bold text-[#54250F]">
                  Quality Ingredients
                </h3>

                <p className="mt-1 text-xs leading-5 text-[#927D6D]">
                  Carefully selected ingredients for great flavour.
                </p>
              </div>

              <div>
                <span className="mb-2 block text-xl text-[#E66B16]">
                  <FaHeart />
                </span>

                <h3 className="text-sm font-bold text-[#54250F]">
                  Made with Passion
                </h3>

                <p className="mt-1 text-xs leading-5 text-[#927D6D]">
                  Delicious food made to bring people together.
                </p>
              </div>

            </div>

            {/* Signature */}
            <p className="mt-6 font-serif text-lg italic text-[#D85E15]">
              Pizza Italia — A Little Taste of Italy in Every Bite.
            </p>

            {/* Location and contact */}
            <div className="mt-6 space-y-3">

              <a
                href="http://maps.google.com/maps?q=52.4717066,10.5434431"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm leading-6 text-[#806B5D] transition-colors hover:text-[#E66B16]"
              >
                <FaMapMarkerAlt className="mt-1 shrink-0 text-[#E66B16]" />
                <span>
                  Calle de Segle XX 9, 08041 Guinardó, Barcelona
                </span>
              </a>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">

                <a
                  href="tel:931416841"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#806B5D] transition-colors hover:text-[#E66B16]"
                >
                  <FaPhoneAlt className="text-[#E66B16]" />
                  931 416 841
                </a>

                <a
                  href="tel:99144746609781574660"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#806B5D] transition-colors hover:text-[#E66B16]"
                >
                  <FaPhoneAlt className="text-[#E66B16]" />
                  99144-7466097815-74660
                </a>

              </div>

            </div>

            {/* CTA */}
            <div className="mt-7">
              <Link
                href="/menu"
                className="group inline-flex items-center gap-3 rounded-full bg-[#E66B16] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#E66B16]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#C9510C] hover:shadow-xl"
              >
                Explore Our Menu

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
