
import { useState, useEffect, useCallback } from 'react';
import { Prize } from '../types';
import { db } from '../services/db';

export const usePrizes = () => {
    const [prizes, setPrizes] = useState<Prize[]>([]);

    const refreshPrizes = useCallback(async () => {
        try {
            const data = await db.getPrizes();
            setPrizes(data);
        } catch (error) {
            console.error("Error fetching prizes:", error);
        }
    }, []);

    useEffect(() => { refreshPrizes(); }, [refreshPrizes]);

    return { prizes, refreshPrizes };
};
