import { NextResponse } from "next/server";
import { Pool } from "pg";

export const runtime = "nodejs";

type ContactIntentPayload = {
  contactName?: unknown;
  email?: unknown;
  contactPreference?: unknown;
  consent?: unknown;
  website?: unknown;
  startedAt?: unknown;
};

const nameRegex = /^[A-Za-zÀ-ÿ' -]{2,120}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const preferences = new Set(["informacion", "llamada"]);

let pool: Pool | undefined;

function getPool() {
  if (
    process.env.BACKEND_INTERNAL_URL &&
    process.env.CONTACT_INTENTS_DIRECT_DB !== "true"
  ) {
    return undefined;
  }

  if (!process.env.DATABASE_URL) {
    return undefined;
  }

  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl:
        process.env.DATABASE_SSL === "false"
          ? false
          : {
              rejectUnauthorized: process.env.DATABASE_SSL_REJECT_UNAUTHORIZED === "true"
            }
    });
  }

  return pool;
}

function validateAntiSpam(payload: ContactIntentPayload) {
  if (typeof payload.website === "string" && payload.website.trim() !== "") {
    return "Solicitud bloqueada.";
  }

  if (typeof payload.startedAt !== "number") {
    return "No se pudo verificar el formulario. Inténtalo de nuevo.";
  }

  const age = Date.now() - payload.startedAt;

  if (age < 2500 || age > 1000 * 60 * 60 * 24 * 3) {
    return "No se pudo validar el envío. Recarga la página e inténtalo de nuevo.";
  }

  return null;
}

function validatePayload(payload: ContactIntentPayload) {
  const antiSpamError = validateAntiSpam(payload);

  if (antiSpamError) {
    return { success: false as const, message: antiSpamError };
  }

  const contactName =
    typeof payload.contactName === "string" ? payload.contactName.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const contactPreference =
    typeof payload.contactPreference === "string" ? payload.contactPreference.trim() : "";

  if (!nameRegex.test(contactName)) {
    return { success: false as const, message: "El nombre no es válido." };
  }

  if (!emailRegex.test(email)) {
    return { success: false as const, message: "El email no es válido." };
  }

  if (!preferences.has(contactPreference)) {
    return {
      success: false as const,
      message: "La preferencia de contacto no es válida."
    };
  }

  if (payload.consent !== true) {
    return {
      success: false as const,
      message: "Necesitamos consentimiento explícito para responder al contacto."
    };
  }

  return {
    success: true as const,
    data: {
      contactName,
      email,
      contactPreference,
      consent: true
    }
  };
}

async function ensureContactIntentTable(activePool: Pool) {
  await activePool.query(`
    CREATE TABLE IF NOT EXISTS contact_intents (
      id BIGSERIAL PRIMARY KEY,
      contact_name VARCHAR(120) NOT NULL CHECK (char_length(trim(contact_name)) >= 2),
      email VARCHAR(255) NOT NULL,
      contact_preference VARCHAR(24) NOT NULL CHECK (contact_preference IN ('informacion', 'llamada')),
      consent BOOLEAN NOT NULL DEFAULT TRUE,
      source VARCHAR(80) NOT NULL DEFAULT 'public-preview',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  await activePool.query(`
    CREATE INDEX IF NOT EXISTS idx_contact_intents_created_at
      ON contact_intents (created_at DESC)
  `);
}

async function proxyToBackend(payload: ContactIntentPayload) {
  const backendUrl = process.env.BACKEND_INTERNAL_URL;

  if (!backendUrl) {
    return null;
  }

  return fetch(`${backendUrl}/api/contact-intents`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as ContactIntentPayload;
    const validation = validatePayload(payload);

    if (!validation.success) {
      return NextResponse.json({ message: validation.message }, { status: 400 });
    }

    const activePool = getPool();

    if (!activePool) {
      const proxyResponse = await proxyToBackend(payload);

      if (proxyResponse) {
        const proxiedPayload = (await proxyResponse.json()) as { message?: string };
        return NextResponse.json(proxiedPayload, { status: proxyResponse.status });
      }

      return NextResponse.json(
        {
          message:
            "El almacenamiento de contactos mínimos no está configurado todavía."
        },
        { status: 503 }
      );
    }

    await ensureContactIntentTable(activePool);

    await activePool.query(
      `
        INSERT INTO contact_intents (contact_name, email, contact_preference, consent)
        VALUES ($1, $2, $3, $4)
      `,
      [
        validation.data.contactName,
        validation.data.email,
        validation.data.contactPreference,
        validation.data.consent
      ]
    );

    return NextResponse.json(
      {
        message:
          "Hemos recibido tu contacto mínimo. Responderemos con cuidado y sin pedirte más de lo necesario."
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[contact-intents]", error);
    return NextResponse.json(
      { message: "No se pudo procesar el contacto en este momento." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: "ok",
    message:
      "Endpoint activo. El registro de contacto mínimo se realiza con POST desde el formulario.",
    method: "POST"
  });
}
