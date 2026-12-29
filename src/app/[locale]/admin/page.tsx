import type { Metadata } from "next";
import Link from "next/link";
import "./admin.css";
import {
  getAdminSession,
  isAdminAuthConfigured,
} from "@/auth/admin";
import {
  logoutAdmin,
  startGithubLogin,
  updateArcadePlayerStatus,
  updateArcadeRunVisibility,
  updateInquiryStatus,
} from "@/app/[locale]/admin/actions";
import { AdminDeleteForm } from "@/components/admin-delete-form";
import type { Locale } from "@/data/projects";
import {
  inquiryStatuses,
  listAdminInquiries,
  type InquiryStatus,
} from "@/db/admin-inquiries";
import {
  arcadePlayerStatuses,
  listAdminArcadeRuns,
} from "@/db/admin-arcade";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Private administration — Nadevrix",
  robots: { index: false, follow: false, nocache: true },
};

const copy = {
  es: {
    privateArea: "Área privada",
    loginTitle: "Administración del portafolio",
    loginText:
      "El acceso se valida con GitHub y está restringido a la cuenta propietaria.",
    login: "Continuar con GitHub",
    unavailable:
      "La autenticación todavía no está configurada. Completa las variables OAuth en Cloudflare.",
    denied: "GitHub no autorizó esta sesión. Inténtalo nuevamente.",
    back: "Volver al portafolio",
    dashboard: "Bandeja de solicitudes",
    dashboardText:
      "Información privada recibida desde el formulario público. Máximo 100 solicitudes recientes.",
    signedIn: "Sesión verificada",
    logout: "Cerrar sesión",
    empty: "Todavía no hay solicitudes.",
    received: "Recibida",
    expires: "Eliminación",
    consent: "Consentimiento",
    reply: "Responder por correo",
    update: "Actualizar",
    delete: "Eliminar",
    deleteConfirm:
      "¿Eliminar definitivamente esta solicitud? Esta acción no se puede deshacer.",
    organization: "Organización",
    arcadeDashboard: "Moderación de Compute Arcade",
    arcadeDashboardText:
      "Perfiles seudónimos y las 100 pruebas verificadas más recientes.",
    noArcadeRuns: "Todavía no hay puntuaciones publicadas.",
    playerState: "Estado del perfil",
    visible: "Visible",
    hiddenRun: "Oculta",
    publish: "Publicar",
    hide: "Ocultar",
    types: {
      product: "Producto o desarrollo",
      collaboration: "Colaboración",
      web3: "Blockchain / Web3",
      other: "Otro",
    },
    statuses: {
      new: "Nueva",
      reviewing: "En revisión",
      replied: "Respondida",
      archived: "Archivada",
      spam: "Spam",
    },
  },
  en: {
    privateArea: "Private area",
    loginTitle: "Portfolio administration",
    loginText:
      "Access is verified through GitHub and restricted to the owner account.",
    login: "Continue with GitHub",
    unavailable:
      "Authentication is not configured yet. Complete the OAuth variables in Cloudflare.",
    denied: "GitHub did not authorize this session. Please try again.",
    back: "Back to portfolio",
    dashboard: "Request inbox",
    dashboardText:
      "Private information received from the public form. Up to 100 recent requests.",
    signedIn: "Verified session",
    logout: "Sign out",
    empty: "No requests yet.",
    received: "Received",
    expires: "Deletion",
    consent: "Consent",
    reply: "Reply by email",
    update: "Update",
    delete: "Delete",
    deleteConfirm:
      "Permanently delete this request? This action cannot be undone.",
    organization: "Organization",
    arcadeDashboard: "Compute Arcade moderation",
    arcadeDashboardText:
      "Pseudonymous profiles and the 100 most recent verified proofs.",
    noArcadeRuns: "No scores have been published yet.",
    playerState: "Profile status",
    visible: "Visible",
    hiddenRun: "Hidden",
    publish: "Publish",
    hide: "Hide",
    types: {
      product: "Product or development",
      collaboration: "Collaboration",
      web3: "Blockchain / Web3",
      other: "Other",
    },
    statuses: {
      new: "New",
      reviewing: "Reviewing",
      replied: "Replied",
      archived: "Archived",
      spam: "Spam",
    },
  },
} as const;

function formatDate(value: Date, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "es" ? "es-BO" : "en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "America/La_Paz",
  }).format(value);
}

