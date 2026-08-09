import { beginAdminOAuth } from "@/auth/admin";
import { SITE_URL } from "@/lib/site";

export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(SITE_URL).origin) {
    return Response.json({ ok: false }, { status: 403 });
  }

  const formData = await request.formData();
  const localeValue = formData.get("locale");
  const locale = localeValue === "en" ? "en" : "es";

  try {
    const authorizeUrl = await beginAdminOAuth(locale);
    return Response.redirect(authorizeUrl, 303);
  } catch {
    return Response.redirect(
      new URL(`/${locale}/admin?auth=unavailable`, request.url),
      303,
    );
  }
}
