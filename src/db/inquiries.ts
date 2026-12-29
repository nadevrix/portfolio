import "server-only";

import { createHmac } from "node:crypto";
import { and, count, eq, gte, lt } from "drizzle-orm";
import { headers } from "next/headers";
import type { Locale } from "@/data/projects";
import { getDatabase, isDatabaseConfigured } from "./client";
import { contactInquiries } from "./schema";

const inquiryTypes = ["product", "collaboration", "web3", "other"] as const;
type InquiryType = (typeof inquiryTypes)[number];

export type ContactField =
  | "name"
  | "email"
  | "organization"
  | "type"
  | "message"
  | "consent";

export type ContactActionState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<ContactField, string>>;
};

const messages = {
  es: {
    success:
      "Solicitud recibida. Revisaré el contexto y te responderé por correo.",
    unavailable:
      "El formulario está temporalmente fuera de servicio. Puedes usar uno de los canales directos.",
    rateLimited:
      "Ya recibí varias solicitudes recientes desde este contacto. Intenta nuevamente más tarde o usa un canal directo.",
    invalid: "Revisa los campos indicados antes de enviar.",
    name: "Escribe un nombre de 2 a 80 caracteres.",
    email: "Escribe un correo válido.",
    organization: "La organización no puede superar 120 caracteres.",
    type: "Selecciona un tipo de conversación válido.",
    message: "Describe el contexto en 30 a 2000 caracteres.",
    consent: "Debes aceptar el uso de estos datos para recibir una respuesta.",
  },
  en: {
    success:
      "Request received. I’ll review the context and reply by email.",
    unavailable:
      "The form is temporarily unavailable. You can use one of the direct channels.",
    rateLimited:
      "I already received several recent requests from this contact. Try again later or use a direct channel.",
    invalid: "Review the highlighted fields before submitting.",
    name: "Enter a name between 2 and 80 characters.",
    email: "Enter a valid email address.",
    organization: "The organization cannot exceed 120 characters.",
    type: "Select a valid conversation type.",
    message: "Describe the context in 30 to 2000 characters.",
    consent: "You must allow this data to be used so I can reply.",
  },
} as const;

function normalizeLocale(value: string): Locale {
  return value === "en" ? "en" : "es";
}

function readText(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function normalizeMessage(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function validateInquiry(locale: Locale, formData: FormData) {
  const t = messages[locale];
  const name = readText(formData, "name");
  const email = readText(formData, "email").toLowerCase();
  const organization = readText(formData, "organization");
  const typeValue = readText(formData, "type");
  const message = normalizeMessage(readText(formData, "message"));
  const consent = formData.get("consent") === "on";
  const errors: Partial<Record<ContactField, string>> = {};

  if (name.length < 2 || name.length > 80) errors.name = t.name;
  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    errors.email = t.email;
  }
  if (organization.length > 120) errors.organization = t.organization;
  if (!inquiryTypes.includes(typeValue as InquiryType)) errors.type = t.type;
  if (message.length < 30 || message.length > 2000) errors.message = t.message;
  if (!consent) errors.consent = t.consent;

  if (Object.keys(errors).length > 0) {
    return { ok: false as const, errors };
  }

  return {
    ok: true as const,
    value: {
      name,
      email,
      organization: organization || null,
      type: typeValue as InquiryType,
      message,
    },
  };
}

function hmac(value: string, salt: string) {
  return createHmac("sha256", salt).update(value).digest("hex");
}

function getErrorCode(error: unknown): string | undefined {
  if (!error || typeof error !== "object" || !("code" in error)) return;
  return typeof error.code === "string" ? error.code : undefined;
}

export function isContactConfigured() {
  return (
    isDatabaseConfigured() &&
    typeof process.env.CONTACT_HASH_SALT === "string" &&
    process.env.CONTACT_HASH_SALT.length >= 32
  );
}

export async function createContactInquiry(
  localeValue: string,
  formData: FormData,
): Promise<ContactActionState> {
  const locale = normalizeLocale(localeValue);
  const t = messages[locale];

  // Honeypot: accept the request without persisting it or teaching bots why.
  if (readText(formData, "website")) {
    return { status: "success", message: t.success };
  }

  const validated = validateInquiry(locale, formData);
  if (!validated.ok) {
    return { status: "error", message: t.invalid, errors: validated.errors };
  }

  const salt = process.env.CONTACT_HASH_SALT;
  if (!isDatabaseConfigured() || !salt || salt.length < 32) {
    return { status: "error", message: t.unavailable };
  }

  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get("x-forwarded-for");
  const clientAddress =
    // Cloudflare sets this header itself; a visitor cannot forge it.
    requestHeaders.get("cf-connecting-ip") ||
    forwardedFor?.split(",")[0]?.trim() ||
    requestHeaders.get("x-real-ip") ||
    "unknown";
  const now = new Date();
  const normalizedEmail = validated.value.email;
  const rateLimitSubject =
    clientAddress === "unknown" ? normalizedEmail : clientAddress;
  const fingerprintHash = hmac(
    `v1:${rateLimitSubject}`,
    salt,
  );
  const hourBucket = Math.floor(now.getTime() / 3_600_000);
  const dedupeHash = hmac(
    `v1:${hourBucket}:${normalizedEmail}:${validated.value.type}:${validated.value.message.toLowerCase()}`,
    salt,
  );
  const oneHourAgo = new Date(now.getTime() - 3_600_000);
  const expiresAt = new Date(now.getTime() + 90 * 24 * 3_600_000);
  const db = getDatabase();

  try {
    const [recent] = await db
      .select({ total: count(contactInquiries.id) })
      .from(contactInquiries)
      .where(
        and(
          eq(contactInquiries.fingerprintHash, fingerprintHash),
          gte(contactInquiries.createdAt, oneHourAgo),
        ),
      );

    if ((recent?.total ?? 0) >= 3) {
      return { status: "error", message: t.rateLimited };
    }

    await db.insert(contactInquiries).values({
      ...validated.value,
      locale,
      consentAt: now,
      fingerprintHash,
      dedupeHash,
      expiresAt,
    });

    return { status: "success", message: t.success };
  } catch (error) {
    if (getErrorCode(error) === "23505") {
      return { status: "success", message: t.success };
    }

    console.error("[contact] Inquiry write failed", {
      code: getErrorCode(error) ?? "unknown",
    });
    return { status: "error", message: t.unavailable };
  }
}

export async function pruneExpiredContactInquiries(now = new Date()) {
  if (!isDatabaseConfigured()) {
    throw new Error("DATABASE_URL is not configured");
  }

  const deleted = await getDatabase()
    .delete(contactInquiries)
    .where(lt(contactInquiries.expiresAt, now))
    .returning({ id: contactInquiries.id });

  return deleted.length;
}
