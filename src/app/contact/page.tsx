export default function ContactPage() {
    return (
      <div className="container-custom py-12 max-w-2xl mx-auto">
        <h1 className="heading mb-8 text-center">Contact & FAQ</h1>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-xl font-medium mb-4">Nous contacter</h2>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Nom"
                className="w-full px-4 py-2 border rounded-lg"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-2 border rounded-lg"
              />
              <textarea
                placeholder="Votre message"
                rows={4}
                className="w-full px-4 py-2 border rounded-lg"
              />
              <button className="bg-primary text-white px-6 py-2 rounded-lg">
                Envoyer
              </button>
            </form>
          </div>
          
          <div>
            <h2 className="text-xl font-medium mb-4">Questions fréquentes</h2>
            <div className="space-y-4">
              <details>
                <summary className="font-medium cursor-pointer">Livraison offerte ?</summary>
                <p className="mt-2 text-gray-600">Oui dès 49€ d'achat.</p>
              </details>
              <details>
                <summary className="font-medium cursor-pointer">Retours ?</summary>
                <p className="mt-2 text-gray-600">30 jours pour changer d'avis.</p>
              </details>
            </div>
          </div>
        </div>
      </div>
    )
  }