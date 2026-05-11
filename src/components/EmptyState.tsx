import React from 'react';
import { SearchX, LayoutGrid } from 'lucide-react';
import { Link } from 'react-router-dom';

interface EmptyStateProps {
  title: string;
  description: string;
  actionText?: string;
  actionPath?: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ title, description, actionText, actionPath }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-zinc-50 dark:bg-zinc-900/30 rounded-[3rem] border-2 border-dashed border-zinc-200 dark:border-zinc-800 transition-colors">
      <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-800 rounded-3xl flex items-center justify-center text-zinc-400 dark:text-zinc-600 mb-6 shadow-sm">
        <SearchX size={40} />
      </div>
      <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">{title}</h3>
      <p className="text-zinc-500 dark:text-zinc-400 max-w-md mx-auto mb-8 leading-relaxed italic">
        "{description}"
      </p>
      {actionText && actionPath && (
        <Link
          to={actionPath}
          className="flex items-center space-x-2 px-10 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/25 active:scale-95"
        >
          <LayoutGrid size={20} />
          <span>{actionText}</span>
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
