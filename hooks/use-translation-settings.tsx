"use client";

import { useState, createContext, useContext, ReactNode } from "react";

interface TranslationSettingsContextType {
  targetLanguage: string;
  setTargetLanguage: (language: string) => void;
  detectedLanguage: string | null;
  setDetectedLanguage: (language: string | null) => void;
}

const TranslationSettingsContext = createContext<TranslationSettingsContextType | undefined>(undefined);

export function TranslationSettingsProvider({ children }: { children: ReactNode }) {
  const [targetLanguage, setTargetLanguage] = useState("es");
  const [detectedLanguage, setDetectedLanguage] = useState<string | null>(null);

  return (
    <TranslationSettingsContext.Provider
      value={{
        targetLanguage,
        setTargetLanguage,
        detectedLanguage,
        setDetectedLanguage,
      }}
    >
      {children}
    </TranslationSettingsContext.Provider>
  );
}

export function useTranslationSettings() {
  const context = useContext(TranslationSettingsContext);
  if (context === undefined) {
    throw new Error("useTranslationSettings must be used within a TranslationSettingsProvider");
  }
  return context;
}