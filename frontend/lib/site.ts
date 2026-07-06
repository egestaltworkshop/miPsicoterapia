export const siteConfig = {
  businessName:
    process.env.NEXT_PUBLIC_BUSINESS_NAME || "Centro de Psicoterapia [NOMBRE]",
  city: process.env.NEXT_PUBLIC_CITY || "[CIUDAD]",
  province: process.env.NEXT_PUBLIC_PROVINCE || "[PROVINCIA]",
  phone: process.env.NEXT_PUBLIC_PHONE || "[TELÉFONO]",
  address: process.env.NEXT_PUBLIC_ADDRESS || "[DIRECCIÓN]",
  modality: process.env.NEXT_PUBLIC_MODALITY || "Presencial y online",
  publicUrl: process.env.NEXT_PUBLIC_PUBLIC_URL || "http://localhost:3000"
};

export const faqs = [
  {
    question: "¿Puedo leer la página sin dejar datos personales?",
    answer:
      "Sí. Esta versión está pensada para que puedas orientarte sin registrarte ni contar tu historia. Solo se piden datos mínimos si decides escribir."
  },
  {
    question: "¿La terapia puede ayudar si aún tengo dudas sobre lo que viví?",
    answer:
      "Sí. Muchas personas llegan sin tener palabras claras para explicar lo ocurrido. El trabajo terapéutico ayuda a ordenar la experiencia y recuperar criterio propio sin imponer una interpretación externa."
  },
  {
    question: "¿Por qué el primer contacto pide tan pocos datos?",
    answer:
      "Porque la minimización también forma parte del cuidado. Para una primera orientación basta con nombre, email y preferencia de contacto. Los detalles sensibles pueden esperar a un canal adecuado."
  },
  {
    question: "¿Se atienden experiencias de sectas o manipulación coercitiva online?",
    answer:
      "El servicio queda preparado para atención presencial y online, lo que facilita acompañamiento desde otras localidades cuando no resulta posible acudir en persona."
  },
  {
    question: "¿Qué puede trabajarse al inicio?",
    answer:
      "Suele empezarse por seguridad, orientación y ritmo: notar qué ocurre ahora, diferenciar culpa, miedo y deseo, y crear una base desde la que reconstruir límites y autonomía."
  }
];

export function buildProfessionalServiceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.businessName,
    description:
      "Psicoterapia humanista gestáltica para personas afectadas por sectas, grupos coercitivos o relaciones de alta demanda, con baja exposición de datos y primer contacto cuidadoso.",
    areaServed: [siteConfig.city, siteConfig.province],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.province,
      addressCountry: "ES"
    },
    telephone: siteConfig.phone,
    url: siteConfig.publicUrl,
    serviceType: [
      "Psicoterapia para víctimas de sectas",
      "Apoyo psicológico ante manipulación coercitiva",
      "Terapia para trauma sectario",
      "Orientación psicoterapéutica de baja exposición"
    ],
    availableLanguage: ["es"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicios terapéuticos",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Psicoterapia para supervivientes de sectas"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Acompañamiento psicológico para trauma sectario"
          }
        }
      ]
    }
  };
}

export function buildFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}
