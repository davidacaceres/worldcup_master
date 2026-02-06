
import { useState, useEffect, useCallback } from 'react';
import { Group } from '../types';
import { db } from '../services/db';

export const useGroups = () => {
    const [groups, setGroups] = useState<Group[]>([]);

    const refreshGroups = useCallback(async () => {
        try {
            const data = await db.getGroups();
            setGroups(data);
        } catch (error) {
            console.error("Error fetching groups:", error);
        }
    }, []);

    useEffect(() => { refreshGroups(); }, [refreshGroups]);

    return { groups, refreshGroups };
};
