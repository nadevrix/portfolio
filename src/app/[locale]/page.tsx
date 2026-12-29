import { Home } from "@/components/site/home";
import { isContactConfigured } from "@/db/inquiries";
import { readLocale } from "@/lib/locale";

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  return (
    <Home
      locale={await readLocale(params)}
      contactEnabled={await isContactConfigured()}
    />
  );
}
