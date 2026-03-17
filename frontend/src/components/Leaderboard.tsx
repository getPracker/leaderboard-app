import { AnimatePresence } from 'framer-motion';
import { useLeaderboard } from '../hooks/useLeaderboard';
import LeaderboardItem from './LeaderboardItem';
import RankNotification from './RankNotification';

const Leaderboard = () => {
  const players = useLeaderboard();

  return (
    <>
    <RankNotification topPlayer={players[0] || null} />
    <div className="max-w-2xl mx-auto mt-10 p-8 bg-slate-800/80 rounded-2xl shadow-2xl border border-slate-700/50 backdrop-blur-md">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-black bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent italic">
          LEADERBOARD
        </h2>
        <div className="h-1 w-20 bg-emerald-500 mx-auto mt-2 rounded-full shadow-[0_0_10px_#10b981]" />
      </div>
      
      <div className="flex flex-col gap-3">
        <AnimatePresence mode="popLayout">
          {players.map((player: any, index: number) => (
            <LeaderboardItem 
              key={player.userId} 
              player={player} 
              index={index} 
            />
          ))}
        </AnimatePresence>

        {players.length === 0 && (
          <div className="flex flex-col items-center py-20 animate-pulse">
            <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-slate-500 font-medium italic">Syncing with Game Engine...</p>
          </div>
        )}
      </div>
    </div>
    </>
  );
};

export default Leaderboard;