const testimonials = [
  {
    name: 'Marie Dupont',
    breed: 'Berger Australien',
    avatar: '👩',
    text: "Grâce à PawPositive, notre Maya a complètement changé ! Elle était très réactive en laisse et maintenant les promenades sont un vrai plaisir. Méthodes douces et efficaces.",
    rating: 5,
  },
  {
    name: 'Thomas Leblanc',
    breed: 'Labrador',
    avatar: '👨',
    text: "Super accompagnement pour notre chiot. Les conseils sont clairs, adaptés et toujours bienveillants. On recommande à 100% pour l'éducation de base.",
    rating: 5,
  },
  {
    name: 'Sophie Martin',
    breed: 'Jack Russell',
    avatar: '👩‍🦱',
    text: "Notre Jack Russell était ingérable... Après 5 séances, c'est un autre chien ! Approche très pro et respectueuse du rythme de l'animal. Merci infiniment !",
    rating: 5,
  },
  {
    name: 'Pierre Moreau',
    breed: 'Golden Retriever',
    avatar: '🧔',
    text: "Les balades éducatives en groupe sont top ! Notre Golden adore et progresse à chaque sortie. L'ambiance est conviviale et on apprend beaucoup nous aussi.",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" aria-label="Témoignages clients" className="bg-cream-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-terracotta-500 mb-3">
            Témoignages
          </p>
          <h2 className="text-3xl sm:text-4xl font-heading text-brown-900 mb-4">
            Ce que disent nos clients
          </h2>
          <p className="text-brown-500 text-lg">
            Découvrez les retours de familles qui ont fait confiance à nos méthodes
            d'éducation positive.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-cream-300 bg-white p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className="text-terracotta-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-sm text-brown-500 leading-relaxed mb-6">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3 border-t border-cream-200 pt-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage-100 text-lg">
                  {t.avatar}
                </span>
                <div>
                  <p className="text-sm font-semibold text-brown-800">{t.name}</p>
                  <p className="text-xs text-brown-400">🐕 {t.breed}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
