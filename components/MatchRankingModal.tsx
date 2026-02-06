
import React, { useEffect } from 'react';
import { Match } from '../types';
import { useUsers } from '../hooks/useUsers';
import { usePredictions } from '../hooks/usePredictions';

export const MatchRankingModal: React.FC<{ isOpen: boolean; onClose: () => void; match: Match | null; lastUpdate?: number }> = ({ isOpen, onClose, match, lastUpdate }) => {
    const { users, refreshUsers } = useUsers();
    const { allPredictions, refreshPredictions } = usePredictions(undefined);
    
    // Lock body scroll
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

    if (!isOpen || !match) return null;

    // Filter predictions for this specific match
    const matchPredictions = allPredictions
        .filter(p => p.matchId === match.id)
        .map(p => {
            const user = users.find(u => u.id === p.userId);
            return { ...p, user };
        })
        .filter(item => item.user !== undefined) // remove if user deleted
        .sort((a, b) => (b.points || 0) - (a.points || 0));

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={onClose}></div>
            <div className="relative w-full max-w-2xl bg-[#141418] border border-white/10 rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 flex flex-col max-h-[90vh]">
                
                {/* Header */}
                <div className="bg-gradient-to-b from-[#1a1a20] to-[#141418] p-6 relative border-b border-white/5 shrink-0 text-center">
                    <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors">✕</button>
                    <h3 className="text-[#d4af37] font-black uppercase tracking-widest text-xs mb-4">Resultados del Partido</h3>
                    
                    <div className="flex items-center justify-center gap-8">
                         <div className="flex flex-col items-center gap-2">
                             <span className="text-4xl drop-shadow-xl">{match.homeTeam?.flag || '🏴'}</span>
                             <span className="text-xl font-black text-white uppercase">{match.homeTeam?.name || match.homePlaceholder}</span>
                         </div>
                         <div className="flex flex-col items-center">
                             <div className="text-5xl font-black text-white tracking-widest bg-white/5 px-6 py-2 rounded-xl border border-white/10">
                                 {match.actualHomeScore ?? 0} - {match.actualAwayScore ?? 0}
                             </div>
                         </div>
                         <div className="flex flex-col items-center gap-2">
                             <span className="text-4xl drop-shadow-xl">{match.awayTeam?.flag || '🏴'}</span>
                             <span className="text-xl font-black text-white uppercase">{match.awayTeam?.name || match.awayPlaceholder}</span>
                         </div>
                    </div>
                </div>

                {/* Table Header */}
                <div className="grid grid-cols-12 gap-2 bg-[#141418] px-6 py-3 text-[10px] font-black uppercase tracking-widest text-gray-400 border-b border-white/5 shrink-0 z-10">
                    <div className="col-span-1 text-center">#</div>
                    <div className="col-span-6">Jugador</div>
                    <div className="col-span-3 text-center">Pronóstico</div>
                    <div className="col-span-2 text-right">Puntos</div>
                </div>

                {/* Scrollable List */}
                <div className="flex-1 overflow-y-auto custom-scrollbar overscroll-contain">
                    {matchPredictions.length === 0 ? (
                        <div className="text-center py-12 text-gray-500">
                            No hubo predicciones para este partido.
                        </div>
                    ) : (
                        matchPredictions.map((item, idx) => (
                            <div key={item.id} className="grid grid-cols-12 gap-2 px-6 py-4 items-center border-b border-white/5 hover:bg-white/5 transition-colors">
                                <div className="col-span-1 text-center font-bold text-gray-500 text-sm">{idx + 1}</div>
                                <div className="col-span-6 flex items-center gap-3">
                                    <img src={item.user?.avatar} className="w-8 h-8 rounded-full border border-white/10" />
                                    <span className="font-bold text-sm text-white truncate">{item.user?.name}</span>
                                </div>
                                <div className="col-span-3 text-center">
                                    <span className="font-mono font-bold text-gray-300 text-lg bg-black/40 px-2 py-1 rounded-lg border border-white/5">
                                        {item.homeScore} - {item.awayScore}
                                    </span>
                                </div>
                                <div className="col-span-2 text-right">
                                    <span className={`text-lg font-black ${item.points === 5 ? 'text-[#d4af37]' : item.points === 3 ? 'text-blue-400' : item.points === 1 ? 'text-gray-400' : 'text-gray-600'}`}>
                                        +{item.points || 0}
                                    </span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};
