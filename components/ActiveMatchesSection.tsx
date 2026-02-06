
import React, { useEffect, useState } from 'react';
import { Match, Team, User } from '../types';
import { MatchCard } from './MatchCard';
import { useMatches } from '../hooks/useMatches';
import { usePredictions } from '../hooks/usePredictions';
import { PredictionModal } from './PredictionModal';
import { LoginModal } from './LoginModal';
import { TeamStatsModal } from './TeamStatsModal';
import { MatchRankingModal } from './MatchRankingModal';
import { db } from '../services/db';

interface ActiveMatchesSectionProps {
    currentUserId?: string;
    lastUpdate?: number;
    onToast: (msg: string) => void;
    onLogin: (user: User) => void;
}

export const ActiveMatchesSection: React.FC<ActiveMatchesSectionProps> = ({ 
    currentUserId,
    lastUpdate,
    onToast,
    onLogin
}) => {
    const { matches, refreshMatches, loading } = useMatches();
    const { predictions, refreshPredictions } = usePredictions(currentUserId);
    
    // Internal State for Modals
    const [activeMatchForPredict, setActiveMatchForPredict] = useState<Match | null>(null);
    const [activeMatchForRanking, setActiveMatchForRanking] = useState<Match | null>(null);
    const [activeTeamStats, setActiveTeamStats] = useState<Team | null>(null);
    const [showLogin, setShowLogin] = useState(false);

    useEffect(() => {
        refreshMatches();
        refreshPredictions();
    }, [lastUpdate, refreshMatches, refreshPredictions]);

    const activeMatches = matches.filter(m => m.status !== 'finished');

    // Handlers
    const handleOpenPredict = (match: Match) => {
        if (!currentUserId) {
            setShowLogin(true);
        } else {
            setActiveMatchForPredict(match);
        }
    };

    const handlePredict = async (mid: string, h: number, a: number) => {
        if (!currentUserId) return;
        try {
            await db.savePrediction({ userId: currentUserId, matchId: mid, homeScore: h, awayScore: a });
            await refreshPredictions();
            onToast('Pronóstico Guardado');
        } catch (e) {
            alert('Error');
        }
    };

    const handleLoginSuccess = (u: User) => {
        onLogin(u);
        setShowLogin(false);
    };

    return (
        <div>
            <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-6 bg-[#d4af37] rounded-full"></div>
                <h3 className="text-xl font-black uppercase italic tracking-wider">Cartelera de Partidos</h3>
            </div>
            
            {loading && activeMatches.length === 0 ? (
                 <div className="py-12 text-center text-gray-500">Cargando partidos...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeMatches.map(m => (
                        <MatchCard 
                            key={m.id} 
                            match={m} 
                            prediction={predictions.find(p => p.matchId === m.id)} 
                            onOpenPredict={handleOpenPredict} 
                            onTeamClick={setActiveTeamStats}
                            onShowResults={setActiveMatchForRanking}
                        />
                    ))}
                    {activeMatches.length === 0 && (
                        <div className="col-span-full py-12 text-center text-gray-500 border border-dashed border-white/10 rounded-3xl">
                            No hay partidos programados por ahora.
                        </div>
                    )}
                </div>
            )}

            {/* Local Modals */}
            <PredictionModal 
                isOpen={!!activeMatchForPredict} 
                onClose={() => setActiveMatchForPredict(null)} 
                match={activeMatchForPredict}
                existingPrediction={activeMatchForPredict ? predictions.find(p => p.matchId === activeMatchForPredict.id) : undefined}
                onPredict={handlePredict}
                onTeamClick={(t) => { setActiveMatchForPredict(null); setActiveTeamStats(t); }}
            />

            <MatchRankingModal 
                isOpen={!!activeMatchForRanking} 
                onClose={() => setActiveMatchForRanking(null)} 
                match={activeMatchForRanking} 
                lastUpdate={lastUpdate} 
            />

            <TeamStatsModal 
                isOpen={!!activeTeamStats} 
                onClose={() => setActiveTeamStats(null)} 
                team={activeTeamStats} 
            />

            <LoginModal 
                isOpen={showLogin} 
                onClose={() => setShowLogin(false)} 
                onLoginSuccess={handleLoginSuccess} 
            />
        </div>
    );
};
