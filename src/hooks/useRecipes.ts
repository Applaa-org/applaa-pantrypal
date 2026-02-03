import { useState, useEffect } from 'react';
import { getRecipes, getRecipesByIngredients, addRecipe as addRecipeAPI, type Recipe } from '../lib/api';

export function useRecipes() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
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
      setRecipes(data);
    } catch (err: any) {
      console.error('Failed to load recipes:', err);
      setError(err.message || 'Failed to load recipes');
    } finally {
      setLoading(false);
    }
  }

  async function getRecipesForIngredients(ingredients: string[]) {
    try {
      setLoading(true);
      setError(null);
      const data = await getRecipesByIngredients(ingredients);
      setRecipes(data);
      return data; // Return the data
    } catch (err: any) {
      console.error('Failed to get recipes:', err);
      setError(err.message || 'Failed to get recipes');
      throw err; // Re-throw the error
    } finally {
      setLoading(false);
    }
  }

  async function addRecipe(recipe: Omit<Recipe, 'id'>) {
    try {
      const newRecipe = await addRecipeAPI(recipe);
      setRecipes([newRecipe, ...recipes]);
    } catch (err: any) {
      console.error('Failed to add recipe:', err);
      throw err;
    }
  }

  return { recipes, loading, error, getRecipesForIngredients, addRecipe, refresh: loadRecipes };
}