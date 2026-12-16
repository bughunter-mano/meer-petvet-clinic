"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarClock, Camera, ArrowRight } from "lucide-react";

interface HeroSectionProps {
  onOpenBooking: (preselectedService?: string) => void;
  heroVideo?: string | null;
  heroSlides: string[];
}

export function HeroSection({
  onOpenBooking,
  heroVideo,
  heroSlides,
}: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (heroVideo || heroSlides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroVideo, heroSlides.length]);

  const currentSlide = heroSlides[activeSlide] || null;

  return (
    <section
      id="top"
      className="relative flex min-h-[76vh] w-full items-center overflow-hidden bg-[#0B2E38] text-white"
    >
      {/* Background Video or Smooth Animated Clinic Image Reel */}
      {heroVideo ? (
        <video
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : currentSlide ? (
        <AnimatePresence mode="sync">
          <motion.img
            key={currentSlide}
            src={currentSlide}
            alt="Meer Pet Vet Clinic Peshawar care scene"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.1, ease: "easeInOut" },
              scale: { duration: 6, ease: "easeOut" },
            }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>
      ) : null}

      {/* Clean Editorial Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#08242C]/90 via-[#0F4C5C]/70 to-[#08242C]/35"
      />

      {/* Spacious, Uncluttered Hero Foreground */}
      <div className="relative z-10 w-full px-4 py-16 sm:px-8 lg:px-12 xl:px-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-[#F5B7A6] uppercase">
            Meer Pet Vet Clinic • Peshawar
          </p>

          <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            Healthy Pets,
            <br />
            Happy Lives
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
            Compassionate, professional veterinary care for dogs and cats under
            one roof — consultations, vaccinations, diagnostics, surgeries, and
            grooming.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E07A5F] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-[#c96449] cursor-pointer"
            >
              <CalendarClock className="h-4 w-4" />
              <span>Book Clinic Visit</span>
            </button>

            <a
              href="#ai-scanner"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
            >
              <Camera className="h-4 w-4 text-[#F5B7A6]" />
              <span>AI Pet Photo Check</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Subtle Slide Indicators */}
      {!heroVideo && heroSlides.length > 1 && (
        <div className="absolute right-6 bottom-6 z-10 flex items-center gap-2 sm:right-12">
          {heroSlides.map((slide, idx) => (
            <button
              key={slide}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Show clinic photo ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === activeSlide
                  ? "w-7 bg-[#E07A5F]"
                  : "w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
