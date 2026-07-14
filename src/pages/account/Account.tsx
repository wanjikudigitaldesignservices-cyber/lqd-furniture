import { useAuth } from '../../contexts/AuthContext';
import { useState } from 'react';
import { supabase } from '../../lib/supabase';
import { User, Phone, Mail } from 'lucide-react';

export default function Account() {
  const { user, profile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState(profile?.full_name || '');
  const [phone, setPhone] = useState(profile?.phone || '');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    setIsSaving(true);
    
    const { error } = await (supabase as any)
      .from('profiles')
      .update({
        full_name: fullName,
        phone: phone,
        updated_at: new Date().toISOString(),
      } as any)
      .eq('id', user.id);

    if (!error) {
      setIsEditing(false);
      // ideally we'd trigger a context refresh here, but reloading for now or just letting state stay updated locally
    } else {
      console.error(error);
    }
    
    setIsSaving(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-xl font-semibold mb-2">Profile Details</h2>
        <p className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
          Manage your personal information and contact details.
        </p>
      </div>

      <div className="p-6 rounded-lg border" style={{ borderColor: 'var(--color-border-light)', backgroundColor: 'var(--color-bg)' }}>
        {!isEditing ? (
          <div className="space-y-6 text-sm">
            <div className="flex justify-between items-start border-b pb-6" style={{ borderColor: 'var(--color-border-light)' }}>
              <div className="space-y-1">
                <p className="font-semibold uppercase tracking-wider text-xs" style={{ color: 'var(--color-ink-faint)' }}>Full Name</p>
                <div className="flex items-center gap-2">
                  <User size={16} style={{ color: 'var(--color-ink-muted)' }} />
                  <span>{profile?.full_name || 'Not set'}</span>
                </div>
              </div>
              <button onClick={() => setIsEditing(true)} className="text-sm font-medium hover:underline" style={{ color: 'var(--color-accent)' }}>Edit</button>
            </div>
            
            <div className="flex justify-between items-start border-b pb-6" style={{ borderColor: 'var(--color-border-light)' }}>
              <div className="space-y-1">
                <p className="font-semibold uppercase tracking-wider text-xs" style={{ color: 'var(--color-ink-faint)' }}>Email Address</p>
                <div className="flex items-center gap-2">
                  <Mail size={16} style={{ color: 'var(--color-ink-muted)' }} />
                  <span>{user?.email}</span>
                </div>
                <p className="text-xs mt-1" style={{ color: 'var(--color-ink-faint)' }}>Email cannot be changed.</p>
              </div>
            </div>

            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="font-semibold uppercase tracking-wider text-xs" style={{ color: 'var(--color-ink-faint)' }}>Phone Number</p>
                <div className="flex items-center gap-2">
                  <Phone size={16} style={{ color: 'var(--color-ink-muted)' }} />
                  <span>{profile?.phone || 'Not set'}</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                className="w-full p-2.5 rounded-lg border text-sm outline-none"
                style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email Address</label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="w-full p-2.5 rounded-lg border text-sm outline-none opacity-50 cursor-not-allowed"
                style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full p-2.5 rounded-lg border text-sm outline-none"
                style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
              />
            </div>
            <div className="pt-4 flex gap-3">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 rounded-lg text-sm font-medium border hover:bg-[var(--color-bg)] transition-colors"
                style={{ borderColor: 'var(--color-border)' }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-50"
                style={{ backgroundColor: 'var(--color-ink)', color: 'var(--color-surface)' }}
              >
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
