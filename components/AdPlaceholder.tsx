
import React from 'react';

interface AdProps {
  type: 'leaderboard' | 'sidebar' | 'content';
  className?: string;
}

export const AdPlaceholder: React.FC<AdProps> = ({ type, className = "" }) => {
  const styles = {
    leaderboard: "h-24 md:h-32 w-full",
    sidebar: "h-96 w-full",
    content: "h-64 w-full"
  };

  return (
    <div className={`bg-slate-100 border-2 border-dashed border-slate-200 rounded-lg flex items-center justify-center text-slate-400 text-xs font-medium uppercase tracking-widest ${styles[type]} ${className}`}>
      <div className="text-center">
        <p>Sponsored Space</p>
        <p className="mt-1 text-[10px] opacity-60">Programmatic / Affiliate Ad</p>
      </div>
    </div>
  );
};
