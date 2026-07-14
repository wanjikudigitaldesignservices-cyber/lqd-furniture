import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import { supabase } from '../lib/supabase';
import type { Database } from '../lib/types';

type Product = Database['public']['Tables']['products']['Row'];

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchResults() {
      setIsLoading(true);
      if (!query) {
        setResults([]);
        setIsLoading(false);
        return;
      }
      
      const { data } = await supabase
        .from('products')
        .select('*')
        .ilike('name', `%${query}%`)
        .eq('status', 'active');
        
      setResults(data || []);
      setIsLoading(false);
    }
    
    fetchResults();
  }, [query]);

  return (
    <div className="container-page py-12">
      <h1 className="mb-4">Search Results</h1>
      <p style={{ color: 'var(--color-ink-muted)' }}>
        Showing results for: <strong>"{query}"</strong>
      </p>

      {isLoading ? (
        <div className="py-24 text-center font-medium" style={{ color: 'var(--color-ink-muted)' }}>
          Searching catalog...
        </div>
      ) : results.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10 mt-8">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center">
          <p className="text-lg font-medium" style={{ color: 'var(--color-ink)' }}>No products found.</p>
          <p className="text-sm mt-2" style={{ color: 'var(--color-ink-muted)' }}>We couldn't find anything matching "{query}".</p>
        </div>
      )}
    </div>
  );
}
