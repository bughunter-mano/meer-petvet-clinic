"use client";

import React from "react";
import { Stethoscope, HeartHandshake, ShieldCheck, Check } from "lucide-react";
import { ClinicPhoto } from "./ClinicPhoto";

interface DoctorProfileSectionProps {
  onOpenBooking: (preselectedService?: string) => void;
  doctorImageSrc?: string | null;
  clinicRoomImageSrc?: string | null;
}

export function DoctorProfileSection({
  onOpenBooking,
  doctorImageSrc,
  clinicRoomImageSrc,
}: DoctorProfileSectionProps) {
  return (
    <section
      id="about"
      className="w-full border-b border-slate-200 bg-[#FAF9F6] py-12 sm:py-16"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Doctor profile card */}
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white lg:col-span-6">
            <div className="grid h-full sm:grid-cols-12">
              <div className="min-h-[300px] w-full bg-[#E7F1F3] sm:col-span-5">
                <ClinicPhoto
                  src={doctorImageSrc}
                  alt="Dr. Meer, Veterinarian at Meer Pet Vet Clinic Peshawar"
                  slotLabel="Dr. Meer Photo"
                  fileHint="public/images/dr-meer-transparent.png"
                  objectFit="contain"
                  className="h-full w-full p-2"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:col-span-7">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#E07A5F] uppercase">
                      Attending Veterinarian
                    </p>
                    <h2 className="mt-1 font-heading text-2xl font-bold text-[#1E293B]">
                      Dr. Meer
                    </h2>
                    <p className="text-sm text-slate-600">
                      Meer Pet Vet Clinic • Peshawar
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600">
                    Providing calm, thorough veterinary consultations, diagnostics,
                    vaccinations, and soft-tissue surgeries for cats and dogs
                    with gentle clinical handling.
                  </p>

                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {[
                      "Feline & canine consultations",
                      "Diagnostic imaging & hospitalization",
                      "Minor & major surgical care",
                    ].map((cred) => (
                      <li key={cred} className="flex items-center gap-2">
                        <Check className="h-4 w-4 shrink-0 text-[#0F4C5C]" />
                        <span>{cred}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenBooking("Feline Medicine & Cat Care")}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F4C5C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0a3642] cursor-pointer"
                >
                  <Stethoscope className="h-4 w-4" />
                  <span>Book Consultation with Dr. Meer</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Clinic Suite Photo + 2 Clean Standards */}
          <div className="grid gap-5 lg:col-span-6 sm:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white sm:col-span-2">
              <div className="aspect-[21/9] w-full">
                <ClinicPhoto
                  src={clinicRoomImageSrc}
                  alt="Meer Pet Vet Clinic feline suites and care room"
                  slotLabel="Clinic Recovery Suites"
                  fileHint="public/images/clinic-interior.jpg"
                />
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E7F1F3] text-[#0F4C5C]">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <h3 className="mt-3 font-heading text-sm font-bold text-[#1E293B]">
                Gentle Cat &amp; Dog Handling
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Quiet recovery wards and stress-free consultations designed around
                your pet&apos;s comfort.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E7F1F3] text-[#0F4C5C]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-3 font-heading text-sm font-bold text-[#1E293B]">
                Clean &amp; Sterile Clinic
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Sanitized exam tables, sterilized surgical tools, and cold-chain
                verified vaccines.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
