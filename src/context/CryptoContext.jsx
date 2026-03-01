import { createContext, useState, useContext, useEffect } from 'react';

const CryptoContext = createContext();

export const CryptoProvider = ({ children }) => {
  // LocalStorage Sync: Load initial currency or default to 'USD'
  const [currency, setCurrency] = useState(localStorage.getItem('currency') || 'USD'); 
  const [coins, setCoins] = useState([]);

  // LocalStorage Sync: Save currency whenever it changes
  useEffect(() => {
    localStorage.setItem('currency', currency);
  }, [currency]);

  return (
    <CryptoContext.Provider value={{ coins, setCoins, currency, setCurrency }}>
      {children}
    </CryptoContext.Provider>
  );
};

export const useCrypto = () => useContext(CryptoContext);