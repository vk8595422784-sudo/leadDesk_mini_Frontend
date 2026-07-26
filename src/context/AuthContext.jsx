import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import api, { clearAuthToken, setAuthToken } from "../api/api";

const STORAGE_KEY = "leadDeskAuth";

export const AuthContext = createContext();

const getStoredAuth = () => {
  try {
    const storedAuth = localStorage.getItem(STORAGE_KEY);
    return storedAuth ? JSON.parse(storedAuth) : null;
  } catch {
    return null;
  }
};

const getAuthUser = (responseData) =>
  responseData?.admin || responseData?.user || responseData?.data || null;

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    const storedAuth = getStoredAuth();
    return {
      user: storedAuth?.user || null,
      token: storedAuth?.token || null,
    };
  });
  const [loading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (auth.token) {
      setAuthToken(auth.token);
    }
  }, [auth.token]);

  const saveAuth = useCallback((nextToken, nextUser) => {
    setAuth({ token: nextToken, user: nextUser });
    setAuthToken(nextToken);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ token: nextToken, user: nextUser }),
    );
  }, []);

  const login = useCallback(async (credentials) => {
    setError(null);

    try {
      const { data } = await api.post("/admin/login", credentials);
      const nextToken = data?.token;

      if (!nextToken) {
        throw new Error(data?.message || "Login failed");
      }

      const nextUser = getAuthUser(data);
      saveAuth(nextToken, nextUser);
      return data;
    } catch (err) {
      const message =
        err?.response?.data?.message || err?.message || "Login failed";
      setError(message);
      throw err;
    }
  }, [saveAuth]);

  const register = useCallback(async (details) => {
    setError(null);

    try {
      const { data } = await api.post("/admin/register", details);
      const nextToken = data?.token;

      if (nextToken) {
        saveAuth(nextToken, getAuthUser(data));
      }

      return data;
    } catch (err) {
      const message =
        err?.response?.data?.message || err?.message || "Registration failed";
      setError(message);
      throw err;
    }
  }, [saveAuth]);

  const logout = useCallback(() => {
    setAuth({ user: null, token: null });
    setError(null);
    clearAuthToken();
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const value = useMemo(
    () => ({
      user: auth.user,
      token: auth.token,
      loading,
      error,
      isAuthenticated: Boolean(auth.token),
      login,
      logout,
      register,
      setError,
    }),
    [auth.token, auth.user, error, loading, login, logout, register],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};
