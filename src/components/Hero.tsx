export default function Hero() {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      aria-label="Accueil"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-cream-100 via-cream-50 to-sage-50 pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-sage-100 px-4 py-1.5 text-sm font-medium text-sage-700">
              <span aria-hidden="true">🐕</span> Éducation canine positive
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading text-brown-900 leading-tight">
              Un chien heureux,{' '}
              <span className="text-terracotta-500">c'est un chien compris</span>
            </h1>
            <p className="text-lg sm:text-xl text-brown-500 max-w-lg leading-relaxed">
              Des méthodes bienveillantes et respectueuses pour bâtir une relation
              harmonieuse entre vous et votre compagnon à quatre pattes.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                onClick={scrollToContact}
                className="rounded-full bg-terracotta-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-terracotta-200 hover:bg-terracotta-600 hover:shadow-terracotta-300 transition-all"
              >
                Prendre RDV
              </a>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="rounded-full border-2 border-sage-500 px-8 py-3.5 text-base font-semibold text-sage-700 hover:bg-sage-50 transition-colors"
              >
                Nos services
              </a>
            </div>
            <ul className="flex items-center gap-6 pt-4 text-sm text-brown-400 list-none" aria-label="Points forts">
              <li className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sage-100 text-sage-600 text-sm" aria-hidden="true">✓</span>
                Méthodes douces
              </li>
              <li className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sage-100 text-sage-600 text-sm" aria-hidden="true">✓</span>
                Certifiée
              </li>
              <li className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sage-100 text-sage-600 text-sm" aria-hidden="true">✓</span>
                À domicile
              </li>
            </ul>
          </div>

          {/* Illustration */}
          <div className="relative flex justify-center lg:justify-end" aria-hidden="true">
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-gradient-to-br from-sage-200 to-cream-300 flex items-center justify-center shadow-2xl shadow-sage-100">
              <span className="text-[120px] sm:text-[150px] leading-none select-none">🐕</span>
              <div className="absolute -top-4 -right-4 h-16 w-16 rounded-full bg-sage-300/50" />
              <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full bg-terracotta-200/50" />
              <div className="absolute top-1/4 -left-8 h-10 w-10 rounded-full bg-cream-400/40" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
