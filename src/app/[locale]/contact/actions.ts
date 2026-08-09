"use server";

import "server-only";
import {
  createContactInquiry,
  type ContactActionState as ActionState,
} from "@/db/inquiries";

export type ContactActionState = ActionState;

export async function submitContactInquiry(
  locale: string,
  _previousState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  return createContactInquiry(locale, formData);
}
