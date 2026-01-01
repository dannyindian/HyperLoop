
import React, { useState, useEffect } from 'react';
import { useApp } from '../store';
import { useNavigate } from 'react-router-dom';
import { Lock, User, ShieldCheck, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import { UTIILogo } from '../App';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const { login, isAuthenticated, connectionError } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setError('');
    try {
      await login(email, password);
      navigate('/');
    } catch (err: any) {
      console.error(err);
      setError('Access Denied. Check your admin email and password.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 p-6 relative">
      {/* Production Debug Indicator */}
      <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10 text-[9px] font-black uppercase tracking-widest text-slate-500">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
        App Status: Active
      </div>

      <div className="max-w-md w-full">
        <div className="text-center mb-12 animate-in fade-in zoom-in duration-700">
          <UTIILogo className="w-20 h-20 mx-auto mb-6" expanded={false} />
          <h1 className="text-4xl font-black text-white mb-2 tracking-tighter">HYPER Loop</h1>
          <p className="text-slate-400 font-medium tracking-widest uppercase text-[10px]">Enterprise Access Control</p>
        </div>

        <div className="bg-white p-8 rounded-[40px] shadow-2xl animate-in slide-in-from-bottom-8 duration-500">
          {connectionError && (
            <div className="mb-6 p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-center gap-3 text-rose-600">
              <AlertCircle size={20} className="shrink-0" />
              <p className="text-xs font-bold leading-tight">Firebase connection issue detected. Check your API configuration and hosting ports.</p>
            </div>
          )}

          <div className="flex items-center gap-2 text-indigo-600 font-bold mb-8 uppercase text-xs tracking-widest justify-center">
            <ShieldCheck size={16} /> Secure Firebase Auth Session
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700 ml-1">Admin Email</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="email" 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
                  placeholder="admin@utii.com"
                  value={email}
                  required
                  onChange={e => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="password" 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
                  placeholder="••••••••"
                  value={password}
                  required
                  onChange={e => setPassword(e.target.value)}
                />
              </div>
            </div>

            {error && <p className="text-red-500 text-sm font-bold text-center bg-red-50 py-2 rounded-lg border border-red-100">{error}</p>}

            <button 
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-lg hover:bg-indigo-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-xl shadow-indigo-200 disabled:opacity-50"
            >
              {isLoggingIn ? <Loader2 className="animate-spin" size={24} /> : <>Sign In <ArrowRight size={20} /></>}
            </button>
          </form>

          <div className="mt-8 text-center border-t border-slate-100 pt-8">
             <p className="text-slate-400 text-xs">Built for Enterprise Intelligence</p>
          </div>
        </div>
        
        {/* Help text for shared hosting */}
        <p className="mt-8 text-center text-slate-500 text-[10px] font-bold uppercase tracking-widest px-10 leading-relaxed opacity-50">
          Ensure your firewall allows outgoing traffic to 443 (SSL) for Firebase communication.
        </p>
      </div>
    </div>
  );
};

export default Login;
