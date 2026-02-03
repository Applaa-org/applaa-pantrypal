import { useState } from 'react';
import { usePantry } from '../hooks/usePantry';
import { cn } from '../lib/utils';
import { Check, Plus, Trash2, Edit2 } from 'lucide-react';

const CATEGORIES = ['Grains', 'Produce', 'Dairy', 'Meat', 'Pantry', 'Frozen', 'Spices', 'Other'];

export function PantryList() {
  const { items, loading, error, addItem, toggleItem, removeItem } = usePantry();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', quantity: 1, unit: 'pcs', category: 'Other' });

  if (loading) return <div className="text-center py-12">Loading pantry items...</div>;
  if (error) return <div className="text-center py-12 text-red-500">Error: {error}</div>;

  const checkedItems = items.filter(i => i.is_checked);
  const uncheckedItems = items.filter(i => !i.is_checked);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.name.trim()) return;
    
    try {
      await addItem(newItem.name, newItem.quantity, newItem.unit, newItem.category);
      setNewItem({ name: '', quantity: 1, unit: 'pcs', category: 'Other' });
      setShowAddForm(false);
    } catch (err) {
      alert('Failed to add item');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-800">Pantry Items</h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl"
        >
          <Plus size={24} />
          Add Item
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Item Name</label>
              <input
                type="text"
                value={newItem.name}
                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                placeholder="e.g., Rice"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
              <input
                type="number"
                value={newItem.quantity}
                onChange={(e) => setNewItem({ ...newItem, quantity: parseInt(e.target.value) || 1 })}
                min="1"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Unit</label>
              <select
                value={newItem.unit}
                onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              >
                <option value="pcs">Pieces</option>
                <option value="kg">Kilograms</option>
                <option value="g">Grams</option>
                <option value="L">Liters</option>
                <option value="ml">Milliliters</option>
                <option value="cups">Cups</option>
                <option value="tbsp">Tablespoons</option>
                <option value="tsp">Teaspoons</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={newItem.category}
                onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              >
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button
              type="submit"
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-all"
            >
              Add to Pantry
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-8 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl font-semibold transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-gray-700 flex items-center gap-2">
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            Available ({uncheckedItems.length})
          </h3>
          {uncheckedItems.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
              <p className="text-gray-500">No items available. Add some!</p>
            </div>
          ) : (
            <div className="space-y-2">
              {uncheckedItems.map(item => (
                <div
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={cn(
                    "group flex items-center gap-4 p-4 bg-white rounded-xl border-2 transition-all cursor-pointer hover:shadow-lg",
                    "active:scale-95",
                    item.is_checked ? "bg-gray-50 border-gray-200 opacity-60" : "border-gray-200 hover:border-blue-400"
                  )}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center transition-all",
                    item.is_checked ? "bg-green-500" : "bg-gray-200 group-hover:bg-blue-100"
                  )}>
                    <Check size={20} className={cn("text-white", !item.is_checked && "text-gray-500")} />
                  </div>
                  <div className="flex-1">
                    <p className={cn(
                      "text-lg font-medium transition-all",
                      item.is_checked ? "line-through text-gray-500" : "text-gray-800"
                    )}>
                      {item.name}
                    </p>
                    <p className="text-sm text-gray-500">{item.quantity} {item.unit} • {item.category}</p>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); removeItem(item.id); }}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-gray-700 flex items-center gap-2">
            <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
            Used ({checkedItems.length})
          </h3>
          {checkedItems.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
              <p className="text-gray-500">No items used yet</p>
            </div>
          ) : (
            <div className="space-y-2">
              {checkedItems.map(item => (
                <div
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border-2 border-gray-200 cursor-pointer hover:shadow-md transition-all"
                >
                  <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
                    <Check size={20} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="line-through text-gray-500 font-medium">{item.name}</p>
                    <p className="text-sm text-gray-400">{item.quantity} {item.unit} • {item.category}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}