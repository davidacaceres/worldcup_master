
import React from 'react';
import { Team, TeamStats } from '../types';
import { getTeamStats } from '../constants';

export const TeamStatsModal: React.FC<{ isOpen: boolean; onClose: () => void; team: Team | null }> = ({ isOpen, onClose, team }) => {
    if (!isOpen || !team) return null;

    const stats: TeamStats = getTeamStats(team.id);

    return (
        <div className="fixed inset-0 z-[210] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={onClose}></div>
            <div className="relative w-full max-w-2xl bg-[#141418] border border-white/10 rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 flex flex-col max-h-[90vh]">
                
                {/* Header */}
                <div className="bg-gradient-to-r from-[#1a1a20] to-black p-8 relative border-b border-white/5">
                    <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors">✕</button>
                    <div className="flex items-center gap-6">
                        <span className="text-7xl drop-shadow-2xl">{team.flag}</span>
                        <div>
                            <h2 className="text-4xl font-black uppercase italic text-white mb-2">{team.name}</h2>
                            <div className="flex items-center gap-4">
                                <div className="flex gap-1 text-[#d4af37]">
                                    {[...Array(stats.titles)].map((_, i) => <span key={i} className="text-xl">★</span>)}
                                </div>
                                {stats.titles > 0 && <span className="text-[#d4af37] font-bold text-sm uppercase">{stats.titles} Campeonatos</span>}
                                {stats.titles === 0 && <span className="text-gray-500 font-bold text-sm uppercase">Sin Títulos Mundiales</span>}
                            </div>
                            <div className="text-gray-400 text-xs mt-1 font-bold uppercase">{stats.participations} Participaciones en Mundiales</div>
                        </div>
                    </div>
                </div>

                {/* Content - Scrollable */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
                    <h3 className="text-[#d4af37] font-black uppercase tracking-widest text-sm border-b border-white/10 pb-2 mb-4">Historial en Mundiales</h3>
                    
                    {stats.history.length === 0 ? (
                        <p className="text-gray-500 text-center py-4">No hay datos históricos disponibles.</p>
                    ) : (
                        stats.history.map((wc, idx) => (
                            <div key={idx} className="bg-white/5 rounded-2xl p-6 border border-white/5">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <div className="text-2xl font-black text-white">{wc.year} <span className="text-gray-500 font-normal text-lg ml-1">{wc.host}</span></div>
                                        <div className="text-[#d4af37] font-bold text-sm uppercase mt-1">{wc.finishPosition}</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-[10px] text-gray-400 uppercase font-bold">Clasificación</div>
                                        <div className="text-white font-bold text-sm">{wc.qualificationPosition}</div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    {wc.matches.map((match, mIdx) => (
                                        <div key={mIdx} className="flex items-center justify-between bg-black/40 p-3 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black border ${match.result === 'W' ? 'bg-green-500/20 text-green-400 border-green-500/30' : match.result === 'L' ? 'bg-red-500/20 text-red-400 border-red-500/30' : 'bg-gray-500/20 text-gray-400 border-gray-500/30'}`}>
                                                    {match.result}
                                                </div>
                                                <span className="text-gray-300 font-bold text-sm">{match.opponent}</span>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <span className="text-[10px] text-gray-500 uppercase font-bold">{match.stage}</span>
                                                <span className="text-white font-black text-lg font-mono">{match.score}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};
