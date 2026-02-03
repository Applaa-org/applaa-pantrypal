import { useState, useEffect } from 'react';
import { getPantryItems, addPantryItem, updatePantryItem, deletePantryItem, type PantryItem } from '../lib/api';

export function usePantry() {
  const [items, setItems] = useState<PantryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadItems();
  }, []);

  async function loadItems() {
    try {
      setLoading(true);
      setError(null);
      const data = await getPantryItems();
      setItems(data);
    } catch (err: any) {
      console.error('Failed to load pantry items:', err);
      setError(err.message || 'Failed to load pantry items');
    } finally {
      setLoading(false);
    }
  }

  async function addItem(name: string, quantity: number, unit: string, category: string) {
    try {
      const newItem = await addPantryItem(name, quantity, unit, category);
      setItems([newItem, ...items]);
    } catch (err: any) {
      console.error('Failed to add item:', err);
      throw err;
    }
  }

  async function toggleItem(id: number) {
    const item = items.find(i => i.id === id);
    if (!item) return;
    
    try {
      const updated = await updatePantryItem(id, { is_checked: !item.is_checked });
      setItems(items.map(i => i.id === id ? updated : i));
    } catch (err: any) {
      console.error('Failed to toggle item:', err);
      throw err;
    }
  }

  async function updateItem(id: number, updates: Partial<PantryItem>) {
    try {
      const updated = await updatePantryItem(id, updates);
      setItems(items.map(i => i.id === id ? updated : i));
    } catch (err: any) {
      console.error('Failed to update item:', err);
      throw err;
    }
  }

  async function removeItem(id: number) {
    try {
      await deletePantryItem(id);
      setItems(items.filter(i => i.id !== id));
    } catch (err: any) {
      console.error('Failed to remove item:', err);
      throw err;
    }
  }

  return { items, loading, error, addItem, toggleItem, updateItem, removeItem, refresh: loadItems };
}