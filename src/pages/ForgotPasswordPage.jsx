import { useState } from 'react';
import { Link } from 'react-router-dom';
import AaraLogo from '../components/common/AaraLogo';
import { useStore } from '../context/StoreContext';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const { showToast } = useStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    showToast('Reset Request Simulated', `Link prepared for ${email}`);
  };

  return (
    <section className="min-h-[80vh] bg-obsidian text-alabaster flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md bg-onyx border border-champagne/25 rounded-3xl p-8 sm:p-10 space-y-6">
        <div className="text-center space-y-3">
          <AaraLogo className="h-14 mx-auto" />
          <h1 className="font-serif text-3xl text-alabaster">Reset Password</h1>
          <p className="text-xs text-ash">Enter your registered email to receive recovery instructions.</p>
        </div>

        {sent ? (
          <div className="text-center space-y-4">
            <p className="text-sm text-champagne">
              Recovery instructions have been simulated for <strong>{email}</strong>.
            </p>
            <Link to="/login" className="inline-block text-xs uppercase tracking-widest text-alabaster underline">
              Return to Sign In
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full bg-obsidian border border-white/15 rounded-xl px-4 py-3 text-sm text-alabaster focus:outline-none focus:border-champagne"
            />
            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-champagne hover:bg-alabaster text-obsidian text-xs uppercase tracking-[0.2em] font-bold transition cursor-pointer"
            >
              Send Reset Link
            </button>
            <p className="text-center text-xs text-ash">
              <Link to="/login" className="text-champagne hover:underline">Back to Login</Link>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
