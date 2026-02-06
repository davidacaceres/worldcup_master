
import React, { useEffect, useState } from 'react';
import { User } from '../types';
import { Button } from './Button';
import { useUsers } from '../hooks/useUsers';
import { LoginModal } from './LoginModal';

interface TopNavigationBarProps {
    user: User | null;
    onLogin: (user: User) => void;
    onLogout: () => void;
    lastUpdate?: number;
}

export const TopNavigationBar: React.FC<TopNavigationBarProps> = ({ user, onLogin, onLogout, lastUpdate }) => {
    const { users, refreshUsers } = useUsers();
    const [showLogin, setShowLogin] = useState(false);

    useEffect(() => { refreshUsers(); }, [lastUpdate, refreshUsers]);

    // Calculate rank if user exists
    const userRank = user ? users.findIndex(u => u.id === user.id) + 1 : 0;

    const handleLoginSuccess = (u: User) => {
        onLogin(u);
        setShowLogin(false);
    };

    return (
        <>
            <nav className="fixed top-0 w-full z-50 bg-[#0a0a0c]/80 backdrop-blur-xl border-b border-white/5 h-16">
            <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
                <div className="flex items-center gap-3">
                    {/* Logo: Tries to load from assets, fallback to gradient box if image missing */}
                    <img 
                        src="/assets/images/logo.png" 
                        alt="M" 
                        className="w-9 h-9 rounded-lg shadow-lg shadow-yellow-500/20 transform rotate-3 object-cover bg-gradient-to-br from-[#d4af37] to-yellow-600"
                        onError={(e) => {
                            // Simple text fallback if image fails to load
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.nextElementSibling?.classList.remove('hidden');
                        }} 
                    />
                    <div className="hidden w-9 h-9 bg-gradient-to-br from-[#d4af37] to-yellow-600 rounded-lg flex items-center justify-center font-black text-black text-lg shadow-lg shadow-yellow-500/20 transform rotate-3">M</div>
                    
                    <span className="font-black tracking-tight text-lg uppercase italic block">Mundial<span className="text-[#d4af37]">Master</span></span>
                </div>
                
                <div className="flex items-center gap-4">
                    {user ? (
                        <div className="flex items-center gap-4 bg-white/5 rounded-full pl-4 pr-1 py-1 border border-white/5">
                            <div className="flex flex-col items-end leading-none">
                                <span className="text-[10px] text-gray-400 uppercase font-bold">Ranking</span>
                                <span className="text-[#d4af37] font-black">{userRank}º</span>
                            </div>
                            <div className="h-6 w-[1px] bg-white/10"></div>
                            <div className="flex flex-col items-end leading-none">
                                <span className="text-[10px] text-gray-400 uppercase font-bold">Puntos</span>
                                <span className="text-white font-black">{user.totalPoints}</span>
                            </div>
                            <img src={user.avatar} className="w-8 h-8 rounded-full border border-white/10" alt={user.name} />
                            <button onClick={onLogout} className="w-8 h-8 rounded-full bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors">✕</button>
                        </div>
                    ) : (
                        <Button size="sm" onClick={() => setShowLogin(true)} className="font-bold uppercase tracking-wider text-xs bg-[#d4af37] text-black hover:bg-yellow-500">Login / Registro</Button>
                    )}
                </div>
            </div>
            </nav>

            {/* Internal Modal */}
            <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} onLoginSuccess={handleLoginSuccess} />
        </>
    );
};
