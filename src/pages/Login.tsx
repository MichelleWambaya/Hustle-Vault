import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Smartphone, Lock } from 'lucide-react';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate auth - in real app, call your auth API
    setTimeout(() => {
      localStorage.setItem('hustle-vault-auth', 'true');
      setLoading(false);
      navigate('/');
    }, 800);
  };

  return (
    <div className="w-full min-h-screen flex justify-center bg-slate-950/90 text-slate-50">
      <div className="w-full max-w-phone md:max-w-md lg:max-w-lg min-h-screen bg-slate-950/80 backdrop-blur-md flex flex-col border-x border-slate-800 px-6 py-12">
        <div className="flex-1 flex flex-col justify-center">
          <div className="mb-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigoDeep/20 mb-4">
              <Lock className="w-8 h-8 text-indigoDeep" />
            </div>
            <h1 className="text-2xl font-bold text-slate-50 mb-2">Welcome Back</h1>
            <p className="text-sm text-slate-400">Sign in to manage your tax compliance</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="phone" className="block text-xs font-medium text-slate-300 mb-1.5">
                M-Pesa Phone Number
              </label>
              <div className="relative">
                <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="254712345678"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-slate-800 rounded-lg text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigoDeep focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label htmlFor="pin" className="block text-xs font-medium text-slate-300 mb-1.5">
                PIN
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  id="pin"
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="••••"
                  required
                  minLength={4}
                  maxLength={6}
                  className="w-full pl-10 pr-4 py-3 bg-slate-900/50 border border-slate-800 rounded-lg text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigoDeep focus:border-transparent"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 rounded-lg bg-indigoDeep text-white py-3 text-sm font-semibold shadow-lg shadow-indigoDeep/25 hover:bg-indigoDeep/90 active:scale-[0.99] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-xs text-slate-400">
              Don&apos;t have an account?{' '}
              <Link to="/signup" className="text-indigoDeep font-semibold hover:underline">
                Sign up
              </Link>
            </p>
          </div>

          {/* Demo mode toggle for Vercel testing */}
          {import.meta.env.DEV && (
            <div className="mt-8 pt-6 border-t border-slate-800">
              <button
                onClick={() => {
                  localStorage.setItem('hustle-vault-auth', 'true');
                  navigate('/');
                }}
                className="w-full text-xs text-slate-400 hover:text-slate-300 underline"
              >
                Skip to Dashboard (Demo Mode)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

