import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';

export type CartItem = {
  id: string; // Database ID or local UUID
  product_id: string;
  variant_id?: string;
  quantity: number;
  product: {
    name: string;
    slug: string;
    base_price: number;
    sale_price: number | null;
    is_on_sale: boolean;
    image_url?: string;
  };
  variant?: {
    color: string;
    hex: string;
  };
};

interface CartState {
  items: CartItem[];
  isLoading: boolean;
  isOpen: boolean;
  subtotal: number;
}

interface CartContextType extends CartState {
  addItem: (item: Omit<CartItem, 'id'>) => Promise<void>;
  updateQuantity: (id: string, quantity: number) => Promise<void>;
  removeItem: (id: string) => Promise<void>;
  clearCart: () => Promise<void>;
  setIsOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'lqd_cart';

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  // Load cart data
  useEffect(() => {
    async function loadCart() {
      setIsLoading(true);
      if (user) {
        // Load from Supabase
        const { data, error } = await supabase
          .from('cart_items')
          .select(`
            id,
            product_id,
            variant_id,
            quantity,
            products:product_id (name, slug, base_price, sale_price, is_on_sale),
            product_variants:variant_id (color, hex)
          `)
          .eq('user_id', user.id);

        if (!error && data) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const mappedItems: CartItem[] = data.map((row: any) => ({
            id: row.id,
            product_id: row.product_id,
            variant_id: row.variant_id,
            quantity: row.quantity,
            product: {
              name: row.products.name,
              slug: row.products.slug,
              base_price: row.products.base_price,
              sale_price: row.products.sale_price,
              is_on_sale: row.products.is_on_sale,
              image_url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=200&h=200', // Mock image
            },
            variant: row.product_variants ? {
              color: row.product_variants.color,
              hex: row.product_variants.hex,
            } : undefined,
          }));
          setItems(mappedItems);
        }
      } else {
        // Load from local storage
        const local = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (local) {
          try {
            setItems(JSON.parse(local));
          } catch (e) {
            console.error('Failed to parse local cart', e);
          }
        }
      }
      setIsLoading(false);
    }
    
    loadCart();
  }, [user]);

  // Sync to local storage for guests
  useEffect(() => {
    if (!user && !isLoading) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, user, isLoading]);

  const addItem = useCallback(async (newItem: Omit<CartItem, 'id'>) => {
    setIsOpen(true);
    
    if (user) {
      // Add to DB
      const { data, error } = await (supabase as any)
        .from('cart_items')
        .insert({
          user_id: user.id,
          product_id: newItem.product_id,
          variant_id: newItem.variant_id || null,
          quantity: newItem.quantity,
        })
        .select()
        .single();
        
      if (!error && data) {
        setItems(prev => [...prev, { ...newItem, id: data.id }]);
      }
    } else {
      // Add to local
      const existing = items.find(i => i.product_id === newItem.product_id && i.variant_id === newItem.variant_id);
      if (existing) {
        setItems(prev => prev.map(i => 
          i.id === existing.id ? { ...i, quantity: i.quantity + newItem.quantity } : i
        ));
      } else {
        setItems(prev => [...prev, { ...newItem, id: crypto.randomUUID() }]);
      }
    }
  }, [user, items]);

  const updateQuantity = useCallback(async (id: string, quantity: number) => {
    if (quantity <= 0) {
      await removeItem(id);
      return;
    }

    if (user) {
      await (supabase as any).from('cart_items').update({ quantity } as any).eq('id', id).eq('user_id', user.id);
    }
    
    setItems(prev => prev.map(i => i.id === id ? { ...i, quantity } : i));
  }, [user]);

  const removeItem = useCallback(async (id: string) => {
    if (user) {
      await supabase.from('cart_items').delete().eq('id', id).eq('user_id', user.id);
    }
    setItems(prev => prev.filter(i => i.id !== id));
  }, [user]);

  const clearCart = useCallback(async () => {
    if (user) {
      await supabase.from('cart_items').delete().eq('user_id', user.id);
    } else {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
    setItems([]);
  }, [user]);

  const subtotal = items.reduce((acc, item) => {
    const price = item.product.is_on_sale && item.product.sale_price 
      ? item.product.sale_price 
      : item.product.base_price;
    return acc + (price * item.quantity);
  }, 0);

  const value = {
    items,
    isLoading,
    isOpen,
    subtotal,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    setIsOpen,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
