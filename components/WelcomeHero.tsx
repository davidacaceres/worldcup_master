
import React, { useState } from 'react';
import { Button } from './Button';
import { LoginModal } from './LoginModal';
import { User } from '../types';

interface WelcomeHeroProps {
    onLogin: (user: User) => void;
}

export const WelcomeHero: React.FC<WelcomeHeroProps> = ({ onLogin }) => {
    const [showLogin, setShowLogin] = useState(false);

    const handleLoginSuccess = (u: User) => {
        onLogin(u);
        setShowLogin(false);
    };

    return (
        <>
            <div className="relative rounded-3xl overflow-hidden p-8 border border-white/10 group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 to-purple-900/40 opacity-50 group-hover:opacity-70 transition-opacity"></div>
                <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#d4af37]/20 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
                <div className="relative z-10">
                    <h1 className="text-4xl md:text-5xl font-black italic uppercase mb-2 text-white">
                        Predice & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-yellow-200">Gana</span>
                    </h1>
                    <p className="text-gray-300 max-w-md mb-6 font-light">
                        Demuestra cuánto sabes de fútbol. Compite con amigos, sube en el ranking global y gana premios increíbles.
                    </p>
                    <Button 
                        onClick={() => setShowLogin(true)} 
                        className="font-black uppercase tracking-widest shadow-xl shadow-yellow-500/20 bg-[#d4af37] text-black hover:bg-yellow-500"
                    >
                        Empezar Ahora
                    </Button>
                </div>
            </div>

            {/* Internal Modal */}
            <LoginModal isOpen={showLogin} onClose={() => setShowLogin(false)} onLoginSuccess={handleLoginSuccess} />
        </>
    );
};
