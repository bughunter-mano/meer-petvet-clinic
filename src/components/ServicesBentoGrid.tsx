"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cat,
  Syringe,
  Scissors,
  Sparkles,
  ScanLine,
  Siren,
  ArrowUpRight,
  X,
  CheckCircle2,
  Clock,
  Info,
  CalendarCheck,
  House,
  ShoppingBag,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  VET_SERVICES,
  VetService,
} from "@/lib/clinic-data";

interface ServicesBentoGridProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "feline-medicine": <Cat className="h-5 w-5" />,
  "vaccinations-deworming": <Syringe className="h-5 w-5" />,
  "soft-tissue-surgery": <Scissors className="h-5 w-5" />,
  "dental-grooming": <Sparkles className="h-5 w-5" />,
  "diagnostics-ultrasound": <ScanLine className="h-5 w-5" />,
  "emergency-trauma": <Siren className="h-5 w-5" />,
  "home-veterinary-visit": <House className="h-5 w-5" />,
  "pet-food-accessories-delivery": <ShoppingBag className="h-5 w-5" />,
};

export function ServicesBentoGrid({
  onSelectServiceForBooking,
}: ServicesBentoGridProps) {
  const [activeService, setActiveService] = useState<VetService | null>(null);

  return (
    <section
      id="services"
      className="w-full border-b border-slate-200 bg-[#FAF9F6] py-12 sm:py-14"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#E07A5F] uppercase">
              Clinic Departments
            </p>
            <h2 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">
              Veterinary &amp; Feline Services in Peshawar
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Select any department to read visit preparation notes or schedule an
              appointment with Dr. Meer.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectServiceForBooking("Feline Medicine & Cat Care")}
            className="inline-flex items-center gap-2 self-start rounded-lg border border-[#0F4C5C]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F4C5C] transition hover:border-[#0F4C5C] md:self-auto cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>Book Any Service</span>
          </button>
        </div>

        {/* Full-Width 3-Row Bento Grid (2+1, 1+2, 1+2) */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {VET_SERVICES.map((service) => {
            const isFeatured = Boolean(service.featured);
            const isUrgent = Boolean(service.urgent);

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveService(service)}
                className={`group flex flex-col justify-between rounded-xl border p-6 text-left transition-all hover:shadow-md cursor-pointer ${
                  isUrgent
                    ? "border-[#E07A5F]/40 bg-[#FFF9F7] hover:border-[#E07A5F] lg:col-span-2"
                    : isFeatured
                      ? "border-[#0F4C5C]/20 bg-white hover:border-[#0F4C5C] lg:col-span-2"
                      : "border-slate-200 bg-white hover:border-[#0F4C5C]/50"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                        isUrgent
                          ? "bg-[#E07A5F] text-white"
                          : "bg-[#0F4C5C] text-white"
                      }`}
                    >
                      {SERVICE_ICONS[service.id]}
                    </div>
                    <span
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                        isUrgent
                          ? "bg-[#E07A5F]/15 text-[#c96449]"
                          : "bg-[#E7F1F3] text-[#0F4C5C]"
                      }`}
                    >
                      {service.badge}
                    </span>
                  </div>

                  <p className="mt-4 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    {service.subtitle}
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-bold text-[#1E293B] group-hover:text-[#0F4C5C]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <Clock className="h-3.5 w-3.5" />
                    Visit: {service.duration}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 ${
                      isUrgent ? "text-[#E07A5F]" : "text-[#0F4C5C]"
                    }`}
                  >
                    Details &amp; Prep
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Service Detail Drawer */}
      <AnimatePresence>
        {activeService && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveService(null)}
              className="fixed inset-0 bg-slate-900/45 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="relative z-10 flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
              aria-label={activeService.title}
            >
              <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                      activeService.urgent
                        ? "bg-[#E07A5F] text-white"
                        : "bg-[#0F4C5C] text-white"
                    }`}
                  >
                    {SERVICE_ICONS[activeService.id]}
                  </div>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                      {activeService.subtitle}
                    </p>
                    <h3 className="font-heading text-xl font-bold text-[#1E293B]">
                      {activeService.title}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                  aria-label="Close drawer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-md bg-[#E7F1F3] px-3 py-1 text-xs font-semibold text-[#0F4C5C]">
                    {activeService.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                    <Clock className="h-3.5 w-3.5" />
                    Duration: {activeService.duration}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-slate-600">
                  {activeService.description}
                </p>

                <div>
                  <h4 className="font-heading text-sm font-bold text-[#1E293B]">
                    What&apos;s Included
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeService.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C5C]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-slate-200 bg-[#FAF9F6] p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#0F4C5C]">
                    <Info className="h-4 w-4" />
                    <span>Service Note</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {activeService.prepNote}
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-200 bg-[#FAF9F6] px-6 py-4">
                {activeService.id === "pet-food-accessories-delivery" ? (
                  <a
                    href={buildWhatsAppUrl(
                      "Assalam-o-Alaikum Meer PetVet Clinic. I would like to order pet food or accessories for home delivery. Items: ____. My area: ____. Please confirm availability, delivery coverage, and charges."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1fb858]"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Order on WhatsApp</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      const title = activeService.title;
                      setActiveService(null);
                      onSelectServiceForBooking(title);
                    }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#E07A5F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c96449] cursor-pointer"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    <span>Book {activeService.title}</span>
                  </button>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
