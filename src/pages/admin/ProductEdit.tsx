import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import type { Database } from '../../lib/types';
import { Save, ArrowLeft } from 'lucide-react';

type Product = Database['public']['Tables']['products']['Row'];

export default function ProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = id === 'new';

  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    slug: '',
    sku: '',
    base_price: 0,
    status: 'draft',
    stock_quantity: 0,
    description: '',
  });

  const [isLoading, setIsLoading] = useState(!isNew);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isNew) {
      fetchProduct();
    }
  }, [id]);

  async function fetchProduct() {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id || '')
      .single();
    
    if (!error && data) {
      setFormData(data);
    }
    setIsLoading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsSaving(true);
    
    if (isNew) {
      const { error } = await (supabase as any)
        .from('products')
        .insert([formData]);
      if (!error) navigate('/admin/products');
    } else {
      const { error } = await (supabase as any)
        .from('products')
        .update({ ...formData, updated_at: new Date().toISOString() })
        .eq('id', id);
      if (!error) navigate('/admin/products');
    }
    
    setIsSaving(false);
  }

  if (isLoading) {
    return <div className="animate-pulse h-96 bg-white rounded-xl border border-[#e5dcd1]"></div>;
  }

  return (
    <div className="max-w-4xl">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('/admin/products')} className="p-2 hover:bg-[#e5dcd1] rounded-full transition-colors">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-2xl font-bold" style={{ color: 'var(--color-ink)' }}>
          {isNew ? 'Create Product' : 'Edit Product'}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-[#e5dcd1] p-6 space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Name</label>
            <input 
              required
              type="text" 
              className="w-full border rounded-lg p-2"
              value={formData.name || ''}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Slug</label>
            <input 
              required
              type="text" 
              className="w-full border rounded-lg p-2"
              value={formData.slug || ''}
              onChange={e => setFormData({ ...formData, slug: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">SKU</label>
            <input 
              required
              type="text" 
              className="w-full border rounded-lg p-2 font-mono"
              value={formData.sku || ''}
              onChange={e => setFormData({ ...formData, sku: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Status</label>
            <select 
              className="w-full border rounded-lg p-2 capitalize"
              value={formData.status || 'draft'}
              onChange={e => setFormData({ ...formData, status: e.target.value as any })}
            >
              <option value="draft">Draft</option>
              <option value="active">Active</option>
              <option value="archived">Archived</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Base Price (KES)</label>
            <input 
              required
              type="number" 
              className="w-full border rounded-lg p-2"
              value={formData.base_price || 0}
              onChange={e => setFormData({ ...formData, base_price: Number(e.target.value) })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Stock Quantity</label>
            <input 
              required
              type="number" 
              className="w-full border rounded-lg p-2"
              value={formData.stock_quantity || 0}
              onChange={e => setFormData({ ...formData, stock_quantity: Number(e.target.value) })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Description</label>
          <textarea 
            className="w-full border rounded-lg p-2"
            rows={5}
            value={formData.description || ''}
            onChange={e => setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        <div className="flex justify-end pt-6 border-t border-[#e5dcd1]">
          <button 
            type="submit" 
            disabled={isSaving}
            className="flex items-center gap-2 bg-[#2B2119] text-white px-6 py-2.5 rounded-lg font-medium hover:bg-black transition-colors disabled:opacity-50"
          >
            <Save size={18} />
            {isSaving ? 'Saving...' : 'Save Product'}
          </button>
        </div>
      </form>
    </div>
  );
}
