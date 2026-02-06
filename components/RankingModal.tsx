
import React, { useEffect } from 'react';
import { ScoringRules } from '../types';
import { useUsers } from '../hooks/useUsers';
import { usePredictions } from '../hooks/usePredictions';

export const RankingModal: React.FC<{ isOpen: boolean; onClose: () => void; lastUpdate?: number }> = ({ isOpen, onClose, lastUpdate }) => {
    const { users, refreshUsers } = useUsers();
    const { allPredictions, refreshPredictions } = usePredictions(undefined);

    useEffect(() => {
        if (isOpen) {
            refreshUsers();
            refreshPredictions();
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen, lastUpdate, refreshUsers, refreshPredictions]);

    if (!isOpen) return null;

    // Filter approved users and sort
    const sortedUsers = users.filter(u => u.isApproved).sort((a, b) => b.totalPoints - a.totalPoints || a.tieBreaker - b.tieBreaker);

    const getUserStats = (userId: string) => {
        const userPreds = allPredictions.filter(p => p.userId === userId && p.points !== undefined && p.points > 0);
        const exact = userPreds.filter(p => p.points === ScoringRules.EXACT_SCORE).length;
        const winner = userPreds.filter(p => p.points === ScoringRules.CORRECT_OUTCOME).length;
        const partial = userPreds.filter(p => p.points === ScoringRules.PARTIAL_ACCURACY).length;
        return { exact, winner, partial };
    };

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={onClose}></div>
            <div className="relative w-full max-w-5xl bg-[#141418] border border-white/10 rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 flex flex-col max-h-[90vh]">
                 {/* Header - Fixed at top */}
                 <div className="bg-gradient-to-r from-[#1a1a20] to-black p-6 relative border-b border-white/5 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-3">
                         <span className="text-2xl">🏆</span>
                         <h2 className="text-2xl font-black uppercase italic text-white tracking-wider">Ranking Global</h2>
                    </div>
                    <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">✕</button>
                </div>

                {/* Table Header - Static (Outside Scroll) */}
                <div className="grid grid-cols-12 gap-2 bg-[#141418] px-6 py-3 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-white/5 shrink-0 z-10">
                    <div className="col-span-1 text-center">Pos</div>
                    <div className="col-span-3">Jugador</div>
                    <div className="col-span-2 text-center text-[#d4af37]">Marcador (5 pts)</div>
                    <div className="col-span-2 text-center text-blue-400">Ganador (3 pts)</div>
                    <div className="col-span-2 text-center text-gray-300">Goles (1 pt)</div>
                    <div className="col-span-2 text-right">Total</div>
                </div>

                {/* Scrollable Container for List Only */}
                <div className="flex-1 overflow-y-auto custom-scrollbar overscroll-contain">
                    <div>
                        {sortedUsers.map((u, i) => {
                            const stats = getUserStats(u.id);
                            return (
                                <div key={u.id} className={`grid grid-cols-12 gap-2 px-6 py-4 items-center border-b border-white/5 hover:bg-white/5 transition-colors ${i < 3 ? 'bg-gradient-to-r from-yellow-500/5 to-transparent' : ''}`}>
                                    <div className="col-span-1 flex justify-center">
                                        <span className={`w-8 h-8 flex items-center justify-center rounded-full font-black text-sm ${i === 0 ? 'bg-yellow-500 text-black' : i === 1 ? 'bg-gray-300 text-black' : i === 2 ? 'bg-orange-400 text-black' : 'text-gray-500'}`}>
                                            {i + 1}
                                        </span>
                                    </div>
                                    <div className="col-span-3 flex items-center gap-3 overflow-hidden">
                                        <img src={u.avatar} className="w-10 h-10 rounded-full border border-white/10" />
                                        <span className="font-bold text-sm text-white truncate">{u.name}</span>
                                    </div>
                                    
                                    {/* Marcador */}
                                    <div className="col-span-2 text-center flex flex-col items-center justify-center">
                                        <div className="font-mono text-xs text-[#d4af37] font-bold">
                                            {stats.exact} x 5 = <span className="text-white">{stats.exact * 5}</span>
                                        </div>
                                    </div>

                                    {/* Ganador */}
                                    <div className="col-span-2 text-center flex flex-col items-center justify-center">
                                        <div className="font-mono text-xs text-blue-400 font-bold">
                                            {stats.winner} x 3 = <span className="text-white">{stats.winner * 3}</span>
                                        </div>
                                    </div>

                                    {/* Goles */}
                                    <div className="col-span-2 text-center flex flex-col items-center justify-center">
                                        <div className="font-mono text-xs text-gray-400 font-bold">
                                            {stats.partial} x 1 = <span className="text-white">{stats.partial * 1}</span>
                                        </div>
                                    </div>

                                    <div className="col-span-2 text-right">
                                        <span className="text-xl font-black text-white">{u.totalPoints}</span>
                                        <span className="text-[10px] uppercase text-gray-500 block">Puntos</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
