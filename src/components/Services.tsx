const services = [
  {
    icon: '🐶',
    title: 'Éducation chiot',
    description:
      'Socialisez et éduquez votre chiot dès son plus jeune âge avec des méthodes positives. Apprentissage de la propreté, des ordres de base et de la marche en laisse.',
  },
  {
    icon: '🔄',
    title: 'Rééducation comportementale',
    description:
      'Résolvez les comportements indésirables (aboiements, destructions, anxiété de séparation, réactivité) avec une approche bienveillante et progressive.',
  },
  {
    icon: '🌿',
    title: 'Balades éducatives',
    description:
      'Des promenades enrichissantes en groupe ou en individuel pour renforcer le rappel, la socialisation et le lien avec votre compagnon.',
  },
  {
    icon: '💡',
    title: 'Conseils personnalisés',
    description:
      "Un accompagnement sur-mesure adapté à votre quotidien : choix de la race, préparation à l'arrivée, gestion multi-chiens.",
  },
]

export default function Services() {
  return (
    <section id="services" aria-label="Nos services" className="bg-cream-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-terracotta-500 mb-3">
            Nos services
          </p>
          <h2 className="text-3xl sm:text-4xl font-heading text-brown-900 mb-4">
            Des solutions adaptées à chaque chien
          </h2>
          <p className="text-brown-500 text-lg">
            Chaque chien est unique. Je propose des programmes personnalisés pour
            répondre aux besoins spécifiques de votre compagnon.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <article
              key={service.title}
              className="group rounded-2xl border border-cream-300 bg-white p-8 shadow-sm hover:shadow-lg hover:border-sage-300 transition-all duration-300"
            >
              <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-sage-50 text-3xl group-hover:bg-sage-100 transition-colors" aria-hidden="true">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold text-brown-900 mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-brown-500 leading-relaxed">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
