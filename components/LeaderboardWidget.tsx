
import React, { useEffect, useState } from 'react';
import { useUsers } from '../hooks/useUsers';
import { RankingModal } from './RankingModal';

interface LeaderboardWidgetProps {
    lastUpdate?: number;
}

export const LeaderboardWidget: React.FC<LeaderboardWidgetProps> = ({ lastUpdate }) => {
    const { users, refreshUsers } = useUsers();
    const [showRanking, setShowRanking] = useState(false);

    useEffect(() => { refreshUsers(); }, [lastUpdate, refreshUsers]);

    return (
        <>
            <div className="bg-[#141418] border border-white/5 rounded-3xl p-6 sticky top-24">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="font-black uppercase italic text-[#d4af37] tracking-wider flex items-center gap-2">
                        <span>🏆</span> Top Jugadores
                    </h3>
                    <span className="text-[10px] uppercase font-bold text-gray-500 bg-white/5 px-2 py-1 rounded">Global</span>
                </div>
                
                <div className="space-y-4">
                    {/* Show Top 6 Players */}
                    {users.slice(0, 6).map((u, i) => (
                        <div key={u.id} className="flex items-center justify-between group">
                            <div className="flex items-center gap-3">
                                <div className={`w-6 text-center font-black italic text-lg ${i === 0 ? 'text-yellow-400' : i === 1 ? 'text-gray-300' : i === 2 ? 'text-orange-400' : 'text-gray-600'}`}>
                                    {i + 1}
                                </div>
                                <img src={u.avatar} className="w-10 h-10 rounded-full border-2 border-transparent group-hover:border-[#d4af37] transition-colors" alt={u.name} />
                                <div className="flex flex-col">
                                    <span className="font-bold text-sm text-gray-200 group-hover:text-white transition-colors">{u.name}</span>
                                    <span className="text-[10px] text-gray-500 uppercase font-bold">Nvl. {Math.floor(u.totalPoints / 50) + 1}</span>
                                </div>
                            </div>
                            <div className="bg-white/5 px-3 py-1 rounded-lg border border-white/5 group-hover:border-[#d4af37]/30 transition-colors">
                                <span className="font-black text-[#d4af37] text-sm">{u.totalPoints}</span>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-6 pt-6 border-t border-white/5 text-center">
                    <button onClick={() => setShowRanking(true)} className="text-xs font-bold text-gray-500 hover:text-white uppercase tracking-wider transition-colors">Ver Ranking Completo</button>
                </div>
            </div>

            {/* Internal Modal */}
            <RankingModal isOpen={showRanking} onClose={() => setShowRanking(false)} lastUpdate={lastUpdate} />
        </>
    );
};
