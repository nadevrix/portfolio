import { endAdminSession } from "@/auth/admin";
import { SITE_URL } from "@/lib/site";

export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(SITE_URL).origin) {
    return Response.json({ ok: false }, { status: 403 });
  }

  await endAdminSession();
  const formData = await request.formData();
  const locale = formData.get("locale") === "en" ? "en" : "es";
  return Response.redirect(`${SITE_URL}/${locale}/admin`, 303);
}
