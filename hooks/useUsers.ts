
import { useState, useEffect, useCallback } from 'react';
import { User } from '../types';
import { db } from '../services/db';

export const useUsers = () => {
    const [users, setUsers] = useState<User[]>([]);

    const refreshUsers = useCallback(async () => {
        try {
            const data = await db.getUsers();
            setUsers(data);
        } catch (error) {
            console.error("Error fetching users:", error);
        }
    }, []);

    useEffect(() => { refreshUsers(); }, [refreshUsers]);

    return { users, refreshUsers };
};
