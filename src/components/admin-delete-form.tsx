"use client";

import { deleteInquiry } from "@/app/[locale]/admin/actions";
import type { Locale } from "@/data/projects";

export function AdminDeleteForm({
  inquiryId,
  locale,
  label,
  confirmation,
}: {
  inquiryId: number;
  locale: Locale;
  label: string;
  confirmation: string;
}) {
  const action = deleteInquiry.bind(null, locale);

  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm(confirmation)) event.preventDefault();
      }}
    >
      <input type="hidden" name="inquiryId" value={inquiryId} />
      <button className="admin-delete" type="submit">
        {label}
      </button>
    </form>
  );
}
