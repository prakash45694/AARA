import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AaraLogo from '../components/common/AaraLogo';
import { useStore } from '../context/StoreContext';

export default function LoginPage() {
  const { user, loginDemoUser, logoutUser } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    loginDemoUser(email, email.split('@')[0]);
    navigate('/');
  };

  return (
    <section className="min-h-[80vh] bg-obsidian text-alabaster flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md bg-onyx border border-champagne/25 rounded-3xl p-8 sm:p-10 space-y-6">
        <div className="text-center space-y-3">
          <AaraLogo className="h-14 mx-auto" />
          <h1 className="font-serif text-3xl text-alabaster">Member Sign In</h1>
          <p className="text-xs text-ash">JWT authentication connects to Spring Boot in Phase 2.</p>
        </div>

        {user ? (
          <div className="text-center space-y-4 py-4">
            <p className="text-sm text-champagne">Signed in as <strong>{user.email}</strong></p>
            <button
              onClick={logoutUser}
              className="w-full py-3.5 rounded-full border border-champagne text-champagne hover:bg-champagne hover:text-obsidian text-xs uppercase tracking-[0.18em] font-bold transition cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-ash mb-1.5">Email</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-obsidian border border-white/15 rounded-xl px-4 py-3 text-sm text-alabaster focus:outline-none focus:border-champagne"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-ash mb-1.5">Password</label>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-obsidian border border-white/15 rounded-xl px-4 py-3 text-sm text-alabaster focus:outline-none focus:border-champagne"
              />
            </div>

            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-xs text-champagne hover:underline">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-champagne hover:bg-alabaster text-obsidian text-xs uppercase tracking-[0.2em] font-bold transition cursor-pointer"
            >
              Sign In
            </button>

            <p className="text-center text-xs text-ash pt-2">
              New to AARA CLOTHINGS?{' '}
              <Link to="/register" className="text-champagne font-semibold hover:underline">
                Create Account
              </Link>
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
