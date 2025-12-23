import { useState, useEffect } from 'react';
import { Usuario } from '@/types/database.types';
import { STORAGE_KEYS, mockUsuarios } from '@/lib/mock-data';

export function useAuth() {
  const [user, setUser] = useState<Usuario | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (currentUser) {
      setUser(JSON.parse(currentUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, senha: string) => {
    // Mock login - em produção, usar Supabase Auth
    const usuario = mockUsuarios.find(u => u.email === email);
    if (usuario && senha === 'demo123') {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(usuario));
      setUser(usuario);
      return { success: true };
    }
    return { success: false, error: 'Credenciais inválidas' };
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    setUser(null);
  };

  return {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user,
  };
}