
import React, { useState } from 'react';
import { MatchResultEvent, Team } from '../types';
import { TeamDisplay } from './TeamDisplay';
import { TeamStatsModal } from './TeamStatsModal';

interface MatchResultOverlayProps { 
    data: MatchResultEvent; 
    onClose: () => void; 
    currentUserId?: string; 
}

export const MatchResultOverlay: React.FC<MatchResultOverlayProps> = ({ data, onClose, currentUserId }) => {
  const iWon = data.winners.some(w => w.userId === currentUserId);
  const myPoints = data.winners.find(w => w.userId === currentUserId)?.points;
  const [activeTeamStats, setActiveTeamStats] = useState<Team | null>(null);

  return (
    <>
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={onClose}></div>
        <div className="relative w-full max-w-lg bg-[#1a1a20] border border-[#d4af37]/30 rounded-3xl p-8 shadow-2xl animate-in zoom-in-95 text-center overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-48 bg-[#d4af37]/10 blur-[60px] rounded-full pointer-events-none"></div>
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white z-10">✕</button>
            
            <h2 className="text-3xl font-black uppercase text-white mb-8 relative z-10 italic">¡Partido Finalizado!</h2>
            
            <div className="flex items-center justify-center gap-8 mb-10 relative z-10">
            <TeamDisplay team={data.homeTeam} placeholder={data.homePlaceholder} onClick={setActiveTeamStats} />
            <div className="flex flex-col items-center">
                <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400">
                    {data.homeScore}-{data.awayScore}
                </div>
                <span className="text-xs uppercase text-[#d4af37] tracking-widest font-bold mt-2">Marcador Final</span>
            </div>
            <TeamDisplay team={data.awayTeam} placeholder={data.awayPlaceholder} onClick={setActiveTeamStats} />
            </div>

            {iWon ? (
            <div className="bg-gradient-to-r from-yellow-600/20 to-yellow-900/20 border border-yellow-500/50 p-6 rounded-2xl mb-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-yellow-500/5 animate-pulse"></div>
                <div className="relative z-10">
                    <div className="text-2xl mb-2 text-[#d4af37] font-black uppercase italic">¡Excelente Predicción!</div>
                    <p className="text-gray-300">Sumaste <span className="font-black text-white text-xl">+{myPoints}</span> puntos a tu ranking.</p>
                </div>
            </div>
            ) : (
            <div className="text-gray-500 text-sm mb-6 bg-white/5 p-4 rounded-xl">No hubo suerte esta vez. ¡Sigue participando!</div>
            )}
        </div>
        </div>

        {/* Local Modal */}
        <TeamStatsModal 
            isOpen={!!activeTeamStats} 
            onClose={() => setActiveTeamStats(null)} 
            team={activeTeamStats} 
        />
    </>
  );
};
