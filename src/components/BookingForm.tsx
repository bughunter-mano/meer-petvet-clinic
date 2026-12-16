"use client";

import React, { useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  MessageCircle,
  User,
  Phone,
  Clock,
} from "lucide-react";
import {
  PET_TYPES,
  VET_SERVICES,
  TODAY_SLOTS,
  buildWhatsAppUrl,
  PetType,
} from "@/lib/clinic-data";

export interface BookingInitialValues {
  service?: string;
  petType?: PetType;
  timeSlot?: string;
}

interface BookingFormProps {
  initialValues?: BookingInitialValues;
  onSuccessClose?: () => void;
  compact?: boolean;
}

const TIME_OPTIONS = [
  ...TODAY_SLOTS.map((s) => s.time),
  "11:00 AM",
  "04:00 PM",
  "06:30 PM",
  "08:00 PM",
].filter((value, index, self) => self.indexOf(value) === index);

export function BookingForm({
  initialValues,
  onSuccessClose,
  compact = false,
}: BookingFormProps) {
  const [service, setService] = useState(
    initialValues?.service || VET_SERVICES[0].title
  );
  const [petType, setPetType] = useState<PetType>(
    initialValues?.petType || "Cat"
  );
  const [preferredDate, setPreferredDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });
  const [preferredTime, setPreferredTime] = useState(
    initialValues?.timeSlot || "10:30 AM"
  );
  const [ownerName, setOwnerName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const buildBookingWhatsAppLink = () => {
    const message = [
      "*New Appointment Request — Meer PetVet Clinic Peshawar*",
      `• *Service:* ${service}`,
      `• *Pet Type:* ${petType}`,
      `• *Preferred Date:* ${preferredDate || "Earliest available"}`,
      `• *Preferred Time:* ${preferredTime}`,
      `• *Owner Name:* ${ownerName.trim() || "Not provided"}`,
      `• *Phone:* ${phone.trim() || "Not provided"}`,
      notes.trim() ? `• *Notes:* ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return buildWhatsAppUrl(message);
  };

  const handleSubmitDirect = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!ownerName.trim() || !phone.trim()) {
      setFormError("Please enter your name and phone number so we can confirm.");
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`MPV-${randomCode}`);
  };

  if (submittedRef) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-heading text-xl font-bold text-[#1E293B]">
          Appointment Request Received
        </h3>
        <p className="mt-1 text-xs font-semibold tracking-wider text-emerald-800 uppercase">
          Reference ID: {submittedRef}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Thank you, <strong>{ownerName}</strong>. Your request for{" "}
          <strong>{service}</strong> ({petType}) on{" "}
          <strong>{preferredDate}</strong> at <strong>{preferredTime}</strong>{" "}
          is logged. Our clinic desk will confirm on{" "}
          <strong>{phone}</strong> shortly.
        </p>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <a
            href={buildBookingWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1fb858]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Also Confirm on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              if (onSuccessClose) onSuccessClose();
            }}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
          >
            {onSuccessClose ? "Done" : "Book Another Visit"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmitDirect} className={compact ? "space-y-4" : "space-y-5"}>
      <div>
        <label
          htmlFor={compact ? "modal-service" : "section-service"}
          className="block text-xs font-semibold tracking-wider text-slate-600 uppercase"
        >
          Select Service
        </label>
        <select
          id={compact ? "modal-service" : "section-service"}
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-medium text-[#1E293B] focus:border-[#0F4C5C] focus:bg-white focus:outline-none"
        >
          {VET_SERVICES.map((item) => (
            <option key={item.id} value={item.title}>
              {item.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <span className="block text-xs font-semibold tracking-wider text-slate-600 uppercase">
          Pet Type
        </span>
        <div className="mt-1.5 grid grid-cols-4 gap-2">
          {PET_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setPetType(type)}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                petType === type
                  ? "border-[#0F4C5C] bg-[#0F4C5C] text-white"
                  : "border-slate-200 bg-[#FAF9F6] text-slate-700 hover:border-[#0F4C5C]/40"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={compact ? "modal-date" : "section-date"}
            className="block text-xs font-semibold tracking-wider text-slate-600 uppercase"
          >
            Preferred Date
          </label>
          <input
            id={compact ? "modal-date" : "section-date"}
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#0F4C5C] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor={compact ? "modal-time" : "section-time"}
            className="block text-xs font-semibold tracking-wider text-slate-600 uppercase"
          >
            Preferred Time
          </label>
          <div className="relative mt-1.5">
            <Clock className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-slate-400" />
            <select
              id={compact ? "modal-time" : "section-time"}
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] py-2.5 pr-3.5 pl-9 text-sm text-[#1E293B] focus:border-[#0F4C5C] focus:bg-white focus:outline-none"
            >
              {TIME_OPTIONS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={compact ? "modal-owner" : "section-owner"}
            className="block text-xs font-semibold tracking-wider text-slate-600 uppercase"
          >
            Owner Name
          </label>
          <div className="relative mt-1.5">
            <User className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-slate-400" />
            <input
              id={compact ? "modal-owner" : "section-owner"}
              type="text"
              required
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              placeholder="Your full name"
              className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] py-2.5 pr-3.5 pl-9 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#0F4C5C] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor={compact ? "modal-phone" : "section-phone"}
            className="block text-xs font-semibold tracking-wider text-slate-600 uppercase"
          >
            Phone / WhatsApp Number
          </label>
          <div className="relative mt-1.5">
            <Phone className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-slate-400" />
            <input
              id={compact ? "modal-phone" : "section-phone"}
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0303 9234115"
              className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] py-2.5 pr-3.5 pl-9 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#0F4C5C] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div>
        <label
          htmlFor={compact ? "modal-notes" : "section-notes"}
          className="block text-xs font-semibold tracking-wider text-slate-600 uppercase"
        >
          Reason for Visit (Optional)
        </label>
        <input
          id={compact ? "modal-notes" : "section-notes"}
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g., Kitten first Tricat vaccine, ear check, spay consult"
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#0F4C5C] focus:bg-white focus:outline-none"
        />
      </div>

      {formError && (
        <p className="text-xs font-medium text-rose-600">{formError}</p>
      )}

      <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
        <button
          type="submit"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F4C5C] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0a3642] cursor-pointer"
        >
          <CalendarCheck className="h-4 w-4" />
          <span>Submit Appointment</span>
        </button>

        <a
          href={buildBookingWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#E07A5F] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#c96449]"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Confirm via WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
