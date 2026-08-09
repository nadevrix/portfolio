import { completeAdminOAuth } from "@/auth/admin";
import { SITE_URL } from "@/lib/site";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");

  if (!code || !state || code.length > 512 || state.length > 128) {
    return Response.redirect(`${SITE_URL}/es/admin?auth=invalid`, 303);
  }

  const result = await completeAdminOAuth(code, state);
  const suffix = result.ok ? "" : "?auth=denied";
  return Response.redirect(`${SITE_URL}/${result.locale}/admin${suffix}`, 303);
}
