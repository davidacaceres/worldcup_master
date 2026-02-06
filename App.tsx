
import React, { useState, useEffect } from 'react';
import { User, MatchResultEvent } from './types';
import { Toast } from './components/Toast';
import { MatchResultOverlay } from './components/MatchResultOverlay';
import { AdminPanel } from './components/AdminPanel';
import { TopNavigationBar } from './components/TopNavigationBar';
import { PrizesWidget } from './components/PrizesWidget';
import { LeaderboardWidget } from './components/LeaderboardWidget';
import { FinishedMatches } from './components/FinishedMatches';
import { ActiveMatchesSection } from './components/ActiveMatchesSection';
import { WelcomeHero } from './components/WelcomeHero';
import { db } from './services/db';
import { initSocket, disconnectSocket } from './services/socket';

// --- APP LAYOUT ---

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [lastUpdate, setLastUpdate] = useState<number>(Date.now());
  const [ui, setUi] = useState({ toast: '' });
  const [matchResult, setMatchResult] = useState<MatchResultEvent | null>(null);

  useEffect(() => {
      const init = async () => {
          await db.init();
          const u = await db.getCurrentUser();
          if (u) setUser(u);
      };
      init();
  }, []);

  useEffect(() => {
      if (user) {
          const socket = initSocket(localStorage.getItem('mm_token') || '');
          socket.on('match_finished', (d) => { 
              if(d.isFinal) setMatchResult(d); 
              setLastUpdate(Date.now());
          });
          socket.on('toast_message', (d) => setUi(prev => ({ ...prev, toast: d.message })));
          return () => disconnectSocket();
      }
  }, [user]);

  const handleLogout = () => {
      db.logout();
      setUser(null);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white font-['Outfit'] selection:bg-[#d4af37] selection:text-black">
       
       <TopNavigationBar 
            user={user} 
            onLogin={setUser}
            onLogout={handleLogout}
            lastUpdate={lastUpdate}
       />

       <main className="max-w-7xl mx-auto px-4 pt-24 pb-12">
           {/* Admin Panel */}
           {user?.isAdmin && (
                <AdminPanel 
                    onUpdate={() => setLastUpdate(Date.now())} 
                    lastUpdate={lastUpdate} 
                />
           )}

           {/* Dashboard Layout */}
           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
               
               {/* LEFT COLUMN */}
               <div className="lg:col-span-8 space-y-8">
                   
                   {!user && <WelcomeHero onLogin={setUser} />}

                   <ActiveMatchesSection 
                        currentUserId={user?.id}
                        lastUpdate={lastUpdate}
                        onToast={(msg) => setUi(prev => ({ ...prev, toast: msg }))}
                        onLogin={setUser}
                   />

                   <FinishedMatches 
                        currentUserId={user?.id}
                        lastUpdate={lastUpdate}
                   />
               </div>

               {/* RIGHT COLUMN */}
               <div className="lg:col-span-4 space-y-6">
                   <PrizesWidget lastUpdate={lastUpdate} />
                   <LeaderboardWidget lastUpdate={lastUpdate} />
               </div>
           </div>
       </main>

       {/* Global Overlays */}
       {ui.toast && <Toast message={ui.toast} onClose={() => setUi(prev => ({ ...prev, toast: '' }))} />}
       
       {/* Match Result Overlay can trigger from Socket at any time, so it stays fairly global, but internal state is managed inside */}
       {matchResult && <MatchResultOverlay data={matchResult} onClose={() => setMatchResult(null)} currentUserId={user?.id} />}
    </div>
  );
};

export default App;
