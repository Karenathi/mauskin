export default function DiagnosticPage() {
    return (
      <div className="container-custom py-12 max-w-2xl mx-auto">
        <h1 className="heading mb-4 text-center">Diagnostic peau</h1>
        <p className="text-center text-gray-600 mb-12">
          Répondez à 5 questions pour trouver votre routine idéale.
        </p>
        
        <div className="space-y-8">
          <div className="border rounded-lg p-6">
            <h3 className="font-medium mb-4">Question 1 : Votre type de peau ?</h3>
            <div className="space-y-2">
              {['Sèche', 'Mixte', 'Grasse', 'Normale'].map((type) => (
                <label key={type} className="flex items-center space-x-3">
                  <input type="radio" name="skinType" className="form-radio" />
                  <span>{type}</span>
                </label>
              ))}
            </div>
          </div>
          
          <button className="w-full bg-primary text-white py-3 rounded-lg hover:bg-primary-light transition">
            Voir ma routine
          </button>
        </div>
      </div>
    )
  }