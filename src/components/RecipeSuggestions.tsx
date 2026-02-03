import { useState } from 'react';
import { usePantry } from '../hooks/usePantry';
import { useRecipes } from '../hooks/useRecipes';
import { cn } from '../lib/utils';
import { Utensils, Clock, Flame, Star, Sparkles, CheckCircle2 } from 'lucide-react';

export function RecipeSuggestions() {
  const { items, loading: pantryLoading } = usePantry();
  const { recipes, loading: recipesLoading, getRecipesForIngredients } = useRecipes();
  
  const [suggestedRecipes, setSuggestedRecipes] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [matchedIngredients, setMatchedIngredients] = useState<string[]>([]);

  const availableIngredients = items
    .filter(i => !i.is_checked)
    .map(i => i.name.toLowerCase());

  const handleSuggestRecipes = async () => {
    if (availableIngredients.length === 0) {
      alert('Please add some pantry items first!');
      return;
    }
    
    try {
      const suggestions = await getRecipesForIngredients(availableIngredients);
      setSuggestedRecipes(suggestions);
      setShowSuggestions(true);
      
      // Calculate matched ingredients
      const allMatchedIngredients = suggestions.flatMap(recipe => 
        recipe.ingredients.filter(ing => 
          availableIngredients.some(ing2 => 
            ing.toLowerCase().includes(ing2) || ing2.includes(ing.toLowerCase())
          )
        )
      );
      setMatchedIngredients([...new Set(allMatchedIngredients)]);
    } catch (err) {
      alert('Failed to get recipe suggestions');
      console.error(err);
    }
  };

  if (pantryLoading) return <div className="text-center py-12">Loading pantry...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
          <Utensils size={36} className="text-blue-600" />
          Recipe Suggestions
        </h2>
        <button
          onClick={handleSuggestRecipes}
          disabled={availableIngredients.length === 0}
          className={cn(
            "flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all shadow-lg",
            "active:scale-95",
            availableIngredients.length === 0
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white"
          )}
        >
          <Sparkles size={24} />
          Suggest Recipes
        </button>
      </div>

      {showSuggestions && (
        <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-6 border-2 border-orange-200">
          <div className="flex items-center gap-3 mb-3">
            <CheckCircle2 size={28} className="text-orange-600" />
            <div>
              <p className="text-lg font-bold text-gray-800">
                Found {suggestedRecipes.length} recipes using your ingredients!
              </p>
              <p className="text-sm text-gray-600">
                {matchedIngredients.length} unique ingredients matched
              </p>
            </div>
          </div>
          {matchedIngredients.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {matchedIngredients.slice(0, 10).map((ing, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium"
                >
                  {ing}
                </span>
              ))}
              {matchedIngredients.length > 10 && (
                <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                  +{matchedIngredients.length - 10} more
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {recipesLoading ? (
        <div className="text-center py-12">Loading recipes...</div>
      ) : recipes.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
          <Utensils size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-500 text-lg">No recipes yet. Add some recipes to get started!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {suggestedRecipes.length > 0 ? (
            suggestedRecipes.map(recipe => (
              <div
                key={recipe.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all border-2 border-gray-200 hover:border-orange-400"
              >
                <div className="relative">
                  <img
                    src={recipe.image_url}
                    alt={recipe.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 right-3 flex gap-2">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur rounded-full text-sm font-medium text-gray-700 flex items-center gap-1">
                      <Clock size={16} />
                      {recipe.prep_time}
                    </span>
                    <span className="px-3 py-1 bg-white/90 backdrop-blur rounded-full text-sm font-medium text-gray-700 flex items-center gap-1">
                      <Flame size={16} />
                      {recipe.difficulty}
                    </span>
                  </div>
                </div>
                
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{recipe.name}</h3>
                  
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-600 mb-2">Ingredients:</p>
                    <div className="flex flex-wrap gap-2">
                      {recipe.ingredients.slice(0, 4).map((ing: string, idx: number) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm"
                        >
                          {ing}
                        </span>
                      ))}
                      {recipe.ingredients.length > 4 && (
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                          +{recipe.ingredients.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill={i < 3 ? "currentColor" : "none"} />
                      ))}
                    </div>
                    <button className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-medium transition-all">
                      View Recipe
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
              <Utensils size={48} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500 text-lg">
                No recipes found with your current pantry items. Try adding more ingredients!
              </p>
            </div>
          )}
        </div>
      )}

      <div className="bg-blue-50 rounded-2xl p-6 border-2 border-blue-200">
        <h3 className="text-xl font-bold text-blue-800 mb-3 flex items-center gap-2">
          <Sparkles size={24} className="text-blue-600" />
          How It Works
        </h3>
        <ol className="space-y-2 text-blue-700">
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
            <span>Add pantry items to track what you have</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
            <span>Click "Suggest Recipes" to find meals you can make</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
            <span>Check off items as you use them</span>
          </li>
        </ol>
      </div>

      <div className="bg-yellow-50 rounded-2xl p-6 border-2 border-yellow-200">
        <h3 className="text-xl font-bold text-yellow-800 mb-2 flex items-center gap-2">
          <Star size={24} className="text-yellow-600" />
          Disclaimer
        </h3>
        <p className="text-yellow-700">
          This tool provides cooking suggestions based on your pantry items. Always verify ingredient quantities and follow proper cooking safety practices. Cooking assistance only.
        </p>
      </div>
    </div>
  );
}