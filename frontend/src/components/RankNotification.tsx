import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy } from 'lucide-react';

interface RankNotificationProps {
  topPlayer: { userId: string } | null;
}

const RankNotification: React.FC<RankNotificationProps> = ({ topPlayer }) => {
  const [lastLeader, setLastLeader] = useState<string | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (topPlayer && lastLeader && topPlayer.userId !== lastLeader) {
      // New leader detected!
      setShow(true);
      const timer = setTimeout(() => setShow(false), 4000);
      return () => clearTimeout(timer);
    }
    if (topPlayer) setLastLeader(topPlayer.userId);
  }, [topPlayer]);

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm px-4">
      <AnimatePresence>
        {show && topPlayer && (
          <motion.div
            initial={{ y: -100, opacity: 0, scale: 0.8 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -20, opacity: 0, scale: 0.9 }}
            className="bg-gradient-to-r from-yellow-500 to-amber-600 p-[1px] rounded-full shadow-[0_0_30px_rgba(245,158,11,0.4)]"
          >
            <div className="bg-slate-900 rounded-full px-6 py-3 flex items-center gap-3">
              <div className="bg-yellow-500/20 p-2 rounded-full">
                <Trophy className="w-5 h-5 text-yellow-500" />
              </div>
              <p className="text-white font-bold whitespace-nowrap">
                <span className="text-yellow-400 uppercase">{topPlayer.userId}</span> is now #1!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RankNotification;