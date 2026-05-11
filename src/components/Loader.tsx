import React from 'react';
import { motion } from 'motion/react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px]">
      <div className="relative">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full"
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-4 border-transparent border-t-blue-600 rounded-full"
        />
      </div>
      <p className="mt-4 text-zinc-500 dark:text-zinc-400 font-medium animate-pulse">
        Finding your perfect home...
      </p>
    </div>
  );
};

export default Loader;
