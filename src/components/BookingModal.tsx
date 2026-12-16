"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CalendarCheck } from "lucide-react";
import { BookingForm, BookingInitialValues } from "./BookingForm";
import { CLINIC_ADDRESS } from "@/lib/clinic-data";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialValues?: BookingInitialValues;
}

export function BookingModal({
  isOpen,
  onClose,
  initialValues,
}: BookingModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Book Veterinary Appointment"
            className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 bg-[#FAF9F6] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F4C5C] text-white">
                  <CalendarCheck className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-heading text-lg font-bold text-[#1E293B]">
                    Book Clinic Appointment
                  </h2>
                  <p className="text-xs text-slate-500">
                    Meer PetVet Clinic • {CLINIC_ADDRESS}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-200/60 hover:text-slate-700 cursor-pointer"
                aria-label="Close booking modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              <BookingForm
                key={`${initialValues?.service ?? ""}-${initialValues?.petType ?? ""}-${initialValues?.timeSlot ?? ""}`}
                initialValues={initialValues}
                onSuccessClose={onClose}
                compact
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
