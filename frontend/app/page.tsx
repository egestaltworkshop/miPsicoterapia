import { ContactIntentForm } from "../components/contact-intent-form";
import { HeroArt } from "../components/hero-art";
import {
  buildFaqSchema,
  buildProfessionalServiceSchema,
  faqs,
  siteConfig
} from "../lib/site";

const afterEffects = [
  {
    title: "Confusión",
    text: "Puede costar distinguir qué fue propio, qué fue impuesto y qué sigue actuando por miedo."
  },
  {
    title: "Culpa",
    text: "A veces queda una responsabilidad excesiva por decisiones tomadas bajo presión o dependencia."
  },
  {
    title: "Alerta",
    text: "El cuerpo puede seguir esperando castigo, rechazo o vigilancia aunque el contexto haya cambiado."
  },
  {
    title: "Dificultad para confiar",
    text: "La salida puede dejar dudas sobre la propia percepción, los vínculos y la posibilidad de apoyo."
  }
];

const imposedSignals = [
  "mandatos que todavía suenan como obligación",
  "miedo a decepcionar o ser castigado",
  "necesidad de aprobación para decidir",
  "culpa al poner límites"
];

const ownSignals = [
  "sensaciones corporales que vuelven a escucharse",
  "preferencias pequeñas pero claras",
  "límites que empiezan a tener forma",
  "palabras propias para nombrar lo vivido"
];

const approachPoints = [
  {
    title: "Cuerpo",
    text: "Notar señales sin forzarlas ni convertirlas en prueba."
  },
  {
    title: "Límites",
    text: "Reconocer dónde empiezas y dónde algo vuelve a invadirte."
  },
  {
    title: "Voz",
    text: "Encontrar palabras propias para una experiencia que quizá fue nombrada por otros."
  },
  {
    title: "Soporte",
    text: "Construir apoyos que acompañen sin crear una nueva dependencia."
  }
];

const processSteps = [
  {
    step: "01",
    title: "Orientarse",
    description:
      "Empezar por seguridad, regulación y contexto. No necesitas contarlo todo al principio."
  },
  {
    step: "02",
    title: "Distinguir",
    description:
      "Separar miedo, culpa, lealtad, deseo y decisión para recuperar margen interno."
  },
  {
    step: "03",
    title: "Integrar",
    description:
      "Recuperar continuidad, criterio y proyecto propio sin sustituir una autoridad por otra."
  }
];

const privacyPoints = [
  "Sin registro inicial de pacientes.",
  "Sin campo para contar tu historia.",
  "Sin obligación de contacto.",
  "Con datos mínimos solo si decides escribir."
];

