import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";
import type { PetTriageResult, PetType, UrgencyLevel } from "@/lib/clinic-data";

export const runtime = "nodejs";

const VALID_PET_TYPES: PetType[] = ["Cat", "Dog", "Bird", "Other"];
const VALID_URGENCIES: UrgencyLevel[] = ["Low", "Moderate", "Urgent Emergency"];

const SYSTEM_PROMPT = `You are a cautious, experienced veterinary triage assistant supporting Dr. Meer at Meer PetVet Clinic in Peshawar, Pakistan.
Your job is to inspect an uploaded pet photo together with the owner's pet details and symptom notes, and return a preliminary visual triage report in strict JSON.

Clinical rules:
1. Be cautious and objective. Describe only what is visibly observable in the image (e.g., redness, crusts, hair loss, eye/ear discharge, swelling, wound edges, posture, coat matting) without claiming a definitive medical diagnosis.
2. Provide 2 to 4 plausible preliminary possibilities in "possibleConditions" phrased cautiously (e.g., "Possible fungal dermatitis (ringworm) or allergic skin irritation").
3. Assign "urgencyLevel" strictly as one of: "Low", "Moderate", or "Urgent Emergency".
   - Use "Urgent Emergency" for visible severe trauma, active bleeding, deep lacerations, open-mouth breathing/respiratory distress, severe lethargy/collapse, swollen abdomen, severe eye injury, or suspected poisoning/urinary blockage mentioned in notes.
   - Use "Moderate" for localized infections, eye/ear discharge, skin lesions, limping, mild wounds, or persistent discomfort needing prompt same-day or next-day vet attention.
   - Use "Low" for mild cosmetic issues, minor dry skin, routine coat/dental check questions, or calm appearance with mild non-urgent notes.
4. In "immediateCareTips", give 3 to 4 safe, non-prescription comfort and hygiene steps (e.g., keeping the area clean/dry, preventing scratching with an e-collar, isolating from other pets if contagious skin signs appear, offering fresh water). NEVER prescribe antibiotics, steroids, or human medications.
5. In "recommendedNextStep", give clear practical guidance for an in-person exam at Meer PetVet Clinic Peshawar.`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    possibleConditions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "2 to 4 preliminary possibilities based on visual signs.",
    },
    urgencyLevel: {
      type: Type.STRING,
      enum: ["Low", "Moderate", "Urgent Emergency"],
      description: "Preliminary triage urgency category.",
    },
    visualObservations: {
      type: Type.STRING,
      description:
        "Clear, objective description of visible signs in the pet photo.",
    },
    immediateCareTips: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description:
        "Safe, non-medical comfort and hygiene steps while awaiting a veterinarian.",
    },
    recommendedNextStep: {
      type: Type.STRING,
      description: "Actionable clinical next step for the pet owner.",
    },
  },
  required: [
    "possibleConditions",
    "urgencyLevel",
    "visualObservations",
    "immediateCareTips",
    "recommendedNextStep",
  ],
};

function sanitizePetType(value: unknown): PetType {
  if (typeof value === "string" && VALID_PET_TYPES.includes(value as PetType)) {
    return value as PetType;
  }
  return "Cat";
}

function buildDemoFallback(
  petType: PetType,
  petAge: string,
  symptomsNotes: string
): PetTriageResult {
  const notesLower = symptomsNotes.toLowerCase();
  const urgentKeywords = [
    "bleed",
    "blood",
    "breath",
    "panting",
    "chok",
    "poison",
    "seizure",
    "collapse",
    "urinate",
    "blocked",
    "fall",
    "fracture",
  ];
  const isUrgent = urgentKeywords.some((kw) => notesLower.includes(kw));

  const ageLabel = petAge.trim() ? petAge.trim() : "adult";

  if (isUrgent) {
    return {
      isDemoMode: true,
      urgencyLevel: "Urgent Emergency",
      visualObservations: `Preview triage mode active (no GEMINI_API_KEY configured). Based on your submitted ${ageLabel} ${petType.toLowerCase()} photo and urgent symptom notes ("${symptomsNotes.trim() || "acute distress"}"), immediate in-clinic veterinary stabilization is prioritized over remote visual inspection.`,
      possibleConditions: [
        "Acute trauma, respiratory distress, or systemic emergency requiring direct exam",
        "Potential pain, shock, or internal obstruction that cannot be ruled out visually",
        "Acute toxic or infectious reaction needing vital sign monitoring",
      ],
      immediateCareTips: [
        "Keep your pet calm, warm, and still inside a secure carrier with minimal handling.",
        "Do NOT administer any human painkillers (such as paracetamol or ibuprofen), which are toxic to cats and dogs.",
        "Clear any tight collars and ensure unobstructed airflow during transport.",
        "Call Meer PetVet Clinic immediately while on your way so triage staff can prepare.",
      ],
      recommendedNextStep:
        "Proceed to Meer PetVet Clinic at Alnoor Plaza, Dilzak Road, near Auqaf Plaza / Sheikh Pansar in Rafiq Town, Peshawar immediately or tap 'Send Report to Dr. Meer on WhatsApp' so our emergency team can prepare for your arrival.",
    };
  }

  return {
    isDemoMode: true,
    urgencyLevel: "Moderate",
    visualObservations: `Preview triage mode active (configure GEMINI_API_KEY in .env.local for live Gemini 2.5 Flash vision analysis). Image received for your ${ageLabel} ${petType.toLowerCase()}${
      symptomsNotes.trim()
        ? ` with reported notes: "${symptomsNotes.trim()}"`
        : ""
    }. A veterinarian should evaluate localized coat, skin, eye, or ear changes directly under clinical lighting.`,
    possibleConditions: [
      petType === "Cat"
        ? "Localized feline dermatophytosis (fungal skin patch) or allergic irritation"
        : "Superficial dermatitis, localized irritation, or ectoparasite reaction",
      "Mild conjunctival/ear canal inflammation or grooming-related sensitivity",
      "Early localized infection requiring targeted veterinary microscopy or Wood's lamp check",
    ],
    immediateCareTips: [
      "Prevent licking or scratching the affected area (use a soft protective e-collar if available).",
      "Keep the area clean and dry; avoid applying human creams, essential oils, or home antiseptics.",
      "Separate bedding and combs if multiple pets share the home until a vet rules out contagious ringworm or mites.",
      "Monitor appetite, hydration, and litter box or bathroom habits over the next 12–24 hours.",
    ],
    recommendedNextStep:
      "Schedule a same-day or next-day diagnostic checkup with Dr. Meer at Meer PetVet Clinic Peshawar, or send this summary via WhatsApp for quick scheduling guidance.",
  };
}

