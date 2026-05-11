import React, { createContext, useContext, useEffect, useState } from 'react';

export type UserRole = 'student' | 'owner';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  password?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (userData: User) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize default users if none exist
    const storedUsers = localStorage.getItem('users');
    if (!storedUsers) {
      const defaultUsers = [
        { id: 'owner1', name: 'Rakesh Sharma', email: 'owner1@example.com', password: 'password123', role: 'owner' },
        { id: 'owner2', name: 'Priya Singh', email: 'owner2@example.com', password: 'password123', role: 'owner' },
        { id: 'student1', name: 'Rahul Kumar', email: 'student1@example.com', password: 'password123', role: 'student' }
      ];
      localStorage.setItem('users', JSON.stringify(defaultUsers));
    }

    const savedUser = localStorage.getItem('loggedUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find((u: User) => u.email === email && u.password === password);
    
    if (foundUser) {
      const { password, ...userWithoutPass } = foundUser;
      setUser(userWithoutPass);
      localStorage.setItem('loggedUser', JSON.stringify(userWithoutPass));
    } else {
      throw new Error('Invalid credentials');
    }
  };

  const signup = async (userData: User) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find((u: User) => u.email === userData.email)) {
      throw new Error('User already exists');
    }
    
    const newUser = { ...userData, id: Date.now().toString() };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    const { password, ...userWithoutPass } = newUser;
    setUser(userWithoutPass);
    localStorage.setItem('loggedUser', JSON.stringify(userWithoutPass));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('loggedUser');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
