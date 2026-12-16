"use client";

import React from "react";
import { ShieldCheck, Clock, Cat, PhoneCall } from "lucide-react";
import { BookingForm, BookingInitialValues } from "./BookingForm";
import { CLINIC_PHONE_DISPLAY, CLINIC_PHONE_RAW } from "@/lib/clinic-data";

interface AppointmentSectionProps {
  initialValues?: BookingInitialValues;
}

export function AppointmentSection({
  initialValues,
}: AppointmentSectionProps) {
  return (
    <section
      id="book-appointment"
      className="w-full border-b border-slate-200 bg-[#FAF9F6] py-12 sm:py-14"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid gap-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-12">
          {/* Left Column Info */}
          <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#E07A5F] uppercase">
                Clinic Scheduling
              </p>
              <h2 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">
                Book Your Pet&apos;s Visit in Peshawar
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Choose a convenient consultation slot with Dr. Meer, or tap{" "}
                <strong>Confirm via WhatsApp</strong> for instant reception
                confirmation.
              </p>

              <div className="mt-6 space-y-3.5">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E7F1F3] text-[#0F4C5C]">
                    <Cat className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1E293B]">
                      Direct Cat Room Entry
                    </p>
                    <p className="text-xs text-slate-500">
                      Booked feline appointments move straight into quiet suites.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E7F1F3] text-[#0F4C5C]">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1E293B]">
                      Evening Clinic Hours
                    </p>
                    <p className="text-xs text-slate-500">
                      Open until 9:00 PM on weekdays for working pet owners.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E7F1F3] text-[#0F4C5C]">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1E293B]">
                      Upfront Fee Clarity
                    </p>
                    <p className="text-xs text-slate-500">
                      Diagnostics and procedures are discussed clearly first.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#0F4C5C] p-5 text-white">
              <p className="text-xs font-semibold tracking-wider text-white/75 uppercase">
                Urgent Trauma or Poisoning?
              </p>
              <p className="mt-1 text-sm font-medium">
                Skip the form and call our clinic desk directly.
              </p>
              <a
                href={`tel:${CLINIC_PHONE_RAW}`}
                className="mt-3 inline-flex items-center gap-2 rounded-lg bg-[#E07A5F] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#c96449]"
              >
                <PhoneCall className="h-3.5 w-3.5" />
                <span>Call {CLINIC_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

          {/* Right Column Form Card */}
          <div className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-5 sm:p-6 lg:col-span-7">
            <BookingForm
              key={`${initialValues?.service ?? ""}-${initialValues?.petType ?? ""}-${initialValues?.timeSlot ?? ""}`}
              initialValues={initialValues}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
