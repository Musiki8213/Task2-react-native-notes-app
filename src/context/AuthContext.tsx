import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type User = {
  username: string;
  email: string;
  password: string;
};

type AuthContextType = {
  user: User | null;
  register: (user: User) => Promise<{ success: boolean; message?: string }>;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (user: User) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      const loggedInUser = await AsyncStorage.getItem('loggedInUser');
      if (loggedInUser) {
        setUser(JSON.parse(loggedInUser));
      }
    };
    loadUser();
  }, []);

  // REGISTER 
  const register = async (newUser: User) => {
    const storedUsers = await AsyncStorage.getItem('users');
    const users: User[] = storedUsers ? JSON.parse(storedUsers) : [];

    const emailExists = users.some(u => u.email === newUser.email);

    if (emailExists) {
      return { success: false, message: 'Email already exists. Please log in.' };
    }

    users.push(newUser);
    await AsyncStorage.setItem('users', JSON.stringify(users));

    return { success: true };
  };

  // LOGIN 
  const login = async (email: string, password: string) => {
    const storedUsers = await AsyncStorage.getItem('users');
    const users: User[] = storedUsers ? JSON.parse(storedUsers) : [];

    const foundUser = users.find(
      u => u.email === email && u.password === password
    );

    if (!foundUser) return false;

    setUser(foundUser);
    await AsyncStorage.setItem('loggedInUser', JSON.stringify(foundUser));
    return true;
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem('loggedInUser');
  };

  const updateUser = async (updatedUser: User) => {
    const storedUsers = await AsyncStorage.getItem('users');
    const users: User[] = storedUsers ? JSON.parse(storedUsers) : [];
    
    const index = users.findIndex(u => u.email === updatedUser.email);
    if (index !== -1) {
      users[index] = updatedUser;
      await AsyncStorage.setItem('users', JSON.stringify(users));
    }
    
    setUser(updatedUser);
    await AsyncStorage.setItem('loggedInUser', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
