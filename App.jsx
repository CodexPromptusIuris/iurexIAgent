import React from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-cyan-500/10 to-emerald-500/10" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80 backdrop-blur">
                ⚖️ IA aplicada al análisis legal
              </div>
              <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Analiza contratos y detecta riesgos en minutos
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
                Legal AI Analyzer transforma documentos legales en reportes claros, accionables y rápidos.
                Resume cláusulas, identifica riesgos y te ayuda a tomar decisiones con más velocidad.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="https://wa.me/56900000000"
                  className="rounded-2xl bg-white px-6 py-4 text-center text-base font-semibold text-neutral-950 shadow-lg transition hover:scale-[1.02]"
                >
                  Solicitar demo
                </a>
                <a
                  href="#planes"
                  className="rounded-2xl border border-white/20 bg-white/5 px-6 py-4 text-center text-base font-semibold text-white backdrop-blur transition hover:bg-white/10"
                >
                  Ver planes
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/60">
                <span>✔️ Resumen automático</span>
                <span>✔️ Riesgos legales</span>
                <span>✔️ Recomendaciones accionables</span>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
              <div className="rounded-2xl bg-neutral-900 p-5 ring-1 ring-white/10">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-white/70">Informe de análisis</span>
                  <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">Riesgo alto detectado</span>
                </div>
                <div className="space-y-4 text-sm text-white/75">
                  <div className="rounded-2xl bg-white/5 p-4">
                    <p className="mb-2 font-semibold text-white">Resumen ejecutivo</p>
                    <p>
                      El documento contiene obligaciones asimétricas, cláusulas de terminación amplias y limitación de responsabilidad poco favorable.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-4">
                    <p className="mb-2 font-semibold text-white">Hallazgos clave</p>
                    <ul className="space-y-2 text-white/70">
                      <li>• Penalidades ambiguas</li>
                      <li>• Renovación automática</li>
                      <li>• Falta de protección de datos</li>
                    </ul>
                  </div>
                  <div className="rounded-2xl bg-white/5 p-4">
                    <p className="mb-2 font-semibold text-white">Recomendación</p>
                    <p>Renegociar la cláusula de terminación y añadir reglas expresas de tratamiento de información.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 text-center text-sm text-white/65 sm:grid-cols-3">
          <div>⚡ Reduce horas de lectura manual</div>
          <div>🔎 Detecta cláusulas críticas</div>
          <div>📈 Mejora tu productividad legal</div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Qué hace por ti</h2>
          <p className="mt-4 text-lg text-white/65">
            Diseñado para abogados, estudios jurídicos, consultores y empresas que trabajan con contratos y documentos sensibles.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "Resume documentos",
              text: "Convierte contratos extensos en conclusiones claras y rápidas.",
            },
            {
              title: "Detecta riesgos",
              text: "Identifica puntos débiles, obligaciones peligrosas y vacíos críticos.",
            },
            {
              title: "Extrae cláusulas clave",
              text: "Ubica términos sensibles sin revisar manualmente página por página.",
            },
            {
              title: "Entrega recomendaciones",
              text: "Recibe acciones concretas para negociar o corregir antes de firmar.",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg">
              <div className="mb-4 text-2xl">✦</div>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-white/65">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-3xl font-bold">Cómo funciona</h2>
            <div className="mt-8 space-y-6 text-white/70">
              <div>
                <p className="font-semibold text-white">1. Subes tu documento</p>
                <p className="mt-1">Puedes enviar contratos, anexos o documentos en PDF para revisión.</p>
              </div>
              <div>
                <p className="font-semibold text-white">2. La IA lo procesa</p>
                <p className="mt-1">Analiza estructura, obligaciones, riesgos, ambigüedades y puntos sensibles.</p>
              </div>
              <div>
                <p className="font-semibold text-white">3. Recibes un reporte claro</p>
                <p className="mt-1">Obtienes resumen ejecutivo, cláusulas críticas y recomendaciones accionables.</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-3xl font-bold">Para quién es</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Abogados independientes",
                "Estudios jurídicos",
                "Empresas con contratos frecuentes",
                "Consultores y freelancers",
              ].map((item) => (
                <div key={item} className="rounded-2xl bg-white/5 p-4 text-white/75">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="planes" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Planes simples para empezar</h2>
          <p className="mt-4 text-lg text-white/65">
            Empieza validando con clientes manuales y luego escala a una suscripción recurrente.
          </p>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {[
            {
              name: "Starter",
              price: "$9",
              sub: "por documento",
              features: ["1 análisis completo", "Resumen ejecutivo", "Riesgos y cláusulas clave"],
              cta: "Probar ahora",
              highlight: false,
            },
            {
              name: "Profesional",
              price: "$49",
              sub: "al mes",
              features: ["Hasta 20 documentos", "Análisis avanzado", "Soporte prioritario"],
              cta: "Elegir plan",
              highlight: true,
            },
            {
              name: "Empresa",
              price: "Custom",
              sub: "a medida",
              features: ["Documentos ilimitados", "Reportes personalizados", "Integración y soporte"],
              cta: "Agendar llamada",
              highlight: false,
            },
          ].map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl border p-8 shadow-xl ${
                plan.highlight
                  ? "border-violet-400/40 bg-violet-500/10"
                  : "border-white/10 bg-white/5"
              }`}
            >
              <p className="text-sm font-medium text-white/65">{plan.name}</p>
              <div className="mt-4 flex items-end gap-2">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="pb-1 text-white/60">{plan.sub}</span>
              </div>
              <ul className="mt-6 space-y-3 text-white/70">
                {plan.features.map((feature) => (
                  <li key={feature}>✔️ {feature}</li>
                ))}
              </ul>
              <a
                href="https://wa.me/56900000000"
                className={`mt-8 block rounded-2xl px-5 py-4 text-center font-semibold transition ${
                  plan.highlight
                    ? "bg-white text-neutral-950 hover:scale-[1.02]"
                    : "border border-white/15 bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-violet-500/15 via-cyan-500/10 to-emerald-500/15 p-10 text-center shadow-2xl">
          <h2 className="text-3xl font-bold sm:text-4xl">Empieza hoy con una demo</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">
            Muestra a tus primeros clientes cómo ahorras tiempo, detectas riesgos y entregas análisis más rápidos con IA.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="https://wa.me/56900000000"
              className="rounded-2xl bg-white px-6 py-4 font-semibold text-neutral-950 transition hover:scale-[1.02]"
            >
              Hablar por WhatsApp
            </a>
            <a
              href="mailto:contacto@tudominio.com"
              className="rounded-2xl border border-white/15 bg-white/5 px-6 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Solicitar información
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-10 text-center text-sm text-white/45">
        <p>Legal AI Analyzer · Análisis legal más rápido, claro y accionable.</p>
        <p className="mt-2">Esta herramienta potencia la revisión documental y no reemplaza asesoría legal profesional.</p>
      </footer>
    </div>
  );
}
