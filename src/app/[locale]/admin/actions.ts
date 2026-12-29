"use server";

import "server-only";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_URL, beginAdminOAuth, endAdminSession } from "@/auth/admin";
import {
  deleteAdminInquiry,
  isInquiryStatus,
  updateAdminInquiryStatus,
} from "@/db/admin-inquiries";
import {
  isArcadePlayerStatus,
  updateAdminArcadePlayerStatus,
  updateAdminArcadeRunVisibility,
} from "@/db/admin-arcade";

function normalizeLocale(value: string) {
  return value === "en" ? "en" : "es";
}

export async function startGithubLogin(localeValue: string) {
  const locale = normalizeLocale(localeValue);
  const host = (await headers()).get("host");
  let authorizeUrl: URL;

  // GitHub vuelve siempre a ADMIN_URL y la cookie de estado no pasa de una
  // dirección a otra: el ingreso tiene que empezar en la misma donde termina.
  if (host !== new URL(ADMIN_URL).host) {
    redirect(`${ADMIN_URL}/${locale}/admin`);
  }

  try {
    authorizeUrl = await beginAdminOAuth(locale);
  } catch {
    redirect(`/${locale}/admin?auth=unavailable`);
  }

  redirect(authorizeUrl.toString());
}

export async function logoutAdmin(localeValue: string) {
  const locale = normalizeLocale(localeValue);
  await endAdminSession();
  redirect(`/${locale}/admin`);
}

function readInquiryId(formData: FormData) {
  const value = formData.get("inquiryId");
  const inquiryId = typeof value === "string" ? Number(value) : Number.NaN;

  if (!Number.isSafeInteger(inquiryId) || inquiryId <= 0) {
    throw new Error("Invalid inquiry ID");
  }

  return inquiryId;
}

export async function updateInquiryStatus(
  localeValue: string,
  formData: FormData,
) {
  const statusValue = formData.get("status");
  if (typeof statusValue !== "string" || !isInquiryStatus(statusValue)) {
    throw new Error("Invalid inquiry status");
  }

  await updateAdminInquiryStatus(readInquiryId(formData), statusValue);
  revalidatePath(`/${normalizeLocale(localeValue)}/admin`);
}

export async function deleteInquiry(localeValue: string, formData: FormData) {
  await deleteAdminInquiry(readInquiryId(formData));
  revalidatePath(`/${normalizeLocale(localeValue)}/admin`);
}

function readUuid(formData: FormData, key: string) {
  const value = formData.get(key);
  if (
    typeof value !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/iu.test(
      value,
    )
  ) {
    throw new Error(`Invalid ${key}`);
  }
  return value;
}

export async function updateArcadePlayerStatus(
  localeValue: string,
  formData: FormData,
) {
  const status = formData.get("status");
  if (typeof status !== "string" || !isArcadePlayerStatus(status)) {
    throw new Error("Invalid arcade player status");
  }
  await updateAdminArcadePlayerStatus(readUuid(formData, "playerId"), status);
  revalidatePath(`/${normalizeLocale(localeValue)}/admin`);
}

export async function updateArcadeRunVisibility(
  localeValue: string,
  formData: FormData,
) {
  await updateAdminArcadeRunVisibility(
    readUuid(formData, "runId"),
    formData.get("published") === "true",
  );
  revalidatePath(`/${normalizeLocale(localeValue)}/admin`);
}
