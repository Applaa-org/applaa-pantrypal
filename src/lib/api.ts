const API_URL = 'https://haix.ai/api';

// Generate unique table name to avoid conflicts
const randomString = 'p4n7r3y';
const PANTRY_TABLE = `pantry_items_${randomString}`;
const RECIPES_TABLE = `recipes_${randomString}`;

export interface PantryItem {
  id: number;
  name: string;
  quantity: number;
  unit: string;
  category: string;
  is_checked: boolean;
  created_at: string;
}

export interface Recipe {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string;
  image_url: string;
  tags: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  prep_time: string;
}

export async function getPantryItems(): Promise<PantryItem[]> {
  const response = await fetch(`${API_URL}/${PANTRY_TABLE}`);
  if (!response.ok) throw new Error('Failed to fetch pantry items');
  return response.json();
}

export async function addPantryItem(name: string, quantity: number, unit: string, category: string): Promise<PantryItem> {
  const response = await fetch(`${API_URL}/${PANTRY_TABLE}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, quantity, unit, category, is_checked: false }),
  });
  if (!response.ok) throw new Error('Failed to add pantry item');
  return response.json();
}

export async function updatePantryItem(id: number, updates: Partial<PantryItem>): Promise<PantryItem> {
  const response = await fetch(`${API_URL}/${PANTRY_TABLE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  if (!response.ok) throw new Error('Failed to update pantry item');
  return response.json();
}

export async function deletePantryItem(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${PANTRY_TABLE}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete pantry item');
}

export async function getRecipes(): Promise<Recipe[]> {
  const response = await fetch(`${API_URL}/${RECIPES_TABLE}`);
  if (!response.ok) throw new Error('Failed to fetch recipes');
  return response.json();
}

export async function addRecipe(recipe: Omit<Recipe, 'id'>): Promise<Recipe> {
  const response = await fetch(`${API_URL}/${RECIPES_TABLE}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(recipe),
  });
  if (!response.ok) throw new Error('Failed to add recipe');
  return response.json();
}