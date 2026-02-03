import { MadeWithApplaa } from "@/components/made-with-applaa";
import { PantryList } from "@/components/PantryList";
import { RecipeSuggestions } from "@/components/RecipeSuggestions";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl shadow-lg border-b border-gray-200/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-2xl">P</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
                  PantryPal
                </h1>
                <p className="text-sm text-gray-500">Track & Cook Smarter</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Your Personal Kitchen Assistant
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Never wonder what to cook again. Track your pantry items and get instant recipe suggestions based on what you have.
            </p>
          </div>

          <PantryList />
          <RecipeSuggestions />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-12 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              Made with ❤️ using Applaa
            </p>
            <MadeWithApplaa />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;