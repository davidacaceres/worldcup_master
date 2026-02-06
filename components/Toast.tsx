
import React, { useEffect } from 'react';

export const Toast: React.FC<{ message: string, onClose: () => void }> = ({ message, onClose }) => {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, [onClose]);
  return (
    <div className="fixed top-24 right-4 z-[200] animate-in slide-in-from-right fade-in duration-300">
      <div className="bg-gradient-to-r from-[#d4af37] to-yellow-600 p-[1px] rounded-xl shadow-2xl shadow-yellow-500/20">
          <div className="bg-[#141418] rounded-xl p-4 flex items-center gap-3">
            <div className="w-8 h-8 bg-[#d4af37]/20 rounded-full flex items-center justify-center text-[#d4af37] font-bold">✓</div>
            <p className="text-sm text-white font-bold tracking-wide">{message}</p>
          </div>
      </div>
    </div>
  );
};
