"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  Upload,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Loader2,
  X,
  MessageCircle,
  RefreshCw,
  Video,
  CalendarCheck,
  Stethoscope,
  Info,
  Sun,
  Focus,
  FileText,
} from "lucide-react";
import {
  PET_TYPES,
  PetTriageResult,
  PetType,
  UrgencyLevel,
  buildWhatsAppUrl,
} from "@/lib/clinic-data";

interface AiPetScannerProps {
  onBookFromTriage: (petType: PetType) => void;
}

async function compressImageToJpegDataUrl(
  source: File | Blob,
  maxDimension = 1280
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read image file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.86));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(source);
  });
}

function getUrgencyBadgeStyles(level: UrgencyLevel) {
  switch (level) {
    case "Low":
      return {
        container: "border-emerald-200 bg-emerald-50 text-emerald-800",
        icon: <CheckCircle2 className="h-4 w-4 text-emerald-600" />,
        label: "Low Urgency • Routine Monitoring",
      };
    case "Moderate":
      return {
        container: "border-amber-200 bg-amber-50 text-amber-900",
        icon: <AlertTriangle className="h-4 w-4 text-amber-600" />,
        label: "Moderate • Vet Visit Advised",
      };
    case "Urgent Emergency":
      return {
        container: "border-rose-300 bg-rose-50 text-rose-900",
        icon: <ShieldAlert className="h-4 w-4 text-rose-600" />,
        label: "Urgent Emergency • Immediate Care",
      };
  }
}

