"use client";

import { useState, useCallback } from "react";
import { 
  detectLanguage, 
  translateTextStreaming, 
  isChromeAIAvailable,
  isLanguageDetectionAvailable,
  isTranslatorAvailable,
  getLanguageName
} from "@/lib/ai/chrome-ai";
import { useTranslationSettings } from "./use-translation-settings";

export function useTranslation() {
  const { targetLanguage, detectedLanguage, setDetectedLanguage } = useTranslationSettings();
  const [translatedText, setTranslatedText] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const translateText = useCallback(async (inputText: string) => {
    if (!inputText.trim()) {
      setError("Please enter text to translate");
      return;
    }

    // Check if Chrome AI APIs are available
    if (!isChromeAIAvailable()) {
      setError("Chrome AI APIs are not available. Please use Chrome browser with AI features enabled.");
      return;
    }

    if (!isLanguageDetectionAvailable()) {
      setError("Language detection API is not available.");
      return;
    }

    if (!isTranslatorAvailable()) {
      setError("Translation API is not available.");
      return;
    }

    setError(null);
    setTranslatedText("");
    setIsDetecting(true);

    try {
      // Detect source language
      const sourceLanguage = await detectLanguage(inputText);
      
      if (!sourceLanguage) {
        setError("Could not detect the source language. Please try again.");
        setIsDetecting(false);
        return;
      }

      const sourceLangName = getLanguageName(sourceLanguage);
      setDetectedLanguage(sourceLangName);
      setIsDetecting(false);

      // Check if source and target are the same
      if (sourceLanguage === targetLanguage) {
        setError(`Source and target languages are the same (${sourceLangName}). Please select a different target language.`);
        return;
      }

      setIsTranslating(true);

      // Start streaming translation
      await translateTextStreaming(
        inputText,
        sourceLanguage,
        targetLanguage,
        (chunk: string) => {
          setTranslatedText(chunk);
        },
        () => {
          setIsTranslating(false);
        },
        (errorMessage: string) => {
          setError(errorMessage);
          setIsTranslating(false);
        }
      );

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unexpected error occurred";
      setError(errorMessage);
      setIsDetecting(false);
      setIsTranslating(false);
    }
  }, [targetLanguage, setDetectedLanguage]);

  const reset = useCallback(() => {
    setTranslatedText("");
    setError(null);
    setDetectedLanguage(null);
    setIsTranslating(false);
    setIsDetecting(false);
  }, [setDetectedLanguage]);

  return {
    translatedText,
    detectedLanguage,
    targetLanguage,
    isTranslating,
    isDetecting,
    error,
    translateText,
    reset,
  };
}