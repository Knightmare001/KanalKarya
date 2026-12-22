import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { TOKEN_STORAGE_KEY, authApi } from '../services/api';
import { decodeJwtPayload } from '../utils/media';

const AuthContext = createContext(null);

function readInitialAuth() {
  try {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!token) return { token: null, user: null };
    const payload = decodeJwtPayload(token);
    if (!payload) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      return { token: null, user: null };
    }
    return {
      token,
      user: {
        id: payload.sub,
        username: payload.username,
        email: payload.email,
      },
    };
  } catch {
    return { token: null, user: null };
  }
}

export function AuthProvider({ children }) {
  const [{ token, user }, setAuth] = useState(readInitialAuth);

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    setAuth({ token: null, user: null });
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => logout();
    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized);
  }, [logout]);

  const login = useCallback(async (credentials) => {
    const res = await authApi.login(credentials);
    const nextToken = res?.data?.token;
    if (nextToken) {
      try {
        localStorage.setItem(TOKEN_STORAGE_KEY, nextToken);
      } catch {
        // ignore storage errors
      }
      const payload = decodeJwtPayload(nextToken);
      setAuth({
        token: nextToken,
        user: payload
          ? { id: payload.sub, username: payload.username, email: payload.email }
          : null,
      });
    }
    return res;
  }, []);

  const register = useCallback((payload) => authApi.register(payload), []);

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: Boolean(token && user),
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth harus digunakan di dalam AuthProvider');
  return ctx;
}
