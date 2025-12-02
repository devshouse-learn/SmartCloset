import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Cargar usuario desde localStorage al iniciar
    const savedUser = localStorage.getItem('smartClosetUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Simulación de login (en producción conectar con backend)
    const users = JSON.parse(localStorage.getItem('smartClosetUsers') || '[]');
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      const userToSave = { ...foundUser, password: undefined };
      setUser(userToSave);
      localStorage.setItem('smartClosetUser', JSON.stringify(userToSave));
      return { success: true };
    }
    return { success: false, message: 'Credenciales incorrectas' };
  };

  const register = (name, email, password) => {
    // Simulación de registro
    const users = JSON.parse(localStorage.getItem('smartClosetUsers') || '[]');
    
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'El email ya está registrado' };
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('smartClosetUsers', JSON.stringify(users));
    
    const userToSave = { ...newUser, password: undefined };
    setUser(userToSave);
    localStorage.setItem('smartClosetUser', JSON.stringify(userToSave));
    
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('smartClosetUser');
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
