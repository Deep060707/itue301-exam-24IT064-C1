import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(() => {
    const saved = localStorage.getItem('swiftparcel_customer');
    return saved ? JSON.parse(saved) : null;
  });

  const [token, setToken] = useState(() => localStorage.getItem('swiftparcel_token') || null);

  const role = customer?.role || null;

  function login(customerData, jwtToken) {
    setCustomer(customerData);
    setToken(jwtToken);
    localStorage.setItem('swiftparcel_customer', JSON.stringify(customerData));
    localStorage.setItem('swiftparcel_token', jwtToken);
  }

  function logout() {
    setCustomer(null);
    setToken(null);
    localStorage.removeItem('swiftparcel_customer');
    localStorage.removeItem('swiftparcel_token');
  }

  return (
    <AuthContext.Provider value={{ customer, token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
