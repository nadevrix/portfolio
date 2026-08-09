"use server";

import "server-only";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { beginAdminOAuth, endAdminSession } from "@/auth/admin";
import {
  deleteAdminInquiry,
  isInquiryStatus,
  updateAdminInquiryStatus,
} from "@/db/admin-inquiries";

function normalizeLocale(value: string) {
  return value === "en" ? "en" : "es";
}

export async function startGithubLogin(localeValue: string) {
  const locale = normalizeLocale(localeValue);
  let authorizeUrl: URL;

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
