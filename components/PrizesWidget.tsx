
import React, { useEffect } from 'react';
import { usePrizes } from '../hooks/usePrizes';

interface PrizesWidgetProps {
    lastUpdate?: number;
}

export const PrizesWidget: React.FC<PrizesWidgetProps> = ({ lastUpdate }) => {
    const { prizes, refreshPrizes } = usePrizes();

    useEffect(() => { refreshPrizes(); }, [lastUpdate, refreshPrizes]);

    return (
        <div className="bg-gradient-to-br from-[#1a1a20] to-black border border-white/5 rounded-3xl p-6">
            <h3 className="font-black uppercase italic text-gray-200 tracking-wider mb-6 flex items-center gap-2">
                <span>🎁</span> Recompensas
            </h3>
            <div className="space-y-4">
                {prizes.slice(0, 3).map(p => (
                    <div key={p.id} className="flex items-center gap-4 p-3 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-default">
                        <div className="text-3xl bg-black/40 w-12 h-12 flex items-center justify-center rounded-xl shadow-inner">
                            {p.image}
                        </div>
                        <div>
                            <div className="text-[10px] font-black text-[#d4af37] uppercase tracking-wider mb-0.5">Posición #{p.rank}</div>
                            <div className="font-bold text-white text-sm leading-tight">{p.title}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
