
import { useState, useEffect, useCallback } from 'react';
import { Phase } from '../types';
import { db } from '../services/db';

export const usePhases = () => {
    const [phases, setPhases] = useState<Phase[]>([]);

    const refreshPhases = useCallback(async () => {
        try {
            const data = await db.getPhases();
            setPhases(data);
        } catch (error) {
            console.error("Error fetching phases:", error);
        }
    }, []);

    useEffect(() => { refreshPhases(); }, [refreshPhases]);

    return { phases, refreshPhases };
};
