import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signUpSchema, type SignUpInput } from '../../lib/validators';
import { useAuth } from '../../contexts/AuthContext';

export default function SignUp() {
  const { signUp } = useAuth();

  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema) as any,
    defaultValues: {
      marketing_opt_in: false,
    },
  });

  const onSubmit = async (data: SignUpInput) => {
    try {
      setError('');
      await signUp(data.email, data.password, data.full_name, data.phone || undefined, data.marketing_opt_in);
      setSuccess(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Sign up failed. Please try again.');
    }
  };

  if (success) {
    return (
      <div className="container-page py-12">
        <div className="max-w-md mx-auto text-center space-y-4">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto" style={{ backgroundColor: 'rgba(71, 86, 63, 0.1)' }}>
            <span className="text-2xl">✉️</span>
          </div>
          <h1>Check your email</h1>
          <p style={{ color: 'var(--color-ink-muted)' }}>
            We've sent you a confirmation link. Please check your inbox to verify your account.
          </p>
          <Link to="/login" className="inline-block mt-4 px-6 py-2 rounded-lg text-sm font-medium" style={{ backgroundColor: 'var(--color-accent)', color: 'white' }}>
            Go to Sign In
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-12">
      <div className="max-w-md mx-auto">
        <h1 className="mb-2">Create Account</h1>
        <p className="mb-8 text-sm" style={{ color: 'var(--color-ink-muted)' }}>
          Join LQD to save your favourites, track orders, and checkout faster.
        </p>

        {error && (
          <div className="mb-6 p-3 rounded-lg text-sm" style={{ backgroundColor: 'var(--color-sale-bg)', color: 'var(--color-sale)' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-1.5">Full Name</label>
            <input {...register('full_name')} type="text" className="w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors focus:border-[var(--color-accent)]" style={{ backgroundColor: 'var(--color-surface)', borderColor: errors.full_name ? 'var(--color-sale)' : 'var(--color-border)' }} placeholder="Jane Wanjiku" />
            {errors.full_name && <p className="mt-1 text-xs" style={{ color: 'var(--color-sale)' }}>{errors.full_name.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Email</label>
            <input {...register('email')} type="email" className="w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors focus:border-[var(--color-accent)]" style={{ backgroundColor: 'var(--color-surface)', borderColor: errors.email ? 'var(--color-sale)' : 'var(--color-border)' }} placeholder="you@example.com" />
            {errors.email && <p className="mt-1 text-xs" style={{ color: 'var(--color-sale)' }}>{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Phone <span className="text-xs font-normal" style={{ color: 'var(--color-ink-faint)' }}>(optional)</span></label>
            <input {...register('phone')} type="tel" className="w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors focus:border-[var(--color-accent)]" style={{ backgroundColor: 'var(--color-surface)', borderColor: errors.phone ? 'var(--color-sale)' : 'var(--color-border)' }} placeholder="0712345678" />
            {errors.phone && <p className="mt-1 text-xs" style={{ color: 'var(--color-sale)' }}>{errors.phone.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">Password</label>
            <input {...register('password')} type="password" className="w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors focus:border-[var(--color-accent)]" style={{ backgroundColor: 'var(--color-surface)', borderColor: errors.password ? 'var(--color-sale)' : 'var(--color-border)' }} placeholder="Min 8 chars, 1 uppercase, 1 number" />
            {errors.password && <p className="mt-1 text-xs" style={{ color: 'var(--color-sale)' }}>{errors.password.message}</p>}
          </div>

          <div className="space-y-3 pt-2">
            <label className="flex items-start gap-3 cursor-pointer">
              <input {...register('marketing_opt_in')} type="checkbox" className="mt-0.5 w-4 h-4 rounded" />
              <span className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
                I'd like to receive updates about new products and offers.
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer">
              <input {...register('privacy_consent')} type="checkbox" className="mt-0.5 w-4 h-4 rounded" />
              <span className="text-sm" style={{ color: 'var(--color-ink-muted)' }}>
                I agree to the <Link to="/privacy-policy" className="underline" style={{ color: 'var(--color-accent)' }}>Privacy Policy</Link> and <Link to="/terms" className="underline" style={{ color: 'var(--color-accent)' }}>Terms & Conditions</Link>. *
              </span>
            </label>
            {errors.privacy_consent && <p className="text-xs" style={{ color: 'var(--color-sale)' }}>{errors.privacy_consent.message}</p>}
          </div>

          <button type="submit" disabled={isSubmitting} className="w-full py-3 rounded-lg text-sm font-medium transition-all disabled:opacity-50" style={{ backgroundColor: 'var(--color-accent)', color: 'white' }}>
            {isSubmitting ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm" style={{ color: 'var(--color-ink-muted)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--color-accent)' }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
