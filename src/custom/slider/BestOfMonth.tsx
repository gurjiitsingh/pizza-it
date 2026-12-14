
"use client";

import { useEffect, useRef, useState } from "react";
import {
  FaStar,
  FaChevronLeft,
  FaChevronRight,
  FaUtensils,
} from "react-icons/fa";

import ProductCardPrductOfMonth from "./ProductCardPOM";

// Heading font options
const headingFont1 = "Cormorant";
// const headingFont = "Unna";
// const headingFont = "Prata";
const headingFont = "Italiana";
const headingFont2 = "Playfair Display";

// const headingFont = "Ovo";
// const headingFont = "Mate";
// const headingFont = "Bellefair";
// const headingFont = "Noto Serif Display";
// const headingFont = "Libre Bodoni";

export default function BestOfMonth() {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/products/featured", {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Failed to fetch featured products");
        }

        const products = await res.json();
        setFeaturedProducts(products);
      } catch (err) {
        console.error("Error fetching featured products:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    const { scrollLeft, clientWidth } = scrollRef.current;
    const amount = clientWidth * 0.72;

    scrollRef.current.scrollTo({
      left: scrollLeft + (direction === "left" ? -amount : amount),
      behavior: "smooth",
    });
  };

  return (
    <section className="relative isolate   overflow-hidden bg-[#FFF0E2] py-12 text-[#8C3B16]  ">

      {/* Background atmosphere */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#F47721]/20 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#FFAD42]/25 blur-[120px]" />

      <div className="pointer-events-none absolute right-[8%] top-1/2 h-80 w-80 -translate-y-1/2 rounded-full border border-[#F47721]/10" />

      <div className="pointer-events-none absolute right-[11%] top-1/2 h-64 w-64 -translate-y-1/2 rounded-full border border-[#F47721]/10" />

      {/* Main content */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* Heading */}
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">

          <div className="min-w-0">

            {/* Eyebrow */}
            <div className="mb-3 flex items-center gap-2">
              <span className="h-[2px] w-7 rounded-full bg-[#F47721]" />

              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#E66A17] sm:text-xs">
                CUSTOMER FAVOURITES
              </p>
            </div>

            {/* Main heading */}
            <h2
              style={{ fontFamily: `"${headingFont2}", serif` }}
              className="text-4xl font-medium leading-tight tracking-wide text-[#8C3B16] sm:text-5xl md:text-6xl"
            >
              Best of the{" "}
              <span className="italic text-[#F47721]">
                Month
              </span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[#A56D4B] sm:text-base">
              Discover the pizzas everyone loves, from cheesy classics
              to our most popular signature creations.
            </p>

          </div>

          {/* Desktop navigation */}
          <div className="hidden shrink-0 items-center gap-3 sm:flex">

            <button
              type="button"
              onClick={() => scroll("left")}
              aria-label="Scroll products left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F47721]/20 bg-white text-[#F47721] shadow-md transition-all duration-300 hover:border-[#F47721] hover:bg-[#F47721] hover:text-white"
            >
              <FaChevronLeft size={13} />
            </button>

            <button
              type="button"
              onClick={() => scroll("right")}
              aria-label="Scroll products right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F47721]/20 bg-white text-[#F47721] shadow-md transition-all duration-300 hover:border-[#F47721] hover:bg-[#F47721] hover:text-white"
            >
              <FaChevronRight size={13} />
            </button>

          </div>

        </div>

        {/* Product slider */}
        <div className="relative">

          {/* Mobile navigation */}
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Scroll products left"
            className="absolute -left-2 top-[40%] z-30 flex h-9 w-9 items-center justify-center rounded-full border border-[#F47721]/20 bg-white/95 text-[#F47721] shadow-xl transition-all hover:border-[#F47721] hover:bg-[#F47721] hover:text-white sm:hidden"
          >
            <FaChevronLeft size={12} />
          </button>

          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Scroll products right"
            className="absolute -right-2 top-[40%] z-30 flex h-9 w-9 items-center justify-center rounded-full border border-[#F47721]/20 bg-white/95 text-[#F47721] shadow-xl transition-all hover:border-[#F47721] hover:bg-[#F47721] hover:text-white sm:hidden"
          >
            <FaChevronRight size={12} />
          </button>

          {/* Slider content */}
          <div
            ref={scrollRef}
            className="scrollbar-hide flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-1 pb-3 pt-1 sm:gap-6"
          >

            {/* Loading state */}
            {isLoading ? (
              [...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="w-[270px] shrink-0 animate-pulse snap-start sm:w-[290px]"
                >
                  <div className="h-60 rounded-2xl border border-[#F47721]/10 bg-white sm:h-64" />

                  <div className="mt-3 h-3 w-3/4 rounded bg-[#F47721]/10" />
                  <div className="mt-2 h-3 w-1/2 rounded bg-[#F47721]/10" />
                </div>
              ))
            ) : featuredProducts.length > 0 ? (

              /* Featured products */
              featuredProducts.map((product, i) => (
                <div
                  key={product.id ?? `${product.name}-${i}`}
                  className="group w-[270px] shrink-0 snap-start sm:w-[290px]"
                >

                  {/* Product image */}
                  <div className="relative h-60 overflow-hidden rounded-2xl border border-[#F47721]/15 bg-white shadow-[0_12px_30px_rgba(140,59,22,0.10)] transition-all duration-500 group-hover:-translate-y-1 group-hover:border-[#F47721]/50 group-hover:shadow-[0_18px_35px_rgba(244,119,33,0.20)] sm:h-64">

                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name || "Delicious pizza"}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[#F47721]/70">
                        <FaUtensils className="text-4xl" />
                      </div>
                    )}

                    {/* Image overlay */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#54250F]/90 via-[#54250F]/20 to-transparent" />

                    {/* Popular tag */}
                    <div className="absolute left-3 top-3 z-10 flex items-center gap-1.5 rounded-full border border-white/60 bg-[#FFF0E2]/95 px-3 py-1.5 shadow-md backdrop-blur-md">
                      <FaStar className="text-[10px] text-[#F47721]" />

                      <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#8C3B16]">
                        Popular
                      </span>
                    </div>

                    {/* Product name */}
                    <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-4 pt-14">

                      <h3 className="text-lg font-semibold leading-snug tracking-wide text-white drop-shadow-lg sm:text-xl">
                        {product.name}
                      </h3>

                      <div className="mt-2 h-[2px] w-8 rounded-full bg-[#FFAD42] transition-all duration-300 group-hover:w-14" />

                    </div>

                  </div>
                </div>
              ))

            ) : (

              /* Empty state */
              <div className="flex min-h-[200px] w-full flex-col items-center justify-center px-5 text-center">

                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F47721]/25 bg-[#F47721]/10">
                  <FaUtensils className="text-xl text-[#F47721]" />
                </div>

                <p className="font-semibold text-[#8C3B16]">
                  Delicious pizzas coming soon!
                </p>

                <p className="mt-2 text-sm text-[#A56D4B]">
                  Check back soon to discover our customer favourites.
                </p>

              </div>
            )}

          </div>

        </div>

        {/* Bottom brand detail */}
        <div className="mt-7 flex items-center justify-center gap-3 sm:mt-9">
          <span className="h-px w-10 bg-[#F47721]/25" />

          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#E66A17]">
            Made for Pizza Lovers
          </span>

          <span className="h-px w-10 bg-[#F47721]/25" />
        </div>

      </div>

      {/* Top accent */}
      <div className="absolute inset-x-10 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#F47721]/70 to-transparent" />

    </section>
  );
}
