import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize users in local storage if empty or invalid
  useEffect(() => {
    let storedUsers = localStorage.getItem('users');
    let users = [];
    if (storedUsers) {
        users = JSON.parse(storedUsers);
    }
    
    // Check if admin exists and has a password (migration check)
    const adminUser = users.find(u => u.email === 'admin@example.com');
    const needsSeed = !storedUsers || !adminUser || !adminUser.password;

    if (needsSeed) {
       console.log("Seeding default users...");
       const initialUsers = [
        { id: 1, name: 'Admin User', email: 'admin@example.com', password: 'admin', role: 'admin', department: 'Management', status: 'Active' },
        { id: 2, name: 'Demo User', email: 'user@example.com', password: 'user', role: 'user', department: 'Engineering', status: 'Active' }
      ];
      localStorage.setItem('users', JSON.stringify(initialUsers));
      // Force refresh of state if we just wiped the data
    }
  }, []);

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find(u => u.email === email && u.password === password);

    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('currentUser', JSON.stringify(foundUser));
      return { success: true };
    }

    return { success: false, error: 'Invalid email or password' };
  };

  const signup = (name, email, password, department) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if email exists
    if (users.find(u => u.email === email)) {
        return { success: false, error: 'Email already registered' };
    }

    const newUser = {
        id: Date.now(),
        name,
        email,
        password, // In a real app, hash this!
        department,
        role: 'user', // Default to user
        status: 'Active'
    };

    const updatedUsers = [...users, newUser];
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    
    // Auto login
    setUser(newUser);
    localStorage.setItem('currentUser', JSON.stringify(newUser));

    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const value = {
    user,
    login,
    logout,
    signup,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
