const nameRegex = /^[A-Za-zÀ-ÿ' -]{2,120}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactIntentValues = {
  contactName: string;
  email: string;
  contactPreference: "informacion" | "llamada";
  consent: boolean;
  website: string;
  startedAt: number;
};

export function validateContactIntentForm(values: ContactIntentValues) {
  const errors: Partial<Record<keyof ContactIntentValues, string>> = {};

  if (!nameRegex.test(values.contactName.trim())) {
    errors.contactName = "Escribe un nombre válido.";
  }

  if (!emailRegex.test(values.email.trim())) {
    errors.email = "Introduce un email válido.";
  }

  if (!["informacion", "llamada"].includes(values.contactPreference)) {
    errors.contactPreference = "Elige cómo prefieres orientar el primer contacto.";
  }

  if (!values.consent) {
    errors.consent = "Necesitamos tu consentimiento para responder a este contacto mínimo.";
  }

  return errors;
}
