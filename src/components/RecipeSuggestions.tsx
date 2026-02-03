import { useState } from 'react';
import { usePantry } from '../hooks/usePantry';
import { useRecipes } from '../hooks/useRecipes';
import { cn } from '../lib/utils';
import { Utensils, Clock, Flame, Star, Sparkles, ChevronRight } from 'lucide-react';

export function RecipeSuggestions() {
  const { items, loading: pantryLoading } = usePantry();
  const { loading: recipesLoading, getSuggestedRecipes } = useRecipes();
  
  const [suggestedRecipes, setSuggestedRecipes] = useState<any[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const availableIngredients = items
    .filter(i => !i.is_checked)
    .map(i => i.name.toLowerCase());

  const handleSuggestRecipes = () => {
    const suggestions = getSuggestedRecipes(availableIngredients);
    setSuggestedRecipes(suggestions);
    setHasSearched(true);
  };

  if (pantryLoading) return <div className="text-center py-12">Loading pantry...</div>;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600">
            <Utensils size={32} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">What can I cook?</h2>
            <p className="text-gray-500">Based on {availableIngredients.length} items in your pantry</p>
          </div>
        </div>
        <button
          onClick={handleSuggestRecipes}
          disabled={availableIngredients.length === 0}
          className={cn(
            "w-full md:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold transition-all shadow-lg active:scale-95",
            availableIngredients.length === 0
              ? "bg-gray-100 text-gray-400 cursor-not-allowed shadow-none"
              : "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white"
          )}
        >
          <Sparkles size={20} />
          Find Recipes
        </button>
      </div>

      {hasSearched && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-800">
              {suggestedRecipes.length > 0 
                ? `We found ${suggestedRecipes.length} matches!` 
                : "No exact matches found"}
            </h3>
            {suggestedRecipes.length === 0 && (
              <p className="text-gray-500">Try adding more basic ingredients like Rice, Pasta, or Eggs.</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {suggestedRecipes.map(recipe => {
              const matchingCount = recipe.ingredients.filter((ing: string) => 
                availableIngredients.some(p => p.includes(ing.toLowerCase()) || ing.toLowerCase().includes(p))
              ).length;

              return (
                <div
                  key={recipe.id}
                  className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100 hover:border-orange-200"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={recipe.image_url || "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800&auto=format&fit=crop&q=60"}
                      alt={recipe.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-xs font-bold text-orange-600 shadow-sm">
                        {matchingCount} / {recipe.ingredients.length} Ingredients
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-3 text-xs font-medium text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock size={14} className="text-blue-500" />
                        {recipe.prep_time}
                      </span>
                      <span className="flex items-center gap-1">
                        <Flame size={14} className="text-red-500" />
                        {recipe.difficulty}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-gray-800 mb-4 group-hover:text-orange-600 transition-colors">
                      {recipe.name}
                    </h4>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {recipe.ingredients.slice(0, 3).map((ing: string, idx: number) => {
                        const isMatch = availableIngredients.some(p => p.includes(ing.toLowerCase()) || ing.toLowerCase().includes(p));
                        return (
                          <span
                            key={idx}
                            className={cn(
                              "px-2.5 py-1 rounded-lg text-xs font-medium",
                              isMatch 
                                ? "bg-green-50 text-green-700 border border-green-100" 
                                : "bg-gray-50 text-gray-500 border border-gray-100"
                            )}
                          >
                            {ing}
                          </span>
                        );
                      })}
                      {recipe.ingredients.length > 3 && (
                        <span className="text-xs text-gray-400 self-center">+{recipe.ingredients.length - 3} more</span>
                      )}
                    </div>

                    <button className="w-full flex items-center justify-center gap-2 py-3 bg-gray-50 hover:bg-orange-500 hover:text-white text-gray-700 rounded-xl font-bold transition-all group/btn">
                      View Recipe
                      <ChevronRight size={18} className="transition-transform group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {!hasSearched && !recipesLoading && (
        <div className="bg-blue-50 rounded-3xl p-8 border border-blue-100">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 flex-shrink-0">
              <Sparkles size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-blue-900 mb-2">Ready to cook?</h3>
              <p className="text-blue-700 mb-6">
                Add items like "Rice", "Chicken", "Eggs", or "Pasta" to your pantry, then click the button above to see what you can make!
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white/50 p-4 rounded-2xl">
                  <p className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">Step 1</p>
                  <p className="text-sm text-blue-800 font-medium">List your pantry items</p>
                </div>
                <div className="bg-white/50 p-4 rounded-2xl">
                  <p className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">Step 2</p>
                  <p className="text-sm text-blue-800 font-medium">Get smart suggestions</p>
                </div>
                <div className="bg-white/50 p-4 rounded-2xl">
                  <p className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">Step 3</p>
                  <p className="text-sm text-blue-800 font-medium">Cook and enjoy!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}