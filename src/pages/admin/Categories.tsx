import { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabase';
import type { Database } from '../../lib/types';
import { Plus } from 'lucide-react';

type Category = Database['public']['Tables']['categories']['Row'];

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchCategories() {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('system', { ascending: true })
        .order('display_order', { ascending: true });
      
      if (!error && data) {
        setCategories(data);
      }
      setIsLoading(false);
    }
    fetchCategories();
  }, []);

  if (isLoading) {
    return <div className="animate-pulse h-64 bg-white rounded-xl border border-[#e5dcd1]"></div>;
  }

  return (
    <div className="bg-white rounded-xl border border-[#e5dcd1] overflow-hidden">
      <div className="p-6 border-b border-[#e5dcd1] flex justify-between items-center">
        <h2 className="text-xl font-bold" style={{ color: 'var(--color-ink)' }}>Manage Categories</h2>
        <button className="flex items-center gap-2 bg-[#2B2119] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-black transition-colors">
          <Plus size={16} />
          Add Category
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#fcfaf8] border-b border-[#e5dcd1] text-xs uppercase text-gray-500 font-semibold">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">System</th>
              <th className="px-6 py-4">Slug</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e5dcd1]">
            {categories.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                  No categories found.
                </td>
              </tr>
            ) : (
              categories.map(cat => (
                <tr key={cat.id} className="hover:bg-[#fcfaf8] transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{cat.name}</td>
                  <td className="px-6 py-4 capitalize">{cat.system.replace('_', ' ')}</td>
                  <td className="px-6 py-4 font-mono text-gray-500">{cat.slug}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 rounded text-xs font-semibold ${cat.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                      {cat.is_active ? 'Active' : 'Hidden'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-4">
                    <button className="text-blue-600 hover:underline font-medium">Edit</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
