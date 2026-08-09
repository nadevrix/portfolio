"use client";

import { useActionState, useEffect, useRef } from "react";
import {
  submitContactInquiry,
  type ContactActionState,
} from "@/app/[locale]/contact/actions";
import type { Locale } from "@/data/projects";

const copy = {
  es: {
    eyebrow: "Brief de proyecto",
    title: "Cuéntame lo esencial.",
    intro:
      "Los datos se usan únicamente para revisar tu solicitud y responderte.",
    configured: "Recepción activa",
    unavailable: "Configura Neon para habilitar",
    name: "Nombre",
    namePlaceholder: "Tu nombre",
    email: "Correo",
    emailPlaceholder: "tu@empresa.com",
    organization: "Organización",
    optional: "Opcional",
    organizationPlaceholder: "Empresa, comunidad o equipo",
    type: "Tipo de conversación",
    types: {
      product: "Producto o desarrollo",
      collaboration: "Colaboración",
      web3: "Blockchain / Web3",
      other: "Otro",
    },
    message: "Contexto",
    messagePlaceholder:
      "Qué quieres construir, en qué etapa está y qué resultado necesitas.",
    consent:
      "Autorizo el uso de estos datos para recibir una respuesta. Se eliminarán después de 90 días.",
    submit: "Enviar solicitud",
    submitting: "Enviando…",
    directFallback:
      "La recepción privada aún no está configurada. Usa los canales directos de esta página.",
  },
  en: {
    eyebrow: "Project brief",
    title: "Share the essentials.",
    intro: "Your data is used only to review your request and reply.",
    configured: "Intake active",
    unavailable: "Configure Neon to enable",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@company.com",
    organization: "Organization",
    optional: "Optional",
    organizationPlaceholder: "Company, community, or team",
    type: "Conversation type",
    types: {
      product: "Product or development",
      collaboration: "Collaboration",
      web3: "Blockchain / Web3",
      other: "Other",
    },
    message: "Context",
    messagePlaceholder:
      "What you want to build, its current stage, and the outcome you need.",
    consent:
      "I allow this data to be used so I can receive a reply. It will be deleted after 90 days.",
    submit: "Send request",
    submitting: "Sending…",
    directFallback:
      "Private intake is not configured yet. Use the direct channels on this page.",
  },
} as const;

const initialState: ContactActionState = {
  status: "idle",
  message: "",
};

export function ContactForm({
  locale,
  enabled,
}: {
  locale: Locale;
  enabled: boolean;
}) {
  const t = copy[locale];
  const formRef = useRef<HTMLFormElement>(null);
  const action = submitContactInquiry.bind(null, locale);
  const [state, formAction, pending] = useActionState(action, initialState);

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state.status]);

  return (
    <section className="contact-form-panel" aria-labelledby="contact-form-title">
      <header>
        <div>
          <span>{t.eyebrow}</span>
          <h3 id="contact-form-title">{t.title}</h3>
        </div>
        <span className={`contact-intake-status ${enabled ? "ready" : "planned"}`}>
          <i /> {enabled ? t.configured : t.unavailable}
        </span>
      </header>
      <p className="contact-form-intro">{t.intro}</p>

      <form ref={formRef} action={formAction} className="contact-form">
        <div className="contact-honeypot" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="contact-field-grid">
          <label className="contact-field" htmlFor="contact-name">
            <span>{t.name}</span>
            <input
              id="contact-name"
              name="name"
              type="text"
              minLength={2}
              maxLength={80}
              autoComplete="name"
              placeholder={t.namePlaceholder}
              aria-invalid={Boolean(state.errors?.name)}
              aria-describedby={state.errors?.name ? "contact-name-error" : undefined}
              disabled={!enabled || pending}
              required
            />
            {state.errors?.name ? (
              <small id="contact-name-error">{state.errors.name}</small>
            ) : null}
          </label>

          <label className="contact-field" htmlFor="contact-email">
            <span>{t.email}</span>
            <input
              id="contact-email"
              name="email"
              type="email"
              maxLength={254}
              autoComplete="email"
              inputMode="email"
              placeholder={t.emailPlaceholder}
              aria-invalid={Boolean(state.errors?.email)}
              aria-describedby={state.errors?.email ? "contact-email-error" : undefined}
              disabled={!enabled || pending}
              required
            />
            {state.errors?.email ? (
              <small id="contact-email-error">{state.errors.email}</small>
            ) : null}
          </label>
        </div>

        <label className="contact-field" htmlFor="contact-organization">
          <span>
            {t.organization} <i>{t.optional}</i>
          </span>
          <input
            id="contact-organization"
            name="organization"
            type="text"
            maxLength={120}
            autoComplete="organization"
            placeholder={t.organizationPlaceholder}
            aria-invalid={Boolean(state.errors?.organization)}
            aria-describedby={
              state.errors?.organization ? "contact-organization-error" : undefined
            }
            disabled={!enabled || pending}
          />
          {state.errors?.organization ? (
            <small id="contact-organization-error">
              {state.errors.organization}
            </small>
          ) : null}
        </label>

        <label className="contact-field" htmlFor="contact-type">
          <span>{t.type}</span>
          <select
            id="contact-type"
            name="type"
            defaultValue="product"
            aria-invalid={Boolean(state.errors?.type)}
            aria-describedby={state.errors?.type ? "contact-type-error" : undefined}
            disabled={!enabled || pending}
            required
          >
            {Object.entries(t.types).map(([value, label]) => (
              <option value={value} key={value}>
                {label}
              </option>
            ))}
          </select>
          {state.errors?.type ? (
            <small id="contact-type-error">{state.errors.type}</small>
          ) : null}
        </label>

        <label className="contact-field" htmlFor="contact-message">
          <span>{t.message}</span>
          <textarea
            id="contact-message"
            name="message"
            minLength={30}
            maxLength={2000}
            rows={6}
            placeholder={t.messagePlaceholder}
            aria-invalid={Boolean(state.errors?.message)}
            aria-describedby={state.errors?.message ? "contact-message-error" : undefined}
            disabled={!enabled || pending}
            required
          />
          {state.errors?.message ? (
            <small id="contact-message-error">{state.errors.message}</small>
          ) : null}
        </label>

        <label className="contact-consent" htmlFor="contact-consent">
          <input
            id="contact-consent"
            name="consent"
            type="checkbox"
            aria-invalid={Boolean(state.errors?.consent)}
            aria-describedby={state.errors?.consent ? "contact-consent-error" : undefined}
            disabled={!enabled || pending}
            required
          />
          <span>{t.consent}</span>
        </label>
        {state.errors?.consent ? (
          <small className="contact-consent-error" id="contact-consent-error">
            {state.errors.consent}
          </small>
        ) : null}

        {!enabled ? <p className="contact-fallback">{t.directFallback}</p> : null}
        {state.message ? (
          <p
            className={`contact-response ${state.status}`}
            role={state.status === "error" ? "alert" : "status"}
            aria-live="polite"
          >
            {state.message}
          </p>
        ) : null}

        <button className="contact-submit" type="submit" disabled={!enabled || pending}>
          {pending ? t.submitting : t.submit} <span aria-hidden="true">→</span>
        </button>
      </form>
    </section>
  );
}
