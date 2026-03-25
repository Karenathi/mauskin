export default function ProductsPage() {
    return (
      <div className="container-custom py-12">
        <h1 className="heading mb-8">Tous nos produits</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="border rounded-lg p-4">
              <div className="bg-gray-100 h-48 rounded-lg mb-4" />
              <h3 className="font-medium">Produit {i}</h3>
              <p className="text-primary">49,00 €</p>
            </div>
          ))}
        </div>
      </div>
    )
  }