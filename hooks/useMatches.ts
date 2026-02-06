
import { useState, useEffect, useCallback } from 'react';
import { Match } from '../types';
import { db } from '../services/db';

export const useMatches = () => {
    const [matches, setMatches] = useState<Match[]>([]);
    const [loading, setLoading] = useState(false);

    const refreshMatches = useCallback(async () => {
        setLoading(true);
        try {
            const data = await db.getMatches();
            setMatches(data);
        } catch (error) {
            console.error("Error fetching matches:", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { refreshMatches(); }, [refreshMatches]);

    return { matches, loading, refreshMatches };
};