export function AiPetScanner({ onBookFromTriage }: AiPetScannerProps) {
  const [petType, setPetType] = useState<PetType>("Cat");
  const [petAge, setPetAge] = useState("");
  const [symptomsNotes, setSymptomsNotes] = useState("");

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [triageResult, setTriageResult] = useState<PetTriageResult | null>(null);

  const [webcamOpen, setWebcamOpen] = useState(false);
  const [webcamError, setWebcamError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);

  const stopWebcamStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopWebcamStream();
    };
  }, []);

  const handleImageFile = async (file: File) => {
    setErrorMessage(null);
    if (!file.type.startsWith("image/")) {
      setErrorMessage("Please select a valid image file (JPG, PNG, or WEBP).");
      return;
    }
    try {
      const compressedDataUrl = await compressImageToJpegDataUrl(file);
      setImagePreview(compressedDataUrl);
      setTriageResult(null);
    } catch {
      setErrorMessage("Could not process that image. Please try another photo.");
    }
  };

  const openWebcamModal = async () => {
    setWebcamError(null);
    setWebcamOpen(true);

    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setWebcamError(
        "Live webcam access is unavailable in this browser. Please use Upload File or mobile camera capture instead."
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment", width: { ideal: 1280 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch {
      setWebcamError(
        "Camera permission was denied or no webcam was detected. You can still upload a photo from your device."
      );
    }
  };

  const closeWebcamModal = () => {
    stopWebcamStream();
    setWebcamOpen(false);
    setWebcamError(null);
  };

  const captureFromWebcam = () => {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.88);
    setImagePreview(dataUrl);
    setTriageResult(null);
    setErrorMessage(null);
    closeWebcamModal();
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imagePreview) {
      setErrorMessage("Please capture or upload a clear photo of your pet first.");
      return;
    }

    setIsAnalyzing(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/analyze-pet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: imagePreview,
          mimeType: "image/jpeg",
          petType,
          petAge,
          symptomsNotes,
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(
          payload.error || "Analysis failed. Please try again."
        );
      }

      setTriageResult(payload as PetTriageResult);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong analyzing the image."
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setImagePreview(null);
    setTriageResult(null);
    setErrorMessage(null);
  };

  const buildDoctorWhatsAppLink = () => {
    if (!triageResult) {
      return buildWhatsAppUrl(
        "Assalam-o-Alaikum Dr. Meer, I would like to consult regarding my pet."
      );
    }

    const lines = [
      "*Meer PetVet Clinic Peshawar — Visual Triage Summary*",
      `• *Pet Type:* ${petType}`,
      `• *Age:* ${petAge.trim() || "Not specified"}`,
      `• *Urgency Level:* ${triageResult.urgencyLevel}`,
      symptomsNotes.trim() ? `• *Owner Notes:* ${symptomsNotes.trim()}` : "",
      "",
      `*Observations:* ${triageResult.visualObservations}`,
      "",
      "*Preliminary Possibilities:*",
      ...triageResult.possibleConditions.map((c) => `- ${c}`),
      "",
      `*Next Step:* ${triageResult.recommendedNextStep}`,
      "",
      "_Please let me know the earliest clinic slot. I can send the photo here on WhatsApp too._",
    ].filter(Boolean);

    return buildWhatsAppUrl(lines.join("\n"));
  };

  const urgencyUI = triageResult
    ? getUrgencyBadgeStyles(triageResult.urgencyLevel)
    : null;

  return (
    <section
      id="ai-scanner"
      className="w-full border-b border-slate-200 bg-white py-12 sm:py-14"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#E07A5F] uppercase">
              Preliminary Photo Screening
            </p>
            <h2 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">
              AI Pet &amp; Cat Visual Symptom Checker
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
              Take or upload a clear photo of skin patches, eye or ear discharge,
              swelling, or minor wounds to check urgency before visiting our
              Alnoor Plaza clinic.
            </p>
          </div>
          <p className="text-xs text-slate-500">
            Supports mobile camera, live webcam, JPG &amp; PNG
          </p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Left Panel: Capture & Context Form */}
          <form
            onSubmit={handleAnalyze}
            className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-5 sm:p-6 lg:col-span-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-base font-bold text-[#1E293B]">
                1. Pet Photo
              </h3>
              {imagePreview && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 transition hover:text-[#E07A5F] cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Reset Photo</span>
                </button>
              )}
            </div>

            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleImageFile(file);
                e.target.value = "";
              }}
              className="hidden"
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleImageFile(file);
                e.target.value = "";
              }}
              className="hidden"
            />

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                const file = e.dataTransfer.files?.[0];
                if (file) handleImageFile(file);
              }}
              className={`mt-3 rounded-xl border-2 border-dashed transition ${
                isDragging
                  ? "border-[#0F4C5C] bg-[#E7F1F3]/60"
                  : imagePreview
                    ? "border-slate-200 bg-white"
                    : "border-slate-300 bg-white hover:border-[#0F4C5C]/50"
              }`}
            >
              {imagePreview ? (
                <div className="relative p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imagePreview}
                    alt="Uploaded pet preview for symptom check"
                    className="mx-auto max-h-64 w-full rounded-lg object-contain bg-slate-50"
                  />
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Remove selected image"
                    className="absolute top-5 right-5 rounded-full bg-slate-900/75 p-1.5 text-white transition hover:bg-slate-900 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center px-4 py-7 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#E7F1F3] text-[#0F4C5C]">
                    <Camera className="h-6 w-6" />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-[#1E293B]">
                    Drag &amp; drop a photo, or choose an option below
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Clear daylight photos of the affected area work best.
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => cameraInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F4C5C] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#0a3642] cursor-pointer"
                    >
                      <Camera className="h-3.5 w-3.5" />
                      <span>Take Photo</span>
                    </button>

                    <button
                      type="button"
                      onClick={openWebcamModal}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#1E293B] transition hover:bg-slate-50 cursor-pointer"
                    >
                      <Video className="h-3.5 w-3.5 text-[#0F4C5C]" />
                      <span>Webcam</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#1E293B] transition hover:bg-slate-50 cursor-pointer"
                    >
                      <Upload className="h-3.5 w-3.5 text-[#0F4C5C]" />
                      <span>Upload Image</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold tracking-wider text-slate-600 uppercase">
                  2. Pet Type
                </label>
                <div className="mt-1.5 grid grid-cols-4 gap-2">
                  {PET_TYPES.map((type) => {
                    const selected = petType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setPetType(type)}
                        className={`rounded-lg border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                          selected
                            ? "border-[#0F4C5C] bg-[#0F4C5C] text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:border-[#0F4C5C]/40"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="scanner-pet-age"
                    className="block text-xs font-semibold tracking-wider text-slate-600 uppercase"
                  >
                    Pet Age (Optional)
                  </label>
                  <input
                    id="scanner-pet-age"
                    type="text"
                    value={petAge}
                    onChange={(e) => setPetAge(e.target.value)}
                    placeholder="e.g., 7 months, 3 years"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#0F4C5C] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="scanner-notes"
                    className="block text-xs font-semibold tracking-wider text-slate-600 uppercase"
                  >
                    Symptoms / Duration
                  </label>
                  <input
                    id="scanner-notes"
                    type="text"
                    value={symptomsNotes}
                    onChange={(e) => setSymptomsNotes(e.target.value)}
                    placeholder="e.g., scratching left ear for 2 days"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-[#1E293B] placeholder:text-slate-400 focus:border-[#0F4C5C] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {errorMessage && (
              <div className="mt-4 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-800">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isAnalyzing}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#E07A5F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#c96449] disabled:opacity-65 cursor-pointer"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Reviewing Photo...</span>
                </>
              ) : (
                <>
                  <Stethoscope className="h-4 w-4" />
                  <span>Check Symptoms Now</span>
                </>
              )}
            </button>
          </form>

          {/* Right Panel: Medical Triage Report OR Practical Photo Checklist */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-6">
            {isAnalyzing ? (
              <div className="flex flex-1 flex-col items-center justify-center py-14 text-center">
                <Loader2 className="h-8 w-8 animate-spin text-[#0F4C5C]" />
                <h3 className="mt-4 font-heading text-lg font-bold text-[#1E293B]">
                  Reviewing Visible Indicators
                </h3>
                <p className="mt-1.5 max-w-sm text-sm text-slate-500">
                  Checking visible coat, skin, eye/ear signs, and notes for your{" "}
                  {petType.toLowerCase()}...
                </p>
              </div>
            ) : triageResult && urgencyUI ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F4C5C] text-white">
                      <Stethoscope className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#1E293B]">
                        Preliminary Triage Summary
                      </h3>
                      <p className="text-xs text-slate-500">
                        {petType}
                        {petAge.trim() ? ` • ${petAge.trim()}` : ""}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1 text-xs font-bold ${urgencyUI.container}`}
                  >
                    {urgencyUI.icon}
                    <span>{urgencyUI.label}</span>
                  </span>
                </div>

                {triageResult.isDemoMode && (
                  <div className="flex items-start gap-2 rounded-lg border border-[#0F4C5C]/20 bg-[#E7F1F3]/60 px-3.5 py-2.5 text-xs text-[#0F4C5C]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      <strong>Preview Mode:</strong> Add{" "}
                      <code className="rounded bg-white px-1 py-0.5 font-mono text-[11px]">
                        GEMINI_API_KEY
                      </code>{" "}
                      inside <code className="font-mono text-[11px]">.env.local</code>{" "}
                      to enable live Gemini vision analysis.
                    </span>
                  </div>
                )}

                <div>
                  <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Visual Observations
                  </h4>
                  <p className="mt-1.5 rounded-lg border border-slate-200 bg-[#FAF9F6] p-3.5 text-sm leading-relaxed text-slate-700">
                    {triageResult.visualObservations}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Possible Preliminary Causes
                  </h4>
                  <ul className="mt-1.5 space-y-1.5">
                    {triageResult.possibleConditions.map((cond) => (
                      <li
                        key={cond}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F4C5C]" />
                        <span>{cond}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Safe Care Steps Before Visit
                  </h4>
                  <ul className="mt-1.5 space-y-1.5">
                    {triageResult.immediateCareTips.map((tip) => (
                      <li
                        key={tip}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-[#0F4C5C]/20 bg-[#E7F1F3]/45 p-3.5">
                  <p className="text-xs font-bold tracking-wider text-[#0F4C5C] uppercase">
                    Recommended Next Step
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#1E293B]">
                    {triageResult.recommendedNextStep}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                  <a
                    href={buildDoctorWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1fb858]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send Report to Dr. Meer on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onBookFromTriage(petType)}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#0F4C5C] bg-white px-4 py-3 text-sm font-semibold text-[#0F4C5C] transition hover:bg-[#E7F1F3]/50 cursor-pointer"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    <span>Book Clinic Visit</span>
                  </button>
                </div>

                <p className="border-t border-slate-100 pt-3 text-[11px] leading-relaxed text-slate-500">
                  <strong>Medical Disclaimer:</strong> This screening provides
                  preliminary guidance only and does not replace an in-person
                  examination by a licensed veterinarian.
                </p>
              </motion.div>
            ) : (
              <div className="flex flex-1 flex-col justify-between space-y-5">
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#1E293B]">
                    Tips for an Accurate Photo Check
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Follow these quick steps so Dr. Meer and the visual screener
                    can read the affected area clearly:
                  </p>

                  <div className="mt-4 space-y-3">
                    <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-[#FAF9F6] p-3.5">
                      <Sun className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C5C]" />
                      <div>
                        <p className="text-sm font-semibold text-[#1E293B]">
                          Use Natural Window Light
                        </p>
                        <p className="text-xs text-slate-500">
                          Avoid harsh camera flash, which washes out redness,
                          skin crusts, or eye discharge.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-[#FAF9F6] p-3.5">
                      <Focus className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C5C]" />
                      <div>
                        <p className="text-sm font-semibold text-[#1E293B]">
                          Part Fur Gently &amp; Hold Steady
                        </p>
                        <p className="text-xs text-slate-500">
                          For skin patches or ticks, gently part the fur with clean
                          fingers so the skin surface is in focus.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-[#FAF9F6] p-3.5">
                      <FileText className="mt-0.5 h-5 w-5 shrink-0 text-[#0F4C5C]" />
                      <div>
                        <p className="text-sm font-semibold text-[#1E293B]">
                          Mention Appetite &amp; Behavior
                        </p>
                        <p className="text-xs text-slate-500">
                          Include how long symptoms started and whether your cat is
                          eating, drinking, and using the litter box normally.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950">
                  <strong>Emergency Note:</strong> If your pet has trouble
                  breathing, active bleeding, repeated vomiting, or cannot urinate,
                  call Meer PetVet Clinic immediately instead of waiting.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Desktop Webcam Capture Modal */}
      <AnimatePresence>
        {webcamOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeWebcamModal}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-lg overflow-hidden rounded-xl bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                <div className="flex items-center gap-2">
                  <Video className="h-5 w-5 text-[#0F4C5C]" />
                  <h3 className="font-heading text-base font-bold text-[#1E293B]">
                    Live Camera Capture
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeWebcamModal}
                  className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                  aria-label="Close camera modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-5">
                {webcamError ? (
                  <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                    {webcamError}
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-lg bg-slate-900">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="aspect-video w-full object-cover"
                    />
                  </div>
                )}

                <div className="mt-4 flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={closeWebcamModal}
                    className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  {!webcamError && (
                    <button
                      type="button"
                      onClick={captureFromWebcam}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#E07A5F] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#c96449] cursor-pointer"
                    >
                      <Camera className="h-4 w-4" />
                      <span>Capture Photo</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
