import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, MapPin } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import type { Database } from '../../lib/types';

type Address = Database['public']['Tables']['addresses']['Row'];

export default function Addresses() {
  const { user } = useAuth();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchAddresses() {
      if (!user) return;
      const { data, error } = await supabase
        .from('addresses')
        .select('*')
        .eq('user_id', user.id)
        .order('is_default', { ascending: false });

      if (!error && data) {
        setAddresses(data);
      }
      setIsLoading(false);
    }
    fetchAddresses();
  }, [user]);

  if (isLoading) {
    return <div className="animate-pulse h-48 bg-[var(--color-bg)] rounded-xl"></div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold mb-2">My Addresses</h2>
          <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
            Manage your delivery addresses for faster checkout.
          </p>
        </div>
        <button 
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors hover:bg-[var(--color-bg)] border"
          style={{ borderColor: 'var(--color-border)', color: 'var(--color-ink)' }}
        >
          <Plus size={16} />
          Add New Address
        </button>
      </div>

      {addresses.length === 0 ? (
        <div className="py-12 text-center flex flex-col items-center border rounded-xl border-dashed" style={{ borderColor: 'var(--color-border)' }}>
          <div className="w-16 h-16 rounded-full bg-[var(--color-bg)] flex items-center justify-center mb-4">
            <MapPin size={24} style={{ color: 'var(--color-ink-muted)' }} />
          </div>
          <p className="font-medium mb-2">No addresses saved</p>
          <p className="text-sm mb-6" style={{ color: 'var(--color-ink-muted)' }}>
            Add your delivery address to speed up your next checkout.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {addresses.map((address) => (
            <div 
              key={address.id} 
              className={`p-6 border rounded-xl relative ${address.is_default ? 'bg-[var(--color-bg)]' : ''}`}
              style={{ borderColor: address.is_default ? 'var(--color-ink)' : 'var(--color-border-light)' }}
            >
              {address.is_default && (
                <span className="absolute top-6 right-6 text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--color-ink)' }}>
                  Default
                </span>
              )}
              
              <div className="mb-4">
                <p className="font-semibold" style={{ color: 'var(--color-ink)' }}>
                  {address.label ? `${address.label} (${address.recipient_name})` : address.recipient_name}
                </p>
                <div className="text-sm mt-2 space-y-1" style={{ color: 'var(--color-ink-muted)' }}>
                  <p>{address.phone}</p>
                  <p>{address.street_address}</p>
                  <p>{address.town}, {address.county}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t" style={{ borderColor: 'var(--color-border-light)' }}>
                <button className="flex items-center gap-1 text-sm font-medium hover:underline" style={{ color: 'var(--color-ink-muted)' }}>
                  <Edit2 size={14} /> Edit
                </button>
                <button className="flex items-center gap-1 text-sm font-medium hover:underline" style={{ color: 'var(--color-sale)' }}>
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
