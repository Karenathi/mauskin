import Link from 'next/link'

export default function HomePage() {
  return (
    <>
      {/* Hero section */}
      <section className="bg-gradient-to-r from-secondary/30 to-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-6xl font-light tracking-tight mb-6">
            Une peau éclatante,{' '}
            <span className="font-semibold text-primary">naturellement</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Des soins clean, formulés avec des ingrédients actifs pour révéler votre beauté naturelle.
          </p>
          <Link
            href="/products"
            className="inline-block bg-primary text-white px-8 py-3 rounded-full hover:bg-primary-light transition"
          >
            Découvrir nos produits
          </Link>
        </div>
      </section>

      {/* Best-sellers preview */}
      <section className="container-custom py-16">
        <h2 className="heading text-center mb-12">Nos best-sellers</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Placeholder produits */}
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gray-50 rounded-lg p-6 text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4" />
              <h3 className="font-medium mb-2">Produit {i}</h3>
              <p className="text-primary font-semibold">49,00 €</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA diagnostic */}
      <section className="bg-primary/5 py-16">
        <div className="container-custom text-center">
          <h2 className="heading mb-4">Quelle routine pour votre peau ?</h2>
          <p className="text-gray-600 mb-8">
            Répondez à notre quiz et recevez une routine personnalisée.
          </p>
          <Link
            href="/diagnostic"
            className="inline-block border-2 border-primary text-primary px-8 py-3 rounded-full hover:bg-primary hover:text-white transition"
          >
            Faire le diagnostic
          </Link>
        </div>
      </section>
    </>
  )
}