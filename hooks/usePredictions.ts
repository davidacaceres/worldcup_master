
import { useState, useEffect, useCallback } from 'react';
import { Prediction } from '../types';
import { db } from '../services/db';

export const usePredictions = (userId: string | undefined) => {
    const [predictions, setPredictions] = useState<Prediction[]>([]);
    const [allPredictions, setAllPredictions] = useState<Prediction[]>([]);

    const refreshPredictions = useCallback(async () => {
        try {
            // Cargar todas para el ranking global
            const all = await db.getAllPredictions();
            setAllPredictions(all);
            
            // Cargar las personales si hay usuario
            if (userId) {
                const userPreds = await db.getUserPredictions(userId);
                setPredictions(userPreds);
            } else {
                setPredictions([]);
            }
        } catch (error) {
            console.error("Error fetching predictions:", error);
        }
    }, [userId]);

    useEffect(() => { refreshPredictions(); }, [refreshPredictions]);

    return { predictions, allPredictions, refreshPredictions };
};
