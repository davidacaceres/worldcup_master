
import React, { useState } from 'react';
import { User } from '../types';
import { db } from '../services/db';
import { Button } from './Button';

export const LoginModal: React.FC<{ isOpen: boolean; onClose: () => void; onLoginSuccess: (user: User) => void; }> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ identifier: '', password: '', name: '', email: '', avatar: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      if (isRegister) {
          const res = await db.register({ 
              name: formData.name, 
              username: formData.identifier, 
              email: formData.email, 
              password: formData.password, 
              avatar: formData.avatar 
          });
          if (res.approved) onLoginSuccess(res.user);
          else { setIsRegister(false); alert('Cuenta creada. Espera aprobación del administrador.'); }
      } else {
          const user = await db.login(formData.identifier, formData.password);
          onLoginSuccess(user);
      }
    } catch (err: any) { setError(err.message || 'Error en la operación'); } 
    finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative w-full max-w-sm bg-[#141418] border border-white/10 rounded-3xl p-8 shadow-2xl animate-in zoom-in-95">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">✕</button>
        <div className="text-center mb-8">
            <div className="w-12 h-12 bg-[#d4af37] rounded-xl mx-auto mb-4 flex items-center justify-center text-black font-black text-xl shadow-lg shadow-yellow-500/20">M</div>
            <h1 className="text-2xl font-black uppercase text-white tracking-tight">
                {isRegister ? 'Únete al Juego' : 'Bienvenido de Nuevo'}
            </h1>
        </div>
        
        {error && <p className="bg-red-500/10 text-red-400 p-3 rounded-lg text-xs mb-4 text-center border border-red-500/20">{error}</p>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
                <>
                    <input type="text" placeholder="Nombre de Jugador" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-[#d4af37] outline-none text-white transition-colors" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
                    <input type="email" placeholder="Correo Electrónico" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-[#d4af37] outline-none text-white transition-colors" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
                    <input type="text" placeholder="URL Avatar (Opcional)" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-[#d4af37] outline-none text-white transition-colors" value={formData.avatar} onChange={e => setFormData({...formData, avatar: e.target.value})} />
                </>
            )}
            <input type="text" placeholder={isRegister ? "Usuario" : "Usuario o Email"} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-[#d4af37] outline-none text-white transition-colors" value={formData.identifier} onChange={e => setFormData({...formData, identifier: e.target.value})} required />
            <input type="password" placeholder="Contraseña" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-[#d4af37] outline-none text-white transition-colors" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required />
            
            <Button type="submit" fullWidth disabled={loading} className="mt-2 font-black uppercase tracking-wider bg-[#d4af37] text-black hover:bg-yellow-500">{loading ? 'Cargando...' : (isRegister ? 'Registrarse' : 'Entrar')}</Button>
        </form>
        <div className="mt-6 text-center">
            <button onClick={() => setIsRegister(!isRegister)} className="text-xs text-gray-400 hover:text-[#d4af37] underline transition-colors">
                {isRegister ? '¿Ya tienes cuenta? Inicia Sesión' : '¿No tienes cuenta? Crea una gratis'}
            </button>
        </div>
      </div>
    </div>
  );
};
