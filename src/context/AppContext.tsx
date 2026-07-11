import React, { createContext, useContext, useState, ReactNode } from 'react';

/**
 * Responsabilidade:
 * Gerencia puramente estados de navegação globais de UI (ex: controle de fluxo
 * entre onboarding e telas autenticadas).
 * NÃO armazena dados de backend; delega toda a fonte de verdade para o React Query.
 */

interface AppContextType {
  isAuthenticated: boolean;
  isOnboarded: boolean;
  login: () => void;
  logout: () => void;
  completeOnboarding: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isOnboarded, setIsOnboarded] = useState(false);

  const login = () => setIsAuthenticated(true);
  
  const logout = () => {
    setIsAuthenticated(false);
    setIsOnboarded(false);
  };
  
  const completeOnboarding = () => setIsOnboarded(true);

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        isOnboarded,
        login,
        logout,
        completeOnboarding,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
