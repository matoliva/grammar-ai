// Chrome AI Built-in APIs Types and Utilities

// Language Detection API Types
interface LanguageDetectionAPI {
  detect(text: string): Promise<{ detectedLanguage: string; confidence: number }[]>;
}

// Translator API Types
interface TranslatorAPI {
  createTranslator(options: {
    sourceLanguage: string;
    targetLanguage: string;
  }): Promise<Translator>;
}

interface Translator {
  translate(text: string): Promise<string>;
  translateStreaming(text: string): ReadableStream<string>;
  destroy(): void;
}

// Extend the global window interface
declare global {
  interface Window {
    ai?: {
      languageDetector?: {
        create(): Promise<LanguageDetectionAPI>;
      };
      translator?: TranslatorAPI;
    };
  }
}

// Check if Chrome AI APIs are available
export function isChromeAIAvailable(): boolean {
  return typeof window !== 'undefined' && 
         'ai' in window && 
         window.ai !== undefined;
}

// Check if Language Detection API is available
export function isLanguageDetectionAvailable(): boolean {
  return isChromeAIAvailable() && 
         window.ai?.languageDetector !== undefined;
}

// Check if Translator API is available
export function isTranslatorAvailable(): boolean {
  return isChromeAIAvailable() && 
         window.ai?.translator !== undefined;
}

// Create a language detector
export async function createLanguageDetector(): Promise<LanguageDetectionAPI | null> {
  if (!isLanguageDetectionAvailable()) {
    return null;
  }
  
  try {
    return await window.ai!.languageDetector!.create();
  } catch (error) {
    console.error('Failed to create language detector:', error);
    return null;
  }
}

// Detect language from text
export async function detectLanguage(text: string): Promise<string | null> {
  if (!text.trim()) return null;
  
  const detector = await createLanguageDetector();
  if (!detector) return null;
  
  try {
    const results = await detector.detect(text);
    if (results.length > 0) {
      return results[0].detectedLanguage;
    }
    return null;
  } catch (error) {
    console.error('Language detection failed:', error);
    return null;
  }
}

// Create a translator
export async function createTranslator(
  sourceLanguage: string,
  targetLanguage: string
): Promise<Translator | null> {
  if (!isTranslatorAvailable()) {
    return null;
  }
  
  try {
    return await window.ai!.translator!.createTranslator({
      sourceLanguage,
      targetLanguage,
    });
  } catch (error) {
    console.error('Failed to create translator:', error);
    return null;
  }
}

// Translate text
export async function translateText(
  text: string,
  sourceLanguage: string,
  targetLanguage: string
): Promise<string | null> {
  if (!text.trim()) return null;
  
  const translator = await createTranslator(sourceLanguage, targetLanguage);
  if (!translator) return null;
  
  try {
    const result = await translator.translate(text);
    translator.destroy();
    return result;
  } catch (error) {
    console.error('Translation failed:', error);
    translator.destroy();
    return null;
  }
}

// Translate text with streaming
export async function translateTextStreaming(
  text: string,
  sourceLanguage: string,
  targetLanguage: string,
  onChunk: (chunk: string) => void,
  onComplete: () => void,
  onError: (error: string) => void
): Promise<void> {
  if (!text.trim()) {
    onError('No text to translate');
    return;
  }
  
  const translator = await createTranslator(sourceLanguage, targetLanguage);
  if (!translator) {
    onError('Translation API not available');
    return;
  }
  
  try {
    const stream = translator.translateStreaming(text);
    const reader = stream.getReader();
    
    let accumulatedText = '';
    
    while (true) {
      const { done, value } = await reader.read();
      
      if (done) {
        break;
      }
      
      accumulatedText += value;
      onChunk(accumulatedText);
    }
    
    onComplete();
    translator.destroy();
  } catch (error) {
    console.error('Streaming translation failed:', error);
    onError(error instanceof Error ? error.message : 'Translation failed');
    translator.destroy();
  }
}

// Language codes mapping
export const LANGUAGE_CODES = {
  en: 'English',
  es: 'Spanish',
  // Add more languages as needed
} as const;

export type LanguageCode = keyof typeof LANGUAGE_CODES;

// Get language name from code
export function getLanguageName(code: string): string {
  return LANGUAGE_CODES[code as LanguageCode] || code;
}