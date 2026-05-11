import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Ghost } from 'lucide-react';
import { motion } from 'motion/react';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          type: "spring",
          stiffness: 260,
          damping: 20 
        }}
        className="mb-12 relative"
      >
        <div className="text-[12rem] md:text-[18rem] font-black text-zinc-100 dark:text-zinc-900 leading-none select-none tracking-tighter">
          404
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
           <Ghost size={80} className="text-blue-600 animate-bounce" />
        </div>
      </motion.div>
      
      <h1 className="text-4xl font-black text-zinc-900 dark:text-white mb-6 tracking-tight">
        Whoops! You're <span className="text-red-500">lost.</span>
      </h1>
      <p className="text-zinc-500 dark:text-zinc-400 max-w-lg mb-12 text-lg italic italic leading-relaxed underline decoration-zinc-200 decoration-4 underline-offset-8">
        "The room you are looking for might have been occupied, removed, or never existed in the first place."
      </p>

      <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
        <Link
          to="/"
          className="flex items-center justify-center space-x-2 px-10 py-5 bg-blue-600 text-white rounded-2xl font-black transition-all shadow-xl shadow-blue-500/30 hover:-translate-y-1 active:scale-95"
        >
          <Home size={20} />
          <span>Go back Home</span>
        </Link>
        <button
          onClick={() => window.history.back()}
          className="flex items-center justify-center space-x-2 px-10 py-5 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700 rounded-2xl font-black hover:bg-zinc-100 transition-all"
        >
          <ArrowLeft size={20} />
          <span>Previous Page</span>
        </button>
      </div>
    </div>
  );
};

export default NotFound;
