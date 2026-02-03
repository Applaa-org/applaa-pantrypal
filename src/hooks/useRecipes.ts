import { useState, useEffect } from 'react';
import { getRecipes, addRecipe as addRecipeAPI, type Recipe } from '../lib/api';

export function useRecipes() {
  const [allRecipes, setAllRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadRecipes();
  }, []);

  async function loadRecipes() {
    try {
      setLoading(true);
      setError(null);
      const data = await getRecipes();
      setAllRecipes(data);
    } catch (err: any) {
      console.error('Failed to load recipes:', err);
      setError(err.message || 'Failed to load recipes');
    } finally {
      setLoading(false);
    }
  }

  /**
   * Filters recipes based on available ingredients.
   * A recipe matches if it shares at least one ingredient with the pantry.
   */
  function getSuggestedRecipes(pantryIngredients: string[]) {
    if (pantryIngredients.length === 0) return [];
    
    const normalizedPantry = pantryIngredients.map(i => i.toLowerCase().trim());
    
    return allRecipes.filter(recipe => {
      const recipeIngredients = recipe.ingredients.map(i => i.toLowerCase().trim());
      // Match if at least one ingredient from the recipe is in the pantry
      return recipeIngredients.some(ing => 
        normalizedPantry.some(p => p.includes(ing) || ing.includes(p))
      );
    }).sort((a, b) => {
      // Sort by how many ingredients match (higher first)
      const aMatches = a.ingredients.filter(ing => 
        normalizedPantry.some(p => p.includes(ing.toLowerCase()) || ing.toLowerCase().includes(p))
      ).length;
      const bMatches = b.ingredients.filter(ing => 
        normalizedPantry.some(p => p.includes(ing.toLowerCase()) || ing.toLowerCase().includes(p))
      ).length;
      return bMatches - aMatches;
    });
  }

  async function createRecipe(recipe: Omit<Recipe, 'id'>) {
    try {
      const newRecipe = await addRecipeAPI(recipe);
      setAllRecipes([newRecipe, ...allRecipes]);
      return newRecipe;
    } catch (err: any) {
      console.error('Failed to add recipe:', err);
      throw err;
    }
  }

  return { 
    recipes: allRecipes, 
    loading, 
    error, 
    getSuggestedRecipes, 
    createRecipe, 
    refresh: loadRecipes 
  };
}