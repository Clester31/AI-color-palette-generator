"use client";

import {
  createContext,
  useContext,
  ReactNode,
  useState,
  useEffect,
} from "react";

interface ContextType {
  theme: "light" | "dark";
  setTheme: (newTheme: "light" | "dark") => void;
  previousPrompts: PreviousPromptInterface[];
  addPrompt: (promptTitle: string, promptPalettes: typeof palettesType) => void;
  clearPrompts: () => void;
}

export const palettesType: Array<{
  name: string;
  colors: string[];
  description: string;
}> = [];

export interface PreviousPromptInterface {
  id: string;
  title: string;
  palettes: typeof palettesType;
}

const AppContext = createContext<ContextType | undefined>(undefined);

export const UseAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useMyContext must be used within a MyContextProvider");
  }
  return context;
};

const STORAGE_KEY = "prevprompts";

interface AppContextProviderProps {
  children: ReactNode;
}

export const AppContextProvider = ({ children }: AppContextProviderProps) => {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [previousPrompts, setPreviousPrompts] = useState<
    PreviousPromptInterface[]
  >([]);
  const [prevPromptDisplay, showPrevPromptDisplay] = useState<boolean>(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setPreviousPrompts(parsed);
      }
    } catch (error) {
      console.error("Error loading prompts", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(previousPrompts));
    } catch (error) {
      console.error("Error saving prompts", error);
    }
  }, [previousPrompts]);

  const addPrompt = (
    promptTitle: string,
    promptPalettes: typeof palettesType
  ) => {
    const newPrompt: PreviousPromptInterface = {
      id: Date.now().toString(),
      title: promptTitle,
      palettes: promptPalettes,
    };

    setPreviousPrompts((prev) => {
      const updated = [newPrompt, ...prev];
      return updated;
    });
  };

  const clearPrompts = () => {
    setPreviousPrompts([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  const contextValue: ContextType = {
    theme,
    setTheme,
    previousPrompts,
    addPrompt,
    clearPrompts,
  };

  return (
    <AppContext.Provider value={contextValue}>{children}</AppContext.Provider>
  );
};
