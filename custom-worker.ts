// Entry point of the Worker: the Next.js app built by OpenNext, plus the daily
// cleanup that used to be a Vercel cron.
// @ts-ignore `.open-next/worker.js` is generated at build time
import { default as handler } from "./.open-next/worker.js";
import { SITE_URL } from "./src/lib/site";

type Env = { CRON_SECRET?: string };

const worker = {
  fetch: handler.fetch,

  async scheduled(_controller: unknown, env: Env, ctx: unknown) {
    if (!env.CRON_SECRET) {
      console.error("[cron] CRON_SECRET is not set; cleanup skipped");
      return;
    }
    const response: Response = await handler.fetch(
      new Request(`${SITE_URL}/api/maintenance/contact-retention`, {
        headers: { authorization: `Bearer ${env.CRON_SECRET}` },
      }),
      env,
      ctx,
    );
    console.log("[cron] contact-retention", response.status);
  },
};

export default worker;

// @ts-ignore `.open-next/worker.js` is generated at build time
export { DOQueueHandler } from "./.open-next/worker.js";
