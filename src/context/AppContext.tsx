import React, { createContext, useContext, useState, ReactNode } from 'react';
import { USER_DATA, OPPORTUNITIES, CULTURE_EVENTS, EMOTIONAL_RESOURCES, ROLE_MODELS } from '../data/mockData';

interface SocioeconomicData {
  educationType: string;
  internetAccess: string;
  income: string;
}

interface UserProfile {
  name: string;
  avatar: string;
  age?: number;
  state?: string;
  city?: string;
  education?: string;
  interests: string[];
  goals: string[];
  challenges: string[];
  socioeconomic: SocioeconomicData;
  level: number;
  points: number;
  capitals: typeof USER_DATA.capitals;
  activeMissions: typeof USER_DATA.activeMissions;
}

export type Opportunity = typeof OPPORTUNITIES[0];
export type CultureEvent = typeof CULTURE_EVENTS[0];
export type EmotionalResource = typeof EMOTIONAL_RESOURCES[0];
export type RoleModel = typeof ROLE_MODELS[0];

interface AppContextType {
  isAuthenticated: boolean;
  isOnboarded: boolean;
  login: () => void;
  logout: () => void;
  completeOnboarding: () => void;
  userProfile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  savedOpportunities: number[];
  toggleSavedOpportunity: (id: number) => void;
  completedGuides: string[];
  toggleCompletedGuide: (id: string) => void;
  savedCulture: number[];
  toggleSavedCulture: (id: number) => void;
  savedEmotional: number[];
  toggleSavedEmotional: (id: number) => void;
  
  // Admin Global States (CMS Mock)
  globalOpportunities: Opportunity[];
  setGlobalOpportunities: React.Dispatch<React.SetStateAction<Opportunity[]>>;
  globalCulture: CultureEvent[];
  setGlobalCulture: React.Dispatch<React.SetStateAction<CultureEvent[]>>;
  globalEmotional: EmotionalResource[];
  setGlobalEmotional: React.Dispatch<React.SetStateAction<EmotionalResource[]>>;
  globalRoleModels: RoleModel[];
  setGlobalRoleModels: React.Dispatch<React.SetStateAction<RoleModel[]>>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isOnboarded, setIsOnboarded] = useState(false);

  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: USER_DATA.name,
    avatar: USER_DATA.avatar || '👩🏽‍🦱',
    age: 16,
    state: 'SP',
    city: 'São Paulo',
    education: 'Ensino Médio',
    interests: ['Tecnologia', 'Ciência'],
    goals: ['Entrar na Universidade', 'Aprender Inglês'],
    challenges: ['Não sei por onde começar'],
    socioeconomic: {
      educationType: 'Pública',
      internetAccess: 'Sim',
      income: '',
    },
    level: USER_DATA.level,
    points: USER_DATA.points,
    capitals: USER_DATA.capitals,
    activeMissions: USER_DATA.activeMissions,
  });

  const [savedOpportunities, setSavedOpportunities] = useState<number[]>([]);
  const [completedGuides, setCompletedGuides] = useState<string[]>([]);
  const [savedCulture, setSavedCulture] = useState<number[]>([]);
  const [savedEmotional, setSavedEmotional] = useState<number[]>([]);

  // Admin CMS States
  const [globalOpportunities, setGlobalOpportunities] = useState<Opportunity[]>(OPPORTUNITIES);
  const [globalCulture, setGlobalCulture] = useState<CultureEvent[]>(CULTURE_EVENTS);
  const [globalEmotional, setGlobalEmotional] = useState<EmotionalResource[]>(EMOTIONAL_RESOURCES);
  const [globalRoleModels, setGlobalRoleModels] = useState<RoleModel[]>(ROLE_MODELS);

  const login = () => setIsAuthenticated(true);
  const logout = () => {
    setIsAuthenticated(false);
    setIsOnboarded(false);
  };
  const completeOnboarding = () => setIsOnboarded(true);

  const updateProfile = (updates: Partial<UserProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...updates }));
  };

  const toggleSavedOpportunity = (id: number) => {
    setSavedOpportunities((prev) =>
      prev.includes(id) ? prev.filter((oppId) => oppId !== id) : [...prev, id]
    );
  };

  const toggleCompletedGuide = (id: string) => {
    setCompletedGuides((prev) =>
      prev.includes(id) ? prev.filter((guideId) => guideId !== id) : [...prev, id]
    );
  };

  const toggleSavedCulture = (id: number) => {
    setSavedCulture((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const toggleSavedEmotional = (id: number) => {
    setSavedEmotional((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        isOnboarded,
        login,
        logout,
        completeOnboarding,
        userProfile,
        updateProfile,
        savedOpportunities,
        toggleSavedOpportunity,
        completedGuides,
        toggleCompletedGuide,
        savedCulture,
        toggleSavedCulture,
        savedEmotional,
        toggleSavedEmotional,
        globalOpportunities,
        setGlobalOpportunities,
        globalCulture,
        setGlobalCulture,
        globalEmotional,
        setGlobalEmotional,
        globalRoleModels,
        setGlobalRoleModels,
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
