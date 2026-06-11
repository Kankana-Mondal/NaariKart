import { createContext, useEffect, useMemo, useState } from 'react';


const AuthContext = createContext(null);

function safeParse(raw) {
  try {
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const parsed = safeParse(localStorage.getItem('naarikart_user'));
    // eslint rule prefers avoiding sync setState in mount effect.
    queueMicrotask(() => {
      setUser(parsed);
      setHydrated(true);
    });
  }, []);


  const login = (payload) => {
    setUser(payload);
    localStorage.setItem('naarikart_user', JSON.stringify(payload));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('naarikart_user');
    window.location.href = '/';
  };

  const value = useMemo(() => ({ user, hydrated, login, logout, setUser }), [user, hydrated]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContext;

