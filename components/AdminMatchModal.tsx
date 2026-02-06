
import React, { useState } from 'react';
import { Phase } from '../types';
import { db } from '../services/db';
import { TEAMS } from '../constants';
import { Button } from './Button';

interface AdminMatchModalProps { 
    isOpen: boolean; 
    onClose: () => void; 
    phases: Phase[];
    onSuccess: () => void; 
}

export const AdminMatchModal: React.FC<AdminMatchModalProps> = ({ isOpen, onClose, phases, onSuccess }) => {
    const [newMatch, setNewMatch] = useState({ 
      home: 'ARG', away: 'FRA', 
      homePlaceholder: '', awayPlaceholder: '',
      isHomePlaceholder: false, isAwayPlaceholder: false,
      date: '', phase: '', group: '', stadium: '' 
    });

    const createMatch = async () => {
        const h = newMatch.isHomePlaceholder ? undefined : newMatch.home;
        const a = newMatch.isAwayPlaceholder ? undefined : newMatch.away;
        const hPh = newMatch.isHomePlaceholder ? newMatch.homePlaceholder : undefined;
        const aPh = newMatch.isAwayPlaceholder ? newMatch.awayPlaceholder : undefined;

        await db.createMatch(h, a, newMatch.date, newMatch.phase, newMatch.group || undefined, hPh, aPh, newMatch.stadium);
        onSuccess();
        onClose();
    };

    if(!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[160] flex items-center justify-center p-4">
             <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose}></div>
             <div className="relative w-full max-w-lg bg-[#141418] border border-white/10 rounded-3xl p-8 shadow-2xl animate-in zoom-in-95">
                 <h3 className="text-xl font-black uppercase text-[#d4af37] mb-6 tracking-wide">Crear Nuevo Partido</h3>
                 
                 <div className="space-y-4">
                     <div className="grid grid-cols-2 gap-4">
                        {/* Home */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <label className="text-[10px] font-bold uppercase text-gray-500">Local</label>
                                <label className="flex items-center gap-1 text-[10px] text-[#d4af37] cursor-pointer">
                                    <input type="checkbox" checked={newMatch.isHomePlaceholder} onChange={e => setNewMatch({...newMatch, isHomePlaceholder: e.target.checked})} className="accent-[#d4af37] rounded" />
                                    <span>Es Placeholder</span>
                                </label>
                            </div>
                            {newMatch.isHomePlaceholder ? (
                                <input type="text" placeholder="Ej: 1° Grupo A" className="w-full bg-black/50 border border-white/10 p-2 rounded text-xs text-white focus:border-[#d4af37] outline-none" value={newMatch.homePlaceholder} onChange={e => setNewMatch({...newMatch, homePlaceholder: e.target.value})} />
                            ) : (
                                <select className="w-full bg-black border border-white/10 p-2 rounded text-xs text-white focus:border-[#d4af37] outline-none" value={newMatch.home} onChange={e => setNewMatch({...newMatch, home: e.target.value})}>
                                    {Object.values(TEAMS).map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                                </select>
                            )}
                        </div>
                        {/* Away */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <label className="text-[10px] font-bold uppercase text-gray-500">Visitante</label>
                                <label className="flex items-center gap-1 text-[10px] text-[#d4af37] cursor-pointer">
                                    <input type="checkbox" checked={newMatch.isAwayPlaceholder} onChange={e => setNewMatch({...newMatch, isAwayPlaceholder: e.target.checked})} className="accent-[#d4af37] rounded" />
                                    <span>Es Placeholder</span>
                                </label>
                            </div>
                            {newMatch.isAwayPlaceholder ? (
                                <input type="text" placeholder="Ej: 2° Grupo B" className="w-full bg-black/50 border border-white/10 p-2 rounded text-xs text-white focus:border-[#d4af37] outline-none" value={newMatch.awayPlaceholder} onChange={e => setNewMatch({...newMatch, awayPlaceholder: e.target.value})} />
                            ) : (
                                <select className="w-full bg-black border border-white/10 p-2 rounded text-xs text-white focus:border-[#d4af37] outline-none" value={newMatch.away} onChange={e => setNewMatch({...newMatch, away: e.target.value})}>
                                    {Object.values(TEAMS).map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                                </select>
                            )}
                        </div>
                     </div>

                     <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase text-gray-500">Estadio</label>
                        <input type="text" placeholder="Nombre del Estadio" className="w-full bg-black/50 border border-white/10 p-2 rounded text-xs text-white focus:border-[#d4af37] outline-none" value={newMatch.stadium} onChange={e => setNewMatch({...newMatch, stadium: e.target.value})} />
                     </div>

                     <div className="grid grid-cols-2 gap-4">
                         <div className="space-y-1">
                            <label className="text-[10px] font-bold uppercase text-gray-500">Fecha y Hora</label>
                            <input type="datetime-local" className="w-full bg-black/20 border border-white/10 p-2 rounded text-xs text-white focus:border-[#d4af37] outline-none" onChange={e => setNewMatch({...newMatch, date: e.target.value})} />
                         </div>
                         <div className="space-y-1">
                            <label className="text-[10px] font-bold uppercase text-gray-500">Fase</label>
                            <select className="w-full bg-black border border-white/10 p-2 rounded text-xs text-white focus:border-[#d4af37] outline-none" onChange={e => setNewMatch({...newMatch, phase: e.target.value})}>
                                 <option value="">Seleccionar Fase</option>{phases.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                            </select>
                         </div>
                     </div>
                     
                     <div className="pt-4 flex gap-3">
                         <Button fullWidth onClick={createMatch} className="bg-[#d4af37] text-black hover:bg-yellow-500 font-bold uppercase tracking-wider">Crear</Button>
                         <button onClick={onClose} className="w-1/3 text-center text-gray-500 text-xs font-bold uppercase hover:text-white border border-white/10 rounded-xl">Cancelar</button>
                     </div>
                </div>
             </div>
        </div>
    );
};
