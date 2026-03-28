const certifications = [
  'Diplômée en comportement canin',
  'Certifiée en éducation positive',
  'Formation continue en éthologie',
  'Membre du réseau Canin Positif',
]

export default function About() {
  return (
    <section id="about" aria-label="À propos" className="bg-sage-50/50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photo placeholder */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-sage-200 to-cream-200 aspect-[4/5] flex items-end justify-center shadow-xl" role="img" aria-label="Portrait de l'éducatrice canine PawPositive">
              <span className="text-[200px] leading-none select-none opacity-80" aria-hidden="true">👩‍🦰</span>
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-4 sm:right-8 rounded-xl bg-white p-4 shadow-lg border border-cream-300">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-terracotta-100 text-2xl" aria-hidden="true">
                  🏆
                </div>
                <div>
                  <p className="text-2xl font-bold text-brown-900">8+</p>
                  <p className="text-xs text-brown-400">Années d'expérience</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-terracotta-500">
              À propos
            </p>
            <h2 className="text-3xl sm:text-4xl font-heading text-brown-900">
              L'éducation par la{' '}
              <span className="text-sage-600">bienveillance</span>
            </h2>
            <p className="text-brown-500 leading-relaxed">
              Passionnée par le monde canin depuis toujours, je me suis spécialisée
              dans l'éducation positive. Ma philosophie : comprendre le chien pour
              mieux communiquer avec lui, sans aucune forme de violence ou de
              domination.
            </p>
            <p className="text-brown-500 leading-relaxed">
              Chaque séance est pensée pour renforcer le lien entre le maître et
              son chien. J'interviens à domicile ou en extérieur, dans un
              environnement familier qui favorise l'apprentissage.
            </p>

            <div className="pt-4">
              <h3 className="text-sm font-semibold text-brown-800 mb-4">
                Certifications & formations
              </h3>
              <ul className="space-y-3">
                {certifications.map((cert) => (
                  <li key={cert} className="flex items-center gap-3 text-brown-500">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sage-100 text-sage-700 text-xs font-bold">
                      ✓
                    </span>
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
