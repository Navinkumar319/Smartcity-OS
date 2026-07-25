import React, { createContext, useContext, useState } from 'react';
import type { User } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const demoUser: User = {
  id: 'usr-1',
  name: 'Admin Commissioner',
  email: 'admin@smartcity.gov',
  role: 'City Administrator',
  avatar: 'AC',
  city: 'Neo Mumbai',
  lastLogin: new Date().toISOString(),
  department: 'City Operations',
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  login: () => false,
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('smartcity-user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = (email: string, _password: string): boolean => {
    // Demo login — accept any credentials
    const loggedUser = { ...demoUser, email: email || demoUser.email };
    setUser(loggedUser);
    localStorage.setItem('smartcity-user', JSON.stringify(loggedUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('smartcity-user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
