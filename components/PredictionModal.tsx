
import React, { useState, useEffect } from 'react';
import { Match, Prediction, Team } from '../types';
import { Button } from './Button';
import { TeamDisplay } from './TeamDisplay';

interface PredictionModalProps { 
    isOpen: boolean; 
    onClose: () => void; 
    match: Match | null; 
    existingPrediction: Prediction | undefined;
    onPredict: (mid: string, h: number, a: number) => void;
    onTeamClick: (team: Team) => void;
}

export const PredictionModal: React.FC<PredictionModalProps> = ({ isOpen, onClose, match, existingPrediction, onPredict, onTeamClick }) => {
    const [h, setH] = useState<string>('');
    const [a, setA] = useState<string>('');

    useEffect(() => {
        if (isOpen && match) {
            setH(existingPrediction?.homeScore?.toString() ?? '');
            setA(existingPrediction?.awayScore?.toString() ?? '');
        }
    }, [isOpen, match, existingPrediction]);

    if (!isOpen || !match) return null;

    const handleSubmit = () => {
        if (h === '' || a === '') return;
        onPredict(match.id, parseInt(h), parseInt(a));
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose}></div>
            <div className="relative w-full max-w-md bg-[#141418] border border-white/10 rounded-3xl p-8 shadow-2xl animate-in zoom-in-95">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors">✕</button>
                
                <h3 className="text-center text-sm font-bold uppercase tracking-widest text-[#d4af37] mb-8">Ingresa tu Pronóstico</h3>
                
                <div className="flex items-center justify-between gap-4 mb-8">
                    <div className="flex-1 flex flex-col items-center gap-4">
                        <TeamDisplay team={match.homeTeam} placeholder={match.homePlaceholder} size="lg" onClick={onTeamClick} />
                        <input 
                            type="number" min="0" 
                            className="w-20 h-20 bg-black/50 border-2 border-white/10 rounded-2xl text-center text-4xl font-black text-white focus:border-[#d4af37] focus:shadow-[0_0_20px_rgba(212,175,55,0.2)] outline-none transition-all"
                            value={h} onChange={e => setH(e.target.value)} placeholder="0" autoFocus
                        />
                    </div>
                    
                    <span className="text-2xl font-black text-gray-600 italic">VS</span>

                    <div className="flex-1 flex flex-col items-center gap-4">
                        <TeamDisplay team={match.awayTeam} placeholder={match.awayPlaceholder} size="lg" onClick={onTeamClick} />
                        <input 
                            type="number" min="0" 
                            className="w-20 h-20 bg-black/50 border-2 border-white/10 rounded-2xl text-center text-4xl font-black text-white focus:border-[#d4af37] focus:shadow-[0_0_20px_rgba(212,175,55,0.2)] outline-none transition-all"
                            value={a} onChange={e => setA(e.target.value)} placeholder="0"
                        />
                    </div>
                </div>

                <div className="space-y-3">
                    <Button fullWidth onClick={handleSubmit} className="h-14 text-lg font-black uppercase tracking-widest bg-[#d4af37] text-black hover:bg-yellow-500">
                        Confirmar Predicción
                    </Button>
                    <button onClick={onClose} className="w-full text-center text-gray-500 text-xs font-bold uppercase hover:text-white py-2">Cancelar</button>
                </div>
            </div>
        </div>
    );
};