function normalizeAiResponse(raw: unknown): PetTriageResult {
  const data = (raw && typeof raw === "object" ? raw : {}) as Record<
    string,
    unknown
  >;

  const urgency = VALID_URGENCIES.includes(data.urgencyLevel as UrgencyLevel)
    ? (data.urgencyLevel as UrgencyLevel)
    : "Moderate";

  const possibleConditions = Array.isArray(data.possibleConditions)
    ? data.possibleConditions
        .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
        .slice(0, 4)
    : ["Requires direct clinical examination by a licensed veterinarian"];

  const immediateCareTips = Array.isArray(data.immediateCareTips)
    ? data.immediateCareTips
        .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
        .slice(0, 5)
    : [
        "Keep your pet calm and comfortable in a quiet space.",
        "Avoid administering human medications without veterinary guidance.",
      ];

  const visualObservations =
    typeof data.visualObservations === "string" &&
    data.visualObservations.trim().length > 0
      ? data.visualObservations.trim()
      : "Image reviewed. Please consult Dr. Meer for an in-person clinical assessment.";

  const recommendedNextStep =
    typeof data.recommendedNextStep === "string" &&
    data.recommendedNextStep.trim().length > 0
      ? data.recommendedNextStep.trim()
      : "Book an appointment at Meer PetVet Clinic Peshawar for a physical examination.";

  return {
    possibleConditions,
    urgencyLevel: urgency,
    visualObservations,
    immediateCareTips,
    recommendedNextStep,
    isDemoMode: false,
  };
}

export async function POST(request: NextRequest) {
  try {
    let base64Data = "";
    let mimeType = "image/jpeg";
    let petType: PetType = "Cat";
    let petAge = "";
    let symptomsNotes = "";

    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const file = formData.get("image");
      petType = sanitizePetType(formData.get("petType"));
      petAge = String(formData.get("petAge") || "").slice(0, 80);
      symptomsNotes = String(formData.get("symptomsNotes") || "").slice(0, 800);

      if (file instanceof File && file.size > 0) {
        if (file.size > 10 * 1024 * 1024) {
          return NextResponse.json(
            { error: "Image is too large. Please upload an image under 10 MB." },
            { status: 400 }
          );
        }
        const arrayBuffer = await file.arrayBuffer();
        base64Data = Buffer.from(arrayBuffer).toString("base64");
        mimeType = file.type || "image/jpeg";
      }
    } else {
      const body = (await request.json()) as {
        imageBase64?: string;
        mimeType?: string;
        petType?: string;
        petAge?: string;
        symptomsNotes?: string;
      };
      petType = sanitizePetType(body.petType);
      petAge = String(body.petAge || "").slice(0, 80);
      symptomsNotes = String(body.symptomsNotes || "").slice(0, 800);

      if (body.imageBase64) {
        const dataUrlMatch = body.imageBase64.match(
          /^data:([^;]+);base64,(.+)$/
        );
        if (dataUrlMatch) {
          mimeType = dataUrlMatch[1];
          base64Data = dataUrlMatch[2];
        } else {
          base64Data = body.imageBase64;
          if (body.mimeType) mimeType = body.mimeType;
        }
      }
    }

    if (!base64Data) {
      return NextResponse.json(
        { error: "Please upload or capture a photo of your pet first." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      const demoResult = buildDemoFallback(petType, petAge, symptomsNotes);
      return NextResponse.json(demoResult, { status: 200 });
    }

    const ai = new GoogleGenAI({ apiKey });

    const userContextText = [
      `Pet Type: ${petType}`,
      `Pet Age: ${petAge || "Not specified"}`,
      `Owner Notes / Symptoms: ${symptomsNotes || "No extra notes provided"}`,
      "Please analyze the attached photo cautiously and return the structured JSON triage report.",
    ].join("\n");

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            { text: userContextText },
            {
              inlineData: {
                mimeType,
                data: base64Data,
              },
            },
          ],
        },
      ],
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
        temperature: 0.2,
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("Empty response returned from Gemini API.");
    }

    const parsed = JSON.parse(responseText);
    const normalized = normalizeAiResponse(parsed);

    return NextResponse.json(normalized, { status: 200 });
  } catch (error) {
    console.error("Error in /api/analyze-pet:", error);
    return NextResponse.json(
      {
        error:
          "Unable to analyze the image right now. Please try another clear photo or contact Meer PetVet Clinic directly on WhatsApp.",
      },
      { status: 500 }
    );
  }
}