export default async function AdminPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ auth?: string }>;
}) {
  const { locale: localeValue } = await params;
  const locale: Locale = localeValue === "en" ? "en" : "es";
  const t = copy[locale];
  const configured = isAdminAuthConfigured();
  const session = configured ? await getAdminSession() : null;
  const authError = (await searchParams).auth;
  const loginAction = startGithubLogin.bind(null, locale);
  const logoutAction = logoutAdmin.bind(null, locale);

  if (!session) {
    return (
      <main className="admin-shell admin-login-shell">
        <section className="admin-login-card">
          <span className="admin-eyebrow">{t.privateArea}</span>
          <h1>{t.loginTitle}</h1>
          <p>{t.loginText}</p>
          {authError ? <p className="admin-alert">{t.denied}</p> : null}
          {configured ? (
            <form action={loginAction}>
              <button className="admin-primary" type="submit">
                {t.login} <span aria-hidden="true">→</span>
              </button>
            </form>
          ) : (
            <p className="admin-alert">{t.unavailable}</p>
          )}
          <Link className="admin-back" href={`/${locale}`}>
            ← {t.back}
          </Link>
        </section>
      </main>
    );
  }

  const [inquiries, arcadeRuns] = await Promise.all([
    listAdminInquiries(),
    listAdminArcadeRuns(),
  ]);
  const counts = Object.fromEntries(
    inquiryStatuses.map((status) => [
      status,
      inquiries.filter((inquiry) => inquiry.status === status).length,
    ]),
  ) as Record<InquiryStatus, number>;
  const statusAction = updateInquiryStatus.bind(null, locale);
  const arcadePlayerAction = updateArcadePlayerStatus.bind(null, locale);
  const arcadeRunAction = updateArcadeRunVisibility.bind(null, locale);

  return (
    <main className="admin-shell">
      <header className="admin-header">
        <div>
          <span className="admin-eyebrow">{t.privateArea}</span>
          <h1>{t.dashboard}</h1>
          <p>{t.dashboardText}</p>
        </div>
        <div className="admin-session">
          <span>{t.signedIn}</span>
          <strong>@{session.githubLogin}</strong>
          <form action={logoutAction}>
            <button type="submit">{t.logout}</button>
          </form>
        </div>
      </header>

      <section className="admin-metrics" aria-label={t.dashboard}>
        {inquiryStatuses.map((status) => (
          <article key={status}>
            <strong>{String(counts[status]).padStart(2, "0")}</strong>
            <span>{t.statuses[status]}</span>
          </article>
        ))}
      </section>

      <div className="admin-toolbar">
        <span>{inquiries.length} / 100</span>
        <Link href={`/${locale}`}>← {t.back}</Link>
      </div>

      {inquiries.length === 0 ? (
        <p className="admin-empty">{t.empty}</p>
      ) : (
        <section className="admin-inquiry-list">
          {inquiries.map((inquiry) => (
            <article className="admin-inquiry" key={inquiry.id}>
              <header>
                <div>
                  <span>
                    #{String(inquiry.id).padStart(4, "0")} · {t.types[inquiry.type]}
                  </span>
                  <h2>{inquiry.name}</h2>
                  <a href={`mailto:${inquiry.email}`}>{inquiry.email}</a>
                </div>
                <span className={`admin-status ${inquiry.status}`}>
                  {t.statuses[inquiry.status]}
                </span>
              </header>

              {inquiry.organization ? (
                <p className="admin-organization">
                  <strong>{t.organization}:</strong> {inquiry.organization}
                </p>
              ) : null}
              <p className="admin-message">{inquiry.message}</p>

              <dl className="admin-dates">
                <div>
                  <dt>{t.received}</dt>
                  <dd>{formatDate(inquiry.createdAt, locale)}</dd>
                </div>
                <div>
                  <dt>{t.consent}</dt>
                  <dd>{formatDate(inquiry.consentAt, locale)}</dd>
                </div>
                <div>
                  <dt>{t.expires}</dt>
                  <dd>{formatDate(inquiry.expiresAt, locale)}</dd>
                </div>
              </dl>

              <footer className="admin-inquiry-actions">
                <a href={`mailto:${inquiry.email}`}>{t.reply}</a>
                <form action={statusAction}>
                  <input type="hidden" name="inquiryId" value={inquiry.id} />
                  <select name="status" defaultValue={inquiry.status}>
                    {inquiryStatuses.map((status) => (
                      <option value={status} key={status}>
                        {t.statuses[status]}
                      </option>
                    ))}
                  </select>
                  <button type="submit">{t.update}</button>
                </form>
                <AdminDeleteForm
                  inquiryId={inquiry.id}
                  locale={locale}
                  label={t.delete}
                  confirmation={t.deleteConfirm}
                />
              </footer>
            </article>
          ))}
        </section>
      )}

      <section className="admin-arcade-section">
        <header>
          <div>
            <span className="admin-eyebrow">Rust/Wasm · D1</span>
            <h2>{t.arcadeDashboard}</h2>
            <p>{t.arcadeDashboardText}</p>
          </div>
          <strong>{arcadeRuns.length} / 100</strong>
        </header>
        {arcadeRuns.length === 0 ? (
          <p className="admin-empty">{t.noArcadeRuns}</p>
        ) : (
          <div className="admin-arcade-list">
            {arcadeRuns.map((run) => {
              const variant =
                run.variantProof &&
                typeof run.variantProof === "object" &&
                "variant" in run.variantProof
                  ? String(run.variantProof.variant)
                  : "default";
              return (
                <article className="admin-arcade-run" key={run.runId}>
                  <header>
                    <div>
                      <span>{run.game} · {variant}</span>
                      <h3>@{run.alias}</h3>
                    </div>
                    <strong>{run.score.toLocaleString(locale === "es" ? "es-BO" : "en-US")}</strong>
                  </header>
                  <code>{run.proofHash}</code>
                  <small>{formatDate(run.verifiedAt, locale)}</small>
                  <footer>
                    <form action={arcadePlayerAction}>
                      <input type="hidden" name="playerId" value={run.playerId} />
                      <label>
                        {t.playerState}
                        <select name="status" defaultValue={run.playerStatus}>
                          {arcadePlayerStatuses.map((status) => (
                            <option value={status} key={status}>{status}</option>
                          ))}
                        </select>
                      </label>
                      <button type="submit">{t.update}</button>
                    </form>
                    <form action={arcadeRunAction}>
                      <input type="hidden" name="runId" value={run.runId} />
                      <input
                        type="hidden"
                        name="published"
                        value={run.published ? "false" : "true"}
                      />
                      <button type="submit">
                        {run.published ? t.hide : t.publish}
                      </button>
                    </form>
                    <span className={`admin-status ${run.published ? "replied" : "spam"}`}>
                      {run.published ? t.visible : t.hiddenRun}
                    </span>
                  </footer>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
