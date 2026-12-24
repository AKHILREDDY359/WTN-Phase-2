import { createContext, useContext, useState } from 'react';
import { hmsApi } from '../api/client';
import { DEMO_USERS } from '../data/mockData';

const AuthContext = createContext(null);

function createDemoJwt(user) {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(
    JSON.stringify({
      sub: user.email,
      id: user.id,
      name: user.name,
      role: user.role,
      exp: Math.floor(Date.now() / 1000) + 60 * 60 * 8,
    })
  );
  return `${header}.${payload}.demo-signature`;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('medcore_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem('medcore_jwt') || null);
  const [authMode, setAuthMode] = useState(() => localStorage.getItem('medcore_mode') || 'demo');

  const persistSession = (sessionUser, jwt, mode) => {
    setUser(sessionUser);
    setToken(jwt);
    setAuthMode(mode);
    localStorage.setItem('medcore_user', JSON.stringify(sessionUser));
    localStorage.setItem('medcore_jwt', jwt);
    localStorage.setItem('medcore_mode', mode);
  };

  const login = async ({ email, password }) => {
    try {
      const data = await hmsApi.auth.login({ email, password });
      persistSession(data.user, data.token, 'live');
      return { user: data.user, mode: 'live' };
    } catch {
      // Fallback for frontend standalone preview when API Gateway is offline
      const match = DEMO_USERS.find(
        (u) => u.email.toLowerCase() === email.trim().toLowerCase()
      );
      if (match && password.length >= 6) {
        const sessionUser = {
          id: match.id,
          name: match.name,
          email: match.email,
          role: match.role,
          department: match.department,
        };
        persistSession(sessionUser, createDemoJwt(sessionUser), 'demo');
        return { user: sessionUser, mode: 'demo' };
      }
      throw new Error('Invalid credentials. Try a demo account or start the AuthService backend.');
    }
  };

  const register = async (formData) => {
    try {
      const data = await hmsApi.auth.register(formData);
      persistSession(data.user, data.token, 'live');
      return { user: data.user, mode: 'live' };
    } catch {
      const newUser = {
        id: `PAT-${Math.floor(210 + Math.random() * 700)}`,
        name: formData.name.trim(),
        email: formData.email.trim(),
        role: 'PATIENT',
        department: null,
      };
      persistSession(newUser, createDemoJwt(newUser), 'demo');
      return { user: newUser, mode: 'demo' };
    }
  };

  const loginAsDemo = (role) => {
    const target = DEMO_USERS.find((u) => u.role === role) || DEMO_USERS[0];
    const sessionUser = {
      id: target.id,
      name: target.name,
      email: target.email,
      role: target.role,
      department: target.department,
    };
    persistSession(sessionUser, createDemoJwt(sessionUser), 'demo');
    return sessionUser;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('medcore_user');
    localStorage.removeItem('medcore_jwt');
    localStorage.removeItem('medcore_mode');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        authMode,
        isAuthenticated: Boolean(user && token),
        login,
        register,
        loginAsDemo,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
