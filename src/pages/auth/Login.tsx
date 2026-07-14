import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginInput } from '../../lib/validators';
import { useAuth } from '../../contexts/AuthContext';

export default function Login() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    try {
      setError('');
      await signIn(data.email, data.password);
      navigate('/account');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Sign in failed. Please try again.');
    }
  };

  return (
    <div className="container-page py-12">
      <div className="max-w-md mx-auto">
        <h1 className="mb-2">Sign In</h1>
        <p className="mb-8 text-sm" style={{ color: 'var(--color-ink-muted)' }}>
          Welcome back. Sign in to your account.
        </p>

        {error && (
          <div className="mb-6 p-3 rounded-lg text-sm" style={{ backgroundColor: 'var(--color-sale-bg)', color: 'var(--color-sale)' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-ink)' }}>Email</label>
            <input
              {...register('email')}
              type="email"
              className="w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors focus:border-[var(--color-accent)]"
              style={{ backgroundColor: 'var(--color-surface)', borderColor: errors.email ? 'var(--color-sale)' : 'var(--color-border)', color: 'var(--color-ink)' }}
              placeholder="you@example.com"
            />
            {errors.email && <p className="mt-1 text-xs" style={{ color: 'var(--color-sale)' }}>{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--color-ink)' }}>Password</label>
            <input
              {...register('password')}
              type="password"
              className="w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors focus:border-[var(--color-accent)]"
              style={{ backgroundColor: 'var(--color-surface)', borderColor: errors.password ? 'var(--color-sale)' : 'var(--color-border)', color: 'var(--color-ink)' }}
              placeholder="••••••••"
            />
            {errors.password && <p className="mt-1 text-xs" style={{ color: 'var(--color-sale)' }}>{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 rounded-lg text-sm font-medium transition-all disabled:opacity-50"
            style={{ backgroundColor: 'var(--color-accent)', color: 'white' }}
          >
            {isSubmitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm" style={{ color: 'var(--color-ink-muted)' }}>
          Don't have an account?{' '}
          <Link to="/signup" style={{ color: 'var(--color-accent)' }}>Create one</Link>
        </p>
      </div>
    </div>
  );
}
