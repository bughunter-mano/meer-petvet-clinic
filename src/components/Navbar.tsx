"use client";

import React, { useState } from "react";
import { Menu, X, CalendarCheck } from "lucide-react";
import { ClinicLogo } from "./ClinicLogo";

interface NavbarProps {
  onOpenBooking: (preselectedService?: string) => void;
}

const NAV_LINKS = [
  { label: "Clinic Photos", href: "#gallery" },
  { label: "Services", href: "#services" },
  { label: "Photo Check", href: "#ai-scanner" },
  { label: "Dr. Meer", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="flex w-full items-center justify-between px-4 py-3 sm:px-8 lg:px-12 xl:px-16">
        <a href="#top" aria-label="Meer PetVet Clinic Home">
          <ClinicLogo />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-700 transition-colors hover:text-[#0F4C5C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="hidden items-center gap-2 rounded-lg bg-[#E07A5F] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c96449] sm:inline-flex cursor-pointer"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>Book Appointment</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 transition hover:bg-slate-50 lg:hidden cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden">
          <div className="flex flex-col space-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-[#FAF9F6] hover:text-[#0F4C5C]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking();
              }}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#E07A5F] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c96449] cursor-pointer"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>Book Appointment</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