export default function HomePage() {
  const professionalServiceSchema = buildProfessionalServiceSchema();
  const faqSchema = buildFaqSchema();

  return (
    <main className="page-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <nav className="site-nav" aria-label="Navegación principal">
        <a href="#inicio">Inicio</a>
        <a href="#lo-que-queda">Lo que queda</a>
        <a href="#enfoque">Enfoque</a>
        <a href="#contacto">Contacto</a>
      </nav>

      <header className="hero" id="inicio">
        <div className="hero__content">
          <div className="eyebrow-group">
            <span className="eyebrow">Psicoterapia humanista gestáltica</span>
            <span className="trust-chip">Puedes leer sin identificarte</span>
          </div>

          <h1>Recuperar tu voz después del control.</h1>

          <p className="hero__lead">
            Si has vivido una relación, grupo o comunidad donde pensar, sentir o decidir
            por ti dejó de ser seguro, aquí puedes encontrar un espacio psicoterapéutico
            para volver a orientarte, reconstruir límites y recuperar soporte propio.
          </p>

          <p className="permission-note">
            Puedes explorar esta página sin dejar datos personales.
          </p>

          <div className="hero__cta-group">
            <a className="button button--primary" href="#enfoque">
              Conocer el enfoque
            </a>
            <a className="button button--ghost" href="#contacto">
              Formas de contacto
            </a>
          </div>

          <p className="soft-note">
            Lee solo hasta donde te resulte útil. Puedes volver cuando quieras.
          </p>
        </div>

        <HeroArt />
      </header>

      <section className="section section--open" id="lo-que-queda" aria-labelledby="queda-title">
        <div className="section-heading">
          <span className="section-kicker">Nombrar sin capturar</span>
          <h2 id="queda-title">Cuando salir no basta para sentirse libre.</h2>
          <p>
            Después de una dinámica coercitiva, puede quedar una mezcla difícil de explicar:
            culpa, miedo, alivio, confusión, alerta, vergüenza o una voz interna que sigue
            pidiendo permiso. No son signos de debilidad. Pueden ser huellas de un entorno
            que durante mucho tiempo organizó tus límites, tus vínculos y tu forma de
            interpretar lo que ocurría.
          </p>
        </div>

        <div className="card-grid">
          {afterEffects.map((item) => (
            <article className="info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="distinguir-title">
        <div className="section-heading">
          <span className="section-kicker">Recuperar discriminación</span>
          <h2 id="distinguir-title">Volver a distinguir qué es tuyo.</h2>
          <p>
            El trabajo terapéutico puede ayudar a separar lo que deseas, lo que temes,
            lo que aprendiste a obedecer y lo que todavía necesita cuidado. No se trata
            de romper con todo ni de empezar desde cero. Se trata de recuperar una relación
            más clara con tu experiencia.
          </p>
        </div>

        <div className="contrast-panel">
          <article>
            <h3>Lo que pudo ser impuesto</h3>
            <ul>
              {imposedSignals.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article>
            <h3>Lo que puede volver a sentirse propio</h3>
            <ul>
              {ownSignals.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="section section--trust" id="enfoque" aria-labelledby="enfoque-title">
        <div className="section-heading">
          <span className="section-kicker">Enfoque</span>
          <h2 id="enfoque-title">Una terapia atenta a lo que ocurre ahora.</h2>
          <p>
            El enfoque gestáltico trabaja con la experiencia presente: cuerpo, emoción,
            pensamiento, silencio, recuerdos, vínculos y decisiones pendientes. No busca
            decirte quién eres ni qué debes creer. Acompaña el proceso de notar, poner
            nombre, diferenciar y responder con más apoyo interno.
          </p>
        </div>

        <div className="card-grid">
          {approachPoints.map((point) => (
            <article className="info-card" key={point.title}>
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="proceso-title">
        <div className="section-heading">
          <span className="section-kicker">Cómo se trabaja</span>
          <h2 id="proceso-title">Un proceso con ritmo y consentimiento.</h2>
          <p>
            El acompañamiento sostiene, pregunta, refleja y cuida el ritmo, pero no
            reemplaza tu criterio. La dirección del proceso se construye contigo.
          </p>
        </div>

        <div className="steps-grid">
          {processSteps.map((item) => (
            <article className="step-card" key={item.step}>
              <span className="step-card__index">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <p className="section-note">
          No necesitas contarlo todo al principio. El ritmo también forma parte del cuidado.
        </p>
      </section>

      <section className="section section--privacy" aria-labelledby="privacidad-title">
        <div className="section-heading">
          <span className="section-kicker">Privacidad por diseño</span>
          <h2 id="privacidad-title">Menos datos, más cuidado.</h2>
          <p>
            Esta versión del sitio evita pedir información clínica o relatos personales.
            Si decides escribir, basta con un mensaje breve para indicar que deseas
            información o una primera llamada. Los detalles sensibles pueden esperar a
            un canal adecuado y a un marco acordado de confidencialidad.
          </p>
        </div>

        <div className="privacy-panel privacy-panel--grid">
          {privacyPoints.map((point) => (
            <p key={point}>{point}</p>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="section-heading">
          <span className="section-kicker">Preguntas frecuentes</span>
          <h2 id="faq-title">Respuestas claras, sin convertir la lectura en evaluación.</h2>
          <p>
            Información útil para quienes buscan psicoterapia para sectas en {siteConfig.city},
            apoyo psicológico después de una secta o terapia para manipulación coercitiva.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq) => (
            <details className="faq-item" key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section section--contact" id="contacto" aria-labelledby="contacto-title">
        <div className="section-heading">
          <span className="section-kicker">Contacto mínimo</span>
          <h2 id="contacto-title">Si quieres escribir.</h2>
          <p>
            Puedes enviar un primer mensaje breve con tu nombre, una forma de contacto
            y si prefieres recibir información o pedir una llamada. Evita incluir detalles
            íntimos o clínicos en este primer mensaje.
          </p>
        </div>

        <div className="contact-layout">
          <article className="form-card">
            <div className="form-card__header">
              <span className="form-card__badge">Sin relato clínico inicial</span>
              <h3>Contacto de baja exposición</h3>
              <p>
                Contactar no te compromete a iniciar un proceso. Puede ser solo una
                primera orientación.
              </p>
            </div>
            <ContactIntentForm />
          </article>

          <aside className="contact-aside" aria-label="Criterios de contacto mínimo">
            <h3>Qué conviene enviar ahora</h3>
            <p>Nombre, email y preferencia de contacto.</p>
            <h3>Qué puede esperar</h3>
            <p>Detalles íntimos, historia clínica, nombres de terceros o documentos.</p>
            <h3>Por qué</h3>
            <p>
              La primera versión pública prioriza orientación y minimización. El encuadre
              clínico completo pertenece a un canal acordado.
            </p>
          </aside>
        </div>
      </section>

      <footer className="footer">
        <div>
          <strong>{siteConfig.businessName}</strong>
          <p>
            Psicoterapia para personas afectadas por sectas, grupos coercitivos y
            relaciones de alta demanda en {siteConfig.city} y modalidad online.
          </p>
        </div>
        <div>
          <p>{siteConfig.address}</p>
          <p>{siteConfig.phone}</p>
          <p>{siteConfig.modality}</p>
        </div>
      </footer>

      <nav className="mobile-cta-bar" aria-label="Acciones rápidas">
        <a className="button button--primary button--compact" href="#contacto">
          Contacto
        </a>
        <a className="button button--ghost button--compact" href="#inicio">
          Inicio
        </a>
      </nav>
    </main>
  );
}
