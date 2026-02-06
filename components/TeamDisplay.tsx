
import React from 'react';
import { Team } from '../types';

interface TeamDisplayProps { 
    team?: Team; 
    placeholder?: string; 
    size?: 'sm' | 'md' | 'lg';
    onClick?: (team: Team) => void;
}

export const TeamDisplay: React.FC<TeamDisplayProps> = ({ team, placeholder, size = 'md', onClick }) => {
    const flagSize = size === 'sm' ? 'text-2xl' : size === 'lg' ? 'text-6xl' : 'text-5xl';
    const textSize = size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-lg' : 'text-sm';
    
    if (team) {
        return (
            <div 
                className={`flex flex-col items-center gap-2 group ${onClick ? 'cursor-pointer' : 'cursor-default'}`} 
                onClick={() => onClick && onClick(team)}
            >
                <span className={`${flagSize} drop-shadow-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-2`}>{team.flag}</span>
                <span className={`font-black ${textSize} text-center uppercase tracking-wide text-gray-200 group-hover:text-[#d4af37] transition-colors`}>{team.name}</span>
            </div>
        );
    }
    return (
        <div className="flex flex-col items-center gap-2">
            <div className={`rounded-full bg-white/5 flex items-center justify-center border-2 border-dashed border-white/10 ${size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-20 h-20' : 'w-14 h-14'}`}>
                <span className="text-gray-600 font-bold text-lg">?</span>
            </div>
            <span className={`font-bold ${textSize} text-center text-gray-600 italic leading-tight`}>{placeholder || 'TBD'}</span>
        </div>
    );
};
