"use client";

import React from "react";
import {
  MapPin,
  Clock,
  PhoneCall,
  MessageCircle,
  ExternalLink,
  Mail,
  Check,
  ArrowUpRight,
} from "lucide-react";
import {
  CLINIC_ADDRESS,
  CLINIC_FACILITIES,
  CLINIC_MAPS_URL,
  CLINIC_PHONE_DISPLAY,
  CLINIC_PHONE_RAW,
  CLINIC_SOCIALS,
  WORKING_HOURS,
  buildWhatsAppUrl,
} from "@/lib/clinic-data";
import { ClinicLogo } from "./ClinicLogo";
import { InstagramIcon, TikTokIcon } from "./SocialIcons";

export function LocationFaqFooter() {
  return (
    <>
      {/* Peshawar Location, Facilities, Contact & Working Hours (All cleanly at bottom) */}
      <section id="contact" className="w-full bg-white py-12 sm:py-16">
        <div className="grid w-full min-w-0 gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:px-12 xl:px-16">
          {/* Location & Social Media Links Card */}
          <div className="flex min-w-0 flex-col justify-between gap-6 lg:col-span-7">
            <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-[#FAF9F6] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-[#0F4C5C]">
                  <MapPin className="h-4 w-4 text-[#E07A5F]" />
                  <span>Alnoor Plaza, Rafiq Town • Peshawar, KPK</span>
                </span>

                <a
                  href={CLINIC_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F4C5C] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0a3642]"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="my-6 rounded-xl border border-slate-200 bg-white px-5 py-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E07A5F] text-white">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-heading text-base font-bold text-[#1E293B]">
                      Meer Pet Vet Clinic Peshawar
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {CLINIC_ADDRESS}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-500">
                      Healthy Pets, Happy Lives — Dogs &amp; Cats Under One Roof
                    </p>
                  </div>
                </div>
              </div>

              {/* Facilities Summary */}
              <div className="mb-6 rounded-xl border border-slate-200 bg-white p-4">
                <p className="text-xs font-bold tracking-wider text-[#0F4C5C] uppercase">
                  Our Facilities Include
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs font-medium text-slate-700 sm:grid-cols-3">
                  {CLINIC_FACILITIES.map((facility) => (
                    <span key={facility} className="flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#E07A5F]" />
                      <span>{facility}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Direct Contact & Linkable Social Media Channels */}
              <div>
                <p className="text-xs font-bold tracking-wider text-[#0F4C5C] uppercase">
                  Direct Contact &amp; Social Media
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <a
                    href={`tel:${CLINIC_PHONE_RAW}`}
                    className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm transition hover:border-[#0F4C5C]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E7F1F3] text-[#0F4C5C]">
                        <PhoneCall className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs text-slate-500">Phone / Call</p>
                        <p className="font-semibold text-[#1E293B]">
                          {CLINIC_PHONE_DISPLAY}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </a>

                  <a
                    href={buildWhatsAppUrl(
                      "Assalam-o-Alaikum Meer Pet Vet Clinic Peshawar! I would like to ask about my pet."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm transition hover:border-[#25D366]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#25D366]/15 text-[#167a3c]">
                        <MessageCircle className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs text-slate-500">WhatsApp</p>
                        <p className="font-semibold text-[#1E293B]">
                          {CLINIC_SOCIALS.whatsappDisplay}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </a>

                  <a
                    href={CLINIC_SOCIALS.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm transition hover:border-[#E07A5F]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-pink-50 text-pink-600">
                        <InstagramIcon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs text-slate-500">Instagram</p>
                        <p className="font-semibold text-[#1E293B]">
                          {CLINIC_SOCIALS.instagramHandle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </a>

                  <a
                    href={CLINIC_SOCIALS.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm transition hover:border-slate-900"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-900">
                        <TikTokIcon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs text-slate-500">TikTok</p>
                        <p className="font-semibold text-[#1E293B]">
                          {CLINIC_SOCIALS.tiktokHandle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </a>

                  <a
                    href={CLINIC_SOCIALS.emailUrl}
                    className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm transition hover:border-[#0F4C5C] sm:col-span-2"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E7F1F3] text-[#0F4C5C]">
                        <Mail className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs text-slate-500">Email</p>
                        <p className="font-semibold text-[#1E293B]">
                          {CLINIC_SOCIALS.email}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Working Hours */}
          <div className="flex min-w-0 flex-col justify-between rounded-xl border border-slate-200 bg-[#FAF9F6] p-4 sm:p-7 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E7F1F3] text-[#0F4C5C]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-heading text-xl font-bold text-[#1E293B]">
                    Clinic Working Hours
                  </h2>
                  <p className="text-xs text-slate-500">
                    Pakistan Standard Time (PKT) • Peshawar
                  </p>
                </div>
              </div>

              <div className="mt-5 divide-y divide-slate-200/80 border-y border-slate-200/80">
                {WORKING_HOURS.map((row) => (
                  <div
                    key={row.day}
                    className="flex flex-col items-start gap-1 py-3 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                  >
                    <div>
                      <p className="font-semibold text-[#1E293B]">{row.day}</p>
                      <p className="text-xs text-slate-500">{row.note}</p>
                    </div>
                    <span className="text-left font-semibold text-[#0F4C5C] sm:text-right">
                      {row.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <a
                href={`tel:${CLINIC_PHONE_RAW}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F4C5C] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0a3642]"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Call Clinic: {CLINIC_PHONE_DISPLAY}</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Assalam-o-Alaikum Dr. Meer, I have a question about my pet at Meer Pet Vet Clinic Peshawar."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#25D366]/40 bg-[#25D366]/10 px-4 py-3 text-sm font-semibold text-[#167a3c] transition hover:bg-[#25D366]/20"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Quick WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-slate-200 bg-[#0F4C5C] text-white">
        <div className="w-full px-4 pt-9 pb-24 sm:px-8 sm:pb-20 lg:px-12 xl:px-16">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="self-start rounded-lg bg-white px-4 py-2.5">
              <ClinicLogo />
            </div>

            <div className="flex flex-wrap gap-6 text-sm text-white/85">
              <a href="#gallery" className="hover:text-white">
                Clinic Photos
              </a>
              <a href="#services" className="hover:text-white">
                Services
              </a>
              <a href="#ai-scanner" className="hover:text-white">
                Photo Check
              </a>
              <a href="#about" className="hover:text-white">
                Dr. Meer
              </a>
              <a href="#book-appointment" className="hover:text-white">
                Book Visit
              </a>
            </div>

            {/* Footer Linkable Socials & Contact */}
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <a
                href={`tel:${CLINIC_PHONE_RAW}`}
                className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-3 py-1.5 text-white transition hover:bg-white/20"
              >
                <PhoneCall className="h-3.5 w-3.5 text-[#E07A5F]" />
                <span>{CLINIC_PHONE_DISPLAY}</span>
              </a>
              <a
                href={CLINIC_SOCIALS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-3 py-1.5 text-white transition hover:bg-white/20"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#E07A5F]" />
                <span>{CLINIC_SOCIALS.instagramHandle}</span>
              </a>
              <a
                href={CLINIC_SOCIALS.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-3 py-1.5 text-white transition hover:bg-white/20"
              >
                <TikTokIcon className="h-3.5 w-3.5 text-[#E07A5F]" />
                <span>{CLINIC_SOCIALS.tiktokHandle}</span>
              </a>
              <a
                href={CLINIC_SOCIALS.emailUrl}
                className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-3 py-1.5 text-white transition hover:bg-white/20"
              >
                <Mail className="h-3.5 w-3.5 text-[#E07A5F]" />
                <span>{CLINIC_SOCIALS.email}</span>
              </a>
            </div>
          </div>

          <div className="mt-7 flex flex-col justify-between gap-3 border-t border-white/15 pt-5 text-xs text-white/75 sm:flex-row sm:pr-64">
            <p>
              © {new Date().getFullYear()} Meer Pet Vet Clinic Peshawar. All
              rights reserved.
            </p>
            <p>{CLINIC_ADDRESS}</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick-Chat Button */}
      <a
        href={buildWhatsAppUrl(
          "Assalam-o-Alaikum Meer Pet Vet Clinic Peshawar! I would like to ask about my pet."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Meer Pet Vet Clinic on WhatsApp"
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-slate-900/20 transition hover:scale-105 hover:bg-[#1fb858]"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp: {CLINIC_PHONE_DISPLAY}</span>
      </a>
    </>
  );
}
