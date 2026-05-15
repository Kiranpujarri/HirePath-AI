import { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole } from '../types';
import { mockUser, mockFounderUser } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  role: UserRole | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => void;
  signup: (name: string, email: string, password: string, role: UserRole) => void;
  logout: () => void;
  setRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRoleState] = useState<UserRole | null>(null);

  const login = (_email: string, _password: string, selectedRole: UserRole) => {
    const loggedInUser = selectedRole === 'founder' ? { ...mockFounderUser } : { ...mockUser, role: selectedRole };
    setUser(loggedInUser);
    setRoleState(selectedRole);
  };

  const signup = (name: string, email: string, _password: string, selectedRole: UserRole) => {
    const newUser: User = {
      ...(selectedRole === 'founder' ? mockFounderUser : mockUser),
      name,
      email,
      role: selectedRole,
    };
    setUser(newUser);
    setRoleState(selectedRole);
  };

  const logout = () => {
    setUser(null);
    setRoleState(null);
  };

  const setRole = (r: UserRole) => {
    setRoleState(r);
  };

  return (
    <AuthContext.Provider value={{ user, role, isAuthenticated: user !== null, login, signup, logout, setRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
