import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Github } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import { useLayout } from '../hooks/useLayout';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useLayout();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await login(email, password);
      showToast('Welcome back to Studestay!', 'success');
      navigate('/');
    } catch (err) {
      showToast('Invalid email or password', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-4">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-sm w-full bg-white dark:bg-zinc-900 p-6 rounded-[1.5rem] shadow-xl border border-zinc-100 dark:border-zinc-800 transition-all"
      >
        <div className="text-center mb-6">
          <div className="inline-flex w-12 h-12 bg-blue-600 rounded-xl items-center justify-center text-white font-bold text-xl mb-3 shadow-lg shadow-blue-500/30">
            S
          </div>
          <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-white tracking-tighter">Welcome back</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 font-medium italic">Finding your home shouldn't be hard.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-zinc-700 dark:text-zinc-300 ml-1 uppercase tracking-wider">Email Address</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-blue-600 transition-colors" size={16} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 transition-all dark:text-white text-sm"
                placeholder="you@university.com"
              />
            </div>
          </div>

          <div className="space-y-1.5">
             <div className="flex justify-between items-center px-1">
                <label className="text-[10px] font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Password</label>
                <a href="#" className="text-[10px] font-bold text-blue-600 hover:underline">Forgot?</a>
             </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-blue-600 transition-colors" size={16} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 transition-all dark:text-white text-sm"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black text-base transition-all shadow-lg shadow-blue-500/25 active:scale-[0.98] disabled:opacity-70 flex items-center justify-center space-x-2"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div className="my-5 flex items-center space-x-3">
           <div className="flex-grow h-px bg-zinc-100 dark:bg-zinc-800" />
           <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">or</span>
           <div className="flex-grow h-px bg-zinc-100 dark:bg-zinc-800" />
        </div>

        <button className="w-full py-2.5 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700 rounded-xl font-bold text-xs transition-all hover:bg-zinc-100 dark:hover:bg-zinc-700 flex items-center justify-center space-x-2">
          <Github size={16} />
          <span>Continue with University ID</span>
        </button>

        <p className="mt-5 text-center text-xs text-zinc-500 dark:text-zinc-500 font-medium">
          Don't have an account?{' '}
          <Link to="/signup" className="text-blue-600 font-bold hover:underline">
            Join Studestay
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
