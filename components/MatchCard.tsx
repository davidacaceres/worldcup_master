
import React from 'react';
import { Match, Prediction, Team } from '../types';
import { Button } from './Button';
import { TeamDisplay } from './TeamDisplay';

interface MatchCardProps { 
    match: Match; 
    prediction?: Prediction; 
    onOpenPredict: (match: Match) => void; 
    onTeamClick: (team: Team) => void;
    onShowResults: (match: Match) => void; 
}

export const MatchCard: React.FC<MatchCardProps> = ({ match, prediction, onOpenPredict, onTeamClick, onShowResults }) => {
    const isLocked = new Date(match.date) < new Date() && match.status !== 'finished';
    const isFinished = match.status === 'finished';
    
    // Check if match has started or has live score but not finished
    const hasScore = match.actualHomeScore !== undefined && match.actualHomeScore !== null;
    const isLive = hasScore && !isFinished;

    return (
        <div className="bg-[#1a1a20] rounded-3xl p-6 border border-white/5 relative overflow-hidden group hover:border-[#d4af37]/30 transition-all duration-300 hover:shadow-2xl hover:shadow-black/50">
            {/* Background Decorations */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-3xl group-hover:bg-[#d4af37]/5 transition-colors"></div>
            
            {/* Header */}
            <div className="flex justify-between items-start mb-6 relative z-10">
                {/* LEFT SIDE: DATE */}
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                    {new Date(match.date).toLocaleDateString('es-ES', {weekday: 'short', day: 'numeric', month: 'short'})} • <span className="text-white">{new Date(match.date).toLocaleTimeString('es-ES', {hour: '2-digit', minute:'2-digit', hour12: false})}</span>
                </span>
                
                {/* RIGHT SIDE: STADIUM AND STATUS */}
                <div className="flex flex-col items-end gap-2">
                    {match.stadium && (
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wide flex items-center gap-1">
                           🏟 {match.stadium}
                        </span>
                    )}
                    
                    {isLocked && !isFinished && !isLive && <span className="text-[10px] text-red-400 font-bold uppercase flex items-center gap-1 bg-red-900/10 px-2 py-1 rounded-full border border-red-500/10">🔒 Cerrado</span>}
                    {isLive && <span className="text-[10px] text-yellow-400 font-bold uppercase flex items-center gap-1 bg-yellow-900/10 px-2 py-1 rounded-full border border-yellow-500/10 animate-pulse">● En Vivo</span>}
                    {isFinished && <span className="text-[10px] text-green-400 font-bold uppercase flex items-center gap-1 bg-green-900/10 px-2 py-1 rounded-full border border-green-500/10">🏁 Finalizado</span>}
                </div>
            </div>

            {/* Teams & Content */}
            <div className="flex items-center justify-between relative z-10">
                <TeamDisplay team={match.homeTeam} placeholder={match.homePlaceholder} onClick={onTeamClick} />
                
                <div className="flex flex-col items-center gap-2 px-2">
                    {isFinished || isLive ? (
                        <div className="flex flex-col items-center">
                            <div className={`text-4xl font-black tracking-widest px-6 py-3 rounded-2xl border shadow-inner ${isLive ? 'text-yellow-400 border-yellow-500/30 bg-yellow-500/10' : 'text-white border-white/10 bg-black/40'}`}>
                                {match.actualHomeScore} - {match.actualAwayScore}
                            </div>
                            {isFinished && <div className="mt-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-[10px] font-black uppercase tracking-widest text-green-400">Partido Finalizado</div>}
                            {isLive && <div className="mt-2 text-[10px] font-black uppercase tracking-widest text-yellow-500 animate-pulse">● Jugando Ahora</div>}
                        </div>
                    ) : prediction ? (
                        <div className="flex flex-col items-center">
                            <div className="text-3xl font-black text-[#d4af37] tracking-widest bg-[#d4af37]/10 px-5 py-2 rounded-xl border border-[#d4af37]/20 mb-2">
                                {prediction.homeScore} - {prediction.awayScore}
                            </div>
                            <span className="text-[10px] font-bold text-gray-500 uppercase">Tu Pronóstico</span>
                        </div>
                    ) : (
                        <span className="text-2xl font-black text-gray-600 italic">VS</span>
                    )}
                </div>

                <TeamDisplay team={match.awayTeam} placeholder={match.awayPlaceholder} onClick={onTeamClick} />
            </div>

            {/* Footer / Action */}
            <div className="mt-8 relative z-10">
                {!isLocked && !isFinished && !isLive && (
                    <Button 
                        fullWidth 
                        onClick={() => onOpenPredict(match)} 
                        variant={prediction ? "secondary" : "primary"}
                        className={`uppercase font-black tracking-widest text-xs shadow-lg ${prediction ? 'bg-white/5 border border-white/10 hover:bg-white/10' : 'shadow-yellow-500/20 bg-[#d4af37] text-black hover:bg-yellow-500'}`}
                    >
                        {prediction ? 'Editar Predicción' : 'Predecir Resultado'}
                    </Button>
                )}
                
                {isFinished && (
                    <div className="space-y-3">
                         {prediction && (
                            <div className={`text-center py-2 rounded-xl border text-sm font-bold ${prediction.points ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-white/5 border-white/10 text-gray-500'}`}>
                                {prediction.points ? `¡Ganaste +${prediction.points} Puntos!` : 'Sin puntos obtenidos'}
                            </div>
                         )}
                         <Button 
                            fullWidth 
                            onClick={() => onShowResults(match)} 
                            variant="secondary"
                            className="uppercase font-black tracking-widest text-xs bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300"
                        >
                            Ver Ranking del Partido
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};
