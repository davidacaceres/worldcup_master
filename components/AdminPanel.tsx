
import React, { useState, useEffect } from 'react';
import { Match } from '../types';
import { db } from '../services/db';
import { Button } from './Button';
import { AdminMatchModal } from './AdminMatchModal';
import { AdminScoreModal } from './AdminScoreModal';
import { useMatches } from '../hooks/useMatches';
import { usePhases } from '../hooks/usePhases';
import { useGroups } from '../hooks/useGroups';
import { useUsers } from '../hooks/useUsers';

interface AdminPanelProps { 
    lastUpdate?: number;
    onUpdate: () => void; // Keeps sending signal up to trigger global refresh (socket style)
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ lastUpdate, onUpdate }) => {
  const { matches, refreshMatches } = useMatches();
  const { phases, refreshPhases } = usePhases();
  const { groups, refreshGroups } = useGroups();
  const { users, refreshUsers } = useUsers();

  const [view, setView] = useState<'matches' | 'users'>('matches');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingMatch, setEditingMatch] = useState<Match | null>(null);

  useEffect(() => {
      refreshMatches();
      refreshPhases();
      refreshGroups();
      refreshUsers();
  }, [lastUpdate, refreshMatches, refreshPhases, refreshGroups, refreshUsers]);

  const handleLocalUpdate = () => {
      onUpdate(); // Trigger parent (App) so it updates timestamp
      // Also refresh local
      refreshMatches();
      refreshUsers();
  };

  const deleteMatch = async (id: string) => {
      if(confirm('¿Eliminar este partido y sus predicciones?')) {
          await db.deleteMatch(id);
          handleLocalUpdate();
      }
  };
  
  const approve = async(id: string) => { 
      if(confirm('¿Aprobar?')) { 
          await db.approveUser(id); 
          handleLocalUpdate(); 
      } 
  };

  return (
    <div className="bg-[#141418] border border-white/10 rounded-2xl p-6 mb-8 animate-in slide-in-from-top-4">
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/10">
             <div className="flex gap-4">
                <button onClick={() => setView('matches')} className={`text-xs font-bold uppercase ${view === 'matches' ? 'text-[#d4af37]' : 'text-gray-500'}`}>Partidos</button>
                <button onClick={() => setView('users')} className={`text-xs font-bold uppercase ${view === 'users' ? 'text-[#d4af37]' : 'text-gray-500'}`}>Usuarios</button>
            </div>
            {view === 'matches' && (
                <Button size="sm" onClick={() => setShowCreateModal(true)} className="bg-[#d4af37] text-black hover:bg-yellow-500 font-black uppercase text-[10px]">
                    + Crear Partido
                </Button>
            )}
        </div>

        {view === 'matches' && (
            <div className="grid gap-3">
                {matches.length === 0 ? <p className="text-center text-gray-500 text-sm py-4">No hay partidos creados.</p> : null}
                
                {matches.map(m => (
                    <div key={m.id} className="flex justify-between items-center bg-black/20 p-4 rounded-xl border border-white/5 hover:bg-white/5 transition-colors group">
                        <div className="flex flex-col">
                            <span className="text-xs font-bold text-white mb-1">
                                {m.homeTeam?.name || m.homePlaceholder} <span className="text-[#d4af37] mx-1">vs</span> {m.awayTeam?.name || m.awayPlaceholder}
                            </span>
                            <span className="text-[10px] text-gray-500">
                                {new Date(m.date).toLocaleString()} • {m.status === 'finished' ? <span className="text-green-400">Finalizado ({m.actualHomeScore}-{m.actualAwayScore})</span> : <span className="text-yellow-500">Pendiente {m.actualHomeScore !== undefined ? `(${m.actualHomeScore}-${m.actualAwayScore})` : ''}</span>}
                            </span>
                        </div>
                        <div className="flex gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                             <button onClick={() => setEditingMatch(m)} className="w-8 h-8 flex items-center justify-center bg-blue-500/10 text-blue-400 rounded-lg hover:bg-blue-500 hover:text-white transition-colors" title="Gestionar Resultado">
                                 ✎
                             </button>
                             <button onClick={() => deleteMatch(m.id)} className="w-8 h-8 flex items-center justify-center bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-colors" title="Eliminar">
                                 🗑
                             </button>
                        </div>
                    </div>
                ))}
            </div>
        )}

        {view === 'users' && (
             <div className="space-y-2">
                {users.filter(u => !u.isApproved).length === 0 && <p className="text-xs text-gray-500 text-center">No hay usuarios pendientes.</p>}
                {users.filter(u => !u.isApproved).map(u => (
                    <div key={u.id} className="flex justify-between items-center bg-red-900/10 border border-red-500/20 p-2 rounded">
                        <span className="text-xs text-white">{u.name} ({u.email})</span>
                        <button onClick={() => approve(u.id)} className="text-xs text-green-400 font-bold">Aprobar</button>
                    </div>
                ))}
            </div>
        )}

        <AdminMatchModal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} phases={phases} onSuccess={handleLocalUpdate} />
        <AdminScoreModal isOpen={!!editingMatch} onClose={() => setEditingMatch(null)} match={editingMatch} onSuccess={handleLocalUpdate} />
    </div>
  );
};
