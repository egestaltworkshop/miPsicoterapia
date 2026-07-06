CREATE TABLE IF NOT EXISTS contact_intents (
  id BIGSERIAL PRIMARY KEY,
  contact_name VARCHAR(120) NOT NULL CHECK (char_length(trim(contact_name)) >= 2),
  email VARCHAR(255) NOT NULL,
  contact_preference VARCHAR(24) NOT NULL CHECK (contact_preference IN ('informacion', 'llamada')),
  consent BOOLEAN NOT NULL DEFAULT TRUE,
  source VARCHAR(80) NOT NULL DEFAULT 'public-preview',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contact_intents_created_at
  ON contact_intents (created_at DESC);
