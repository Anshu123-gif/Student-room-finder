import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, ArrowRight, ShieldCheck, GraduationCap } from 'lucide-react';
import { useAuth, UserRole } from '../context/AuthContext';
import { motion } from 'motion/react';
import { useLayout } from '../hooks/useLayout';
import { cn } from '../utils/cn';

const Signup: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { showToast } = useLayout();

  const [role, setRole] = useState<UserRole>((searchParams.get('role') as UserRole) || 'student');

  useEffect(() => {
    const roleParam = searchParams.get('role');
    if (roleParam === 'owner' || roleParam === 'student') {
      setRole(roleParam as UserRole);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await signup({ id: '', name, email, password, role });
      showToast(`Welcome aboard, ${name.split(' ')[0]}!`, 'success');
      const redirectTo = searchParams.get('redirect') || '/';
      navigate(redirectTo);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Signup failed', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-sm w-full bg-white dark:bg-zinc-900 p-6 rounded-[1.5rem] shadow-xl border border-zinc-100 dark:border-zinc-800 transition-all"
      >
        <div className="text-center mb-6">
          <div className="inline-flex w-12 h-12 bg-blue-600 rounded-xl items-center justify-center text-white font-bold text-xl mb-3 shadow-lg shadow-blue-500/30">
            S
          </div>
          <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-white tracking-tighter">Create Account</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 font-medium italic">Join thousands of students finding homes.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Role Selection */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole('student')}
              className={cn(
                "p-3 rounded-2xl border transition-all flex flex-col items-center space-y-1 group shadow-sm",
                role === 'student' 
                  ? "bg-blue-50 border-blue-600 text-blue-600 dark:bg-blue-500/10" 
                  : "bg-white dark:bg-zinc-800 border-zinc-100 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 opacity-60"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                role === 'student' ? "bg-blue-600 text-white" : "bg-zinc-100 dark:bg-zinc-700"
              )}>
                <GraduationCap size={20} />
              </div>
              <span className="text-[10px] font-bold tracking-tight">Student</span>
            </button>
            <button
              type="button"
              onClick={() => setRole('owner')}
              className={cn(
                "p-3 rounded-2xl border transition-all flex flex-col items-center space-y-1 group shadow-sm",
                role === 'owner' 
                  ? "bg-indigo-50 border-indigo-600 text-indigo-600 dark:bg-indigo-500/10" 
                  : "bg-white dark:bg-zinc-800 border-zinc-100 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 opacity-60"
              )}
            >
               <div className={cn(
                 "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                 role === 'owner' ? "bg-indigo-600 text-white" : "bg-zinc-100 dark:bg-zinc-700"
               )}>
                 <ShieldCheck size={20} />
               </div>
              <span className="text-[10px] font-bold tracking-tight">Owner</span>
            </button>
          </div>

          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-700 dark:text-zinc-300 ml-1 uppercase tracking-wider">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 transition-all dark:text-white text-sm"
                  placeholder="John Doe"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-700 dark:text-zinc-300 ml-1 uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 transition-all dark:text-white text-sm"
                  placeholder="john@example.edu"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-700 dark:text-zinc-300 ml-1 uppercase tracking-wider">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-600 transition-all dark:text-white text-sm"
                  placeholder="At least 8 characters"
                />
              </div>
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
                <span>Create Account</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-zinc-500 dark:text-zinc-500 font-medium">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 font-black hover:underline transition-all">
            Sign In
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;
