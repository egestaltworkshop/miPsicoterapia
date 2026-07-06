"use client";

import { useState } from "react";
import {
  ContactIntentValues,
  validateContactIntentForm
} from "../lib/validators";

type SubmitState = "idle" | "loading" | "success" | "error";

export function ContactIntentForm() {
  const [form, setForm] = useState<ContactIntentValues>({
    contactName: "",
    email: "",
    contactPreference: "informacion",
    consent: false,
    website: "",
    startedAt: Date.now()
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactIntentValues, string>>
  >({});
  const [status, setStatus] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateContactIntentForm(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setMessage("Revisa los campos señalados antes de enviar.");
      return;
    }

    setStatus("loading");
    setMessage("Enviando un contacto mínimo...");

    try {
      const response = await fetch("/api/contact-intents", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(payload.message || "No se pudo registrar el contacto.");
      }

      setStatus("success");
      setMessage(
        payload.message ||
          "Hemos recibido tu mensaje mínimo. Responderemos con cuidado y sin pedirte más de lo necesario."
      );
      setForm({
        contactName: "",
        email: "",
        contactPreference: "informacion",
        consent: false,
        website: "",
        startedAt: Date.now()
      });
      setErrors({});
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Ha ocurrido un error al enviar el formulario."
      );
    }
  }

  return (
    <form className="form-card__form" onSubmit={handleSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="intent-contact-name">Nombre</label>
        <input
          id="intent-contact-name"
          name="contactName"
          autoComplete="name"
          value={form.contactName}
          onChange={(event) =>
            setForm((current) => ({ ...current, contactName: event.target.value }))
          }
          aria-invalid={Boolean(errors.contactName)}
          aria-describedby={errors.contactName ? "intent-contact-name-error" : undefined}
        />
        {errors.contactName ? (
          <p className="form-error" id="intent-contact-name-error">
            {errors.contactName}
          </p>
        ) : null}
      </div>

      <div className="form-field">
        <label htmlFor="intent-email">Email</label>
        <input
          id="intent-email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(event) =>
            setForm((current) => ({ ...current, email: event.target.value }))
          }
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "intent-email-error" : undefined}
        />
        {errors.email ? (
          <p className="form-error" id="intent-email-error">
            {errors.email}
          </p>
        ) : null}
      </div>

      <fieldset className="form-choice">
        <legend>Preferencia de primer contacto</legend>
        <label>
          <input
            type="radio"
            name="contactPreference"
            value="informacion"
            checked={form.contactPreference === "informacion"}
            onChange={() =>
              setForm((current) => ({
                ...current,
                contactPreference: "informacion"
              }))
            }
          />
          <span>Recibir información</span>
        </label>
        <label>
          <input
            type="radio"
            name="contactPreference"
            value="llamada"
            checked={form.contactPreference === "llamada"}
            onChange={() =>
              setForm((current) => ({
                ...current,
                contactPreference: "llamada"
              }))
            }
          />
          <span>Pedir una primera llamada</span>
        </label>
      </fieldset>
      {errors.contactPreference ? (
        <p className="form-error">{errors.contactPreference}</p>
      ) : null}

      <input
        className="form-field__hidden"
        tabIndex={-1}
        autoComplete="off"
        type="text"
        name="website"
        value={form.website}
        onChange={(event) =>
          setForm((current) => ({ ...current, website: event.target.value }))
        }
      />

      <div className="form-checkbox">
        <input
          id="intent-consent"
          name="consent"
          type="checkbox"
          checked={form.consent}
          onChange={(event) =>
            setForm((current) => ({ ...current, consent: event.target.checked }))
          }
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "intent-consent-error" : undefined}
        />
        <label htmlFor="intent-consent">
          Consiento que se usen estos datos mínimos solo para responder a este
          primer contacto.
        </label>
      </div>
      {errors.consent ? (
        <p className="form-error" id="intent-consent-error">
          {errors.consent}
        </p>
      ) : null}

      <button
        className="button button--primary button--full"
        type="submit"
        disabled={status === "loading"}
      >
        {status === "loading" ? "Enviando..." : "Enviar contacto mínimo"}
      </button>

      <p className={`form-status form-status--${status}`} aria-live="polite">
        {message}
      </p>
    </form>
  );
}
