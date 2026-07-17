import { useState, useEffect } from 'react';
import { apiService } from '../lib/api';

export function useAuth() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const checkSession = async () => {
    setCheckingSession(true);
    try {
      const res = await apiService.getProfile();
      if (res.success) {
        setUser(res.data);
      } else {
        setUser(null);
      }
    } catch (err) {
      setUser(null);
    } finally {
      setCheckingSession(false);
    }
  };

  const login = async (payload: any) => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.login(payload);
      if (res.success) {
        // Refresh session
        await checkSession();
        return { success: true, user: res.data };
      } else {
        setError(res.message || 'Gagal masuk');
        return { success: false, message: res.message };
      }
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Email atau password salah';
      setError(msg);
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  const register = async (payload: any) => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiService.register(payload);
      if (res.success) {
        return { success: true };
      } else {
        setError(res.message || 'Gagal mendaftar');
        return { success: false, message: res.message };
      }
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Email sudah terdaftar';
      setError(msg);
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    // Clear session by letting backend clear the cookie on request or doing it client-side
    document.cookie = 'jwt_session=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    setUser(null);
  };

  useEffect(() => {
    checkSession();
  }, []);

  return { user, loading, checkingSession, error, login, register, logout, refetch: checkSession };
}
