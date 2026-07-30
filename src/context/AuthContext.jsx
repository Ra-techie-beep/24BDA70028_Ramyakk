import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const STORAGE_KEYS = {
  users: 'social_composer_users',
  session: 'social_composer_session',
};

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const session = localStorage.getItem(STORAGE_KEYS.session);
      return session ? JSON.parse(session) : null;
    } catch {
      return null;
    }
  });

  const getUsers = () => {
    try {
      const users = localStorage.getItem(STORAGE_KEYS.users);
      return users ? JSON.parse(users) : [];
    } catch {
      return [];
    }
  };

  const saveUsers = (users) => {
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
  };

  /** Sign up: returns { success, error } */
  const signup = ({ name, uid, email, password }) => {
    const users = getUsers();
    if (users.find((u) => u.uid === uid)) {
      return { success: false, error: 'This UID is already registered.' };
    }
    if (users.find((u) => u.email === email)) {
      return { success: false, error: 'This email is already registered.' };
    }
    const newUser = { name, uid, email, password, createdAt: Date.now() };
    saveUsers([...users, newUser]);
    const session = { name, uid, email };
    localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session));
    setCurrentUser(session);
    return { success: true };
  };

  /** Login: returns { success, error } */
  const login = ({ uid, password }) => {
    const users = getUsers();
    const user = users.find((u) => u.uid === uid && u.password === password);
    if (!user) {
      return { success: false, error: 'Invalid UID or password.' };
    }
    const session = { name: user.name, uid: user.uid, email: user.email };
    localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session));
    setCurrentUser(session);
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.session);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
