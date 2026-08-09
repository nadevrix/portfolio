import { timingSafeEqual } from "node:crypto";
import { pruneExpiredAdminAuth } from "@/auth/admin";
import { pruneExpiredContactInquiries } from "@/db/inquiries";

export const dynamic = "force-dynamic";

function isAuthorized(request: Request) {
  const secret = process.env.CRON_SECRET;
  const authorization = request.headers.get("authorization");

  if (!secret || secret.length < 16 || !authorization) return false;

  const expected = Buffer.from(`Bearer ${secret}`);
  const received = Buffer.from(authorization);

  return (
    expected.length === received.length && timingSafeEqual(expected, received)
  );
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return Response.json({ ok: false }, { status: 401 });
  }

  try {
    const [deleted, authDeleted] = await Promise.all([
      pruneExpiredContactInquiries(),
      pruneExpiredAdminAuth(),
    ]);
    return Response.json(
      { ok: true, deleted, authDeleted },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("[contact-retention] Cleanup failed", {
      code:
        error && typeof error === "object" && "code" in error
          ? error.code
          : "unknown",
    });
    return Response.json({ ok: false }, { status: 503 });
  }
}
