import "server-only";

import { desc, eq } from "drizzle-orm";
import { requireAdminSession } from "@/auth/admin";
import { getDatabase } from "./client";
import { contactInquiries } from "./schema";

export const inquiryStatuses = [
  "new",
  "reviewing",
  "replied",
  "archived",
  "spam",
] as const;

export type InquiryStatus = (typeof inquiryStatuses)[number];

export function isInquiryStatus(value: string): value is InquiryStatus {
  return inquiryStatuses.includes(value as InquiryStatus);
}

export async function listAdminInquiries() {
  await requireAdminSession();

  return getDatabase()
    .select({
      id: contactInquiries.id,
      name: contactInquiries.name,
      email: contactInquiries.email,
      organization: contactInquiries.organization,
      type: contactInquiries.type,
      message: contactInquiries.message,
      locale: contactInquiries.locale,
      status: contactInquiries.status,
      consentAt: contactInquiries.consentAt,
      createdAt: contactInquiries.createdAt,
      expiresAt: contactInquiries.expiresAt,
    })
    .from(contactInquiries)
    .orderBy(desc(contactInquiries.createdAt))
    .limit(100);
}

export async function updateAdminInquiryStatus(
  inquiryId: number,
  status: InquiryStatus,
) {
  await requireAdminSession();
  const [updated] = await getDatabase()
    .update(contactInquiries)
    .set({ status, updatedAt: new Date() })
    .where(eq(contactInquiries.id, inquiryId))
    .returning({ id: contactInquiries.id });

  if (!updated) throw new Error("Inquiry not found");
}

export async function deleteAdminInquiry(inquiryId: number) {
  await requireAdminSession();
  const [deleted] = await getDatabase()
    .delete(contactInquiries)
    .where(eq(contactInquiries.id, inquiryId))
    .returning({ id: contactInquiries.id });

  if (!deleted) throw new Error("Inquiry not found");
}
