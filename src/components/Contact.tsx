import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" aria-label="Contact" className="bg-sage-50/50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-wider text-terracotta-500">
              Contact
            </p>
            <h2 className="text-3xl sm:text-4xl font-heading text-brown-900">
              Prêt à commencer ?
            </h2>
            <p className="text-brown-500 text-lg leading-relaxed">
              Prenez rendez-vous pour une première séance découverte gratuite.
              Ensemble, nous définirons un programme adapté à votre chien.
            </p>
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-100 text-xl">
                  📍
                </span>
                <div>
                  <p className="text-sm font-semibold text-brown-800">Zone d'intervention</p>
                  <p className="text-sm text-brown-400">Paris et Île-de-France (30 km)</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-100 text-xl">
                  📞
                </span>
                <div>
                  <p className="text-sm font-semibold text-brown-800">Téléphone</p>
                  <p className="text-sm text-brown-400">06 12 34 56 78</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sage-100 text-xl">
                  ✉️
                </span>
                <div>
                  <p className="text-sm font-semibold text-brown-800">Email</p>
                  <p className="text-sm text-brown-400">contact@pawpositive.fr</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-2xl bg-white p-8 shadow-lg border border-cream-300">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <span className="text-5xl mb-4">🎉</span>
                <h3 className="text-xl font-heading text-brown-900 mb-2">Merci !</h3>
                <p className="text-brown-500">
                  Votre message a bien été envoyé. Je vous recontacte sous 24h.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-brown-700 mb-1.5">
                    Nom complet
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full rounded-xl border border-cream-300 px-4 py-3 text-sm text-brown-800 placeholder:text-brown-300 focus:border-sage-400 focus:ring-2 focus:ring-sage-100 outline-none transition-all"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-brown-700 mb-1.5">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-xl border border-cream-300 px-4 py-3 text-sm text-brown-800 placeholder:text-brown-300 focus:border-sage-400 focus:ring-2 focus:ring-sage-100 outline-none transition-all"
                    placeholder="votre@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-brown-700 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="w-full rounded-xl border border-cream-300 px-4 py-3 text-sm text-brown-800 placeholder:text-brown-300 focus:border-sage-400 focus:ring-2 focus:ring-sage-100 outline-none transition-all resize-none"
                    placeholder="Décrivez votre situation et les besoins de votre chien..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-terracotta-500 py-3.5 text-sm font-semibold text-white hover:bg-terracotta-600 transition-colors shadow-md shadow-terracotta-200"
                >
                  Envoyer ma demande
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
