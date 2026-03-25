export default function Footer() {
    return (
      <footer className="bg-gray-50 border-t border-gray-200 mt-20">
        <div className="container-custom py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Glow & Co</h3>
              <p className="text-sm text-gray-600">
                Des soins skincare clean, efficaces et respectueux de votre peau.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4">Aide</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="/contact">Contact</a></li>
                <li><a href="/faq">FAQ</a></li>
                <li><a href="/livraison">Livraison</a></li>
                <li><a href="/retours">Retours</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Légal</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="/cgv">CGV</a></li>
                <li><a href="/mentions-legales">Mentions légales</a></li>
                <li><a href="/politique-confidentialite">Confidentialité</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Newsletter</h4>
              <p className="text-sm text-gray-600 mb-2">
                10% de réduction sur votre première commande
              </p>
              <input
                type="email"
                placeholder="Votre email"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-500">
            © 2026 Glow & Co. Tous droits réservés.
          </div>
        </div>
      </footer>
    )
  }