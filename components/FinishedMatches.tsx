
import React, { useEffect, useState } from 'react';
import { Match, Team } from '../types';
import { MatchCard } from './MatchCard';
import { useMatches } from '../hooks/useMatches';
import { usePredictions } from '../hooks/usePredictions';
import { MatchRankingModal } from './MatchRankingModal';
import { TeamStatsModal } from './TeamStatsModal';

interface FinishedMatchesProps {
    currentUserId?: string;
    lastUpdate?: number;
}

export const FinishedMatches: React.FC<FinishedMatchesProps> = ({ currentUserId, lastUpdate }) => {
    const { matches, refreshMatches } = useMatches();
    const { predictions, refreshPredictions } = usePredictions(currentUserId);

    // Internal Modal State
    const [activeMatchForRanking, setActiveMatchForRanking] = useState<Match | null>(null);
    const [activeTeamStats, setActiveTeamStats] = useState<Team | null>(null);

    useEffect(() => {
        refreshMatches();
        refreshPredictions();
    }, [lastUpdate, refreshMatches, refreshPredictions]);

    const finishedMatches = matches.filter(m => m.status === 'finished');

    if (finishedMatches.length === 0) return null;

    return (
        <div className="opacity-80 hover:opacity-100 transition-opacity">
            <div className="flex items-center gap-3 mb-6 mt-12">
                <div className="w-1 h-6 bg-gray-600 rounded-full"></div>
                <h3 className="text-xl font-black uppercase italic tracking-wider text-gray-400">Historial Reciente</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {finishedMatches.map(m => (
                    <MatchCard 
                        key={m.id} 
                        match={m} 
                        prediction={predictions.find(p => p.matchId === m.id)} 
                        onOpenPredict={() => {}} // Finished matches cannot be predicted
                        onTeamClick={setActiveTeamStats}
                        onShowResults={setActiveMatchForRanking}
                    />
                ))}
            </div>

            {/* Local Modals */}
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
        </div>
    );
};
