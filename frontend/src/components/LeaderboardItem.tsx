import React from 'react';
import { motion } from 'framer-motion';

interface PlayerProps {
  player: {
    userId: string;
    score: number;
  };
  index: number;
}

const LeaderboardItem: React.FC<PlayerProps> = ({ player, index }) => {
  // Determine rank color
  const rankColor = 
    index === 0 ? 'text-yellow-400' : 
    index === 1 ? 'text-slate-300' : 
    index === 2 ? 'text-orange-400' : 'text-slate-500';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 35,
        layout: { duration: 0.4 }
      }}
      className="flex items-center justify-between p-4 bg-slate-700/40 rounded-lg border border-slate-600/50 backdrop-blur-sm hover:bg-slate-700/60 transition-colors"
    >
      <div className="flex items-center gap-4">
        <span className={`text-xl font-bold w-10 ${rankColor}`}>
          #{index + 1}
        </span>
        <span className="font-semibold text-slate-100 uppercase tracking-tight">
          {player.userId}
        </span>
      </div>

      <div className="text-right">
        {/* The key={player.score} makes the number "pop" when it updates */}
        <motion.span
          key={player.score}
          initial={{ scale: 1.1, color: '#10b981' }}
          animate={{ scale: 1, color: '#34d399' }}
          className="text-2xl font-mono font-bold block"
        >
          {player.score.toLocaleString()}
        </motion.span>
        <p className="text-[9px] text-slate-500 uppercase font-bold tracking-tighter">
          Points
        </p>
      </div>
    </motion.div>
  );
};

export default LeaderboardItem;