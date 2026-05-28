import React, { createContext, useContext, useState, useEffect } from 'react';

interface SettingsContextType {
  showStories: boolean;
  setShowStories: (show: boolean) => void;
  activeStories: string[];
  setActiveStories: (stories: string[]) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [showStories, setShowStories] = useState(() => {
    const saved = localStorage.getItem('showStories');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [activeStories, setActiveStories] = useState<string[]>(() => {
    const saved = localStorage.getItem('activeStories');
    return saved !== null ? JSON.parse(saved) : ['trending', 'popular', 'featured', 'best'];
  });

  useEffect(() => {
    localStorage.setItem('showStories', JSON.stringify(showStories));
    localStorage.setItem('activeStories', JSON.stringify(activeStories));
  }, [showStories, activeStories]);

  return (
    <SettingsContext.Provider value={{ showStories, setShowStories, activeStories, setActiveStories }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
}
