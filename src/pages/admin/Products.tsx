import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { formatPrice } from '../../lib/utils';
import type { Database } from '../../lib/types';
import { Plus, Edit } from 'lucide-react';

type Product = Database['public']['Tables']['products']['Row'];

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (!error && data) {
        setProducts(data);
      }
      setIsLoading(false);
    }
    fetchProducts();
  }, []);

  if (isLoading) {
    return <div className="animate-pulse h-64 bg-white rounded-xl border border-[#e5dcd1]"></div>;
  }

  return (
    <div className="bg-white rounded-xl border border-[#e5dcd1] overflow-hidden">
      <div className="p-6 border-b border-[#e5dcd1] flex justify-between items-center">
        <h2 className="text-xl font-bold" style={{ color: 'var(--color-ink)' }}>Manage Products</h2>
        <Link to="/admin/products/new/edit" className="flex items-center gap-2 bg-[#2B2119] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-black transition-colors">
          <Plus size={16} />
          Add Product
        </Link>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#fcfaf8] border-b border-[#e5dcd1] text-xs uppercase text-gray-500 font-semibold">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">SKU</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Stock</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e5dcd1]">
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                  No products found.
                </td>
              </tr>
            ) : (
              products.map(product => (
                <tr key={product.id} className="hover:bg-[#fcfaf8] transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900 line-clamp-1">{product.name}</td>
                  <td className="px-6 py-4 font-mono text-gray-500">{product.sku}</td>
                  <td className="px-6 py-4 font-mono font-medium">{formatPrice(product.base_price)}</td>
                  <td className="px-6 py-4">{product.stock_quantity}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2 py-1 rounded text-xs font-semibold capitalize
                      ${product.status === 'active' ? 'bg-green-100 text-green-800' : ''}
                      ${product.status === 'draft' ? 'bg-gray-100 text-gray-800' : ''}
                      ${product.status === 'archived' ? 'bg-red-100 text-red-800' : ''}
                    `}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link to={`/admin/products/${product.id}/edit`} className="inline-flex items-center gap-1 text-blue-600 hover:underline font-medium">
                      <Edit size={14} /> Edit
                    </Link>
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
