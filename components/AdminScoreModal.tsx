
import React, { useState, useEffect } from 'react';
import { Match } from '../types';
import { db } from '../services/db';
import { Button } from './Button';

interface AdminScoreModalProps { 
    isOpen: boolean; 
    onClose: () => void; 
    match: Match | null;
    onSuccess: () => void; 
}

export const AdminScoreModal: React.FC<AdminScoreModalProps> = ({ isOpen, onClose, match, onSuccess }) => {
    const [h, setH] = useState('');
    const [a, setA] = useState('');
    const [isFinal, setIsFinal] = useState(false);

    useEffect(() => {
        if(match) {
            setH(match.actualHomeScore?.toString() || '0');
            setA(match.actualAwayScore?.toString() || '0');
            setIsFinal(match.status === 'finished');
        }
    }, [match]);

    const handleSave = async () => {
        if(!match) return;
        await db.submitMatchResult(match.id, parseInt(h), parseInt(a), isFinal);
        onSuccess();
        onClose();
    };

    if(!isOpen || !match) return null;

    return (
        <div className="fixed inset-0 z-[160] flex items-center justify-center p-4">
             <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose}></div>
             <div className="relative w-full max-w-sm bg-[#141418] border border-white/10 rounded-3xl p-8 shadow-2xl animate-in zoom-in-95">
                <h3 className="text-xl font-black uppercase text-[#d4af37] mb-6 text-center tracking-wide">Gestionar Resultado</h3>
                
                <div className="flex items-center justify-center gap-6 mb-8">
                     <div className="flex flex-col items-center gap-2">
                        <span className="text-xs font-bold text-gray-400">{match.homeTeam?.name || 'Local'}</span>
                        <input type="number" min="0" value={h} onChange={e => setH(e.target.value)} className="w-16 h-16 bg-black/50 border border-white/10 rounded-xl text-center text-3xl font-black text-white focus:border-[#d4af37] outline-none" />
                     </div>
                     <span className="text-xl font-bold text-gray-600">-</span>
                     <div className="flex flex-col items-center gap-2">
                        <span className="text-xs font-bold text-gray-400">{match.awayTeam?.name || 'Visitante'}</span>
                        <input type="number" min="0" value={a} onChange={e => setA(e.target.value)} className="w-16 h-16 bg-black/50 border border-white/10 rounded-xl text-center text-3xl font-black text-white focus:border-[#d4af37] outline-none" />
                     </div>
                </div>

                <div className="bg-white/5 p-4 rounded-xl mb-6">
                    <label className="flex items-center gap-3 cursor-pointer">
                        <input type="checkbox" checked={isFinal} onChange={e => setIsFinal(e.target.checked)} className="w-5 h-5 accent-[#d4af37] rounded" />
                        <div className="flex flex-col">
                            <span className="text-sm font-bold text-white uppercase">Cierre de Resultado</span>
                            <span className="text-[10px] text-gray-400">Marcar si el partido finalizó. Esto calculará los puntos de los usuarios.</span>
                        </div>
                    </label>
                </div>

                <div className="flex gap-3">
                     <Button fullWidth onClick={handleSave} className="bg-[#d4af37] text-black hover:bg-yellow-500 font-bold uppercase tracking-wider">Guardar</Button>
                     <button onClick={onClose} className="w-1/3 text-center text-gray-500 text-xs font-bold uppercase hover:text-white border border-white/10 rounded-xl">Cancelar</button>
                </div>
             </div>
        </div>
    );
};
