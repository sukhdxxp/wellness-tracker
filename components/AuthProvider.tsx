import React, { createContext, useContext, useEffect } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { useAuth } from '@/hooks/useAuth';
import { setCurrentUserId } from '@/lib/storage';
import { syncOnLogin } from '@/lib/syncEngine';

interface AuthContextType {
  session: Session | null;
  user: User | null;
  loading: boolean;
  isGuest: boolean;
  sendMagicLink: (email: string) => Promise<{ error: any }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  session: null,
  user: null,
  loading: true,
  isGuest: true,
  sendMagicLink: async () => ({ error: null }),
  logout: async () => {},
});

export function useAuthContext() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const auth = useAuth();

  useEffect(() => {
    if (auth.user) {
      setCurrentUserId(auth.user.id);
      syncOnLogin(auth.user.id).catch(console.error);
    } else {
      setCurrentUserId(null);
    }
  }, [auth.user?.id]);

  return (
    <AuthContext.Provider value={auth}>
      {children}
    </AuthContext.Provider>
  );
}
