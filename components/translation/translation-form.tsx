"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Languages, Loader2 } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";

export function TranslationForm() {
  const [inputText, setInputText] = useState("");
  const { 
    translatedText, 
    detectedLanguage, 
    targetLanguage,
    isTranslating, 
    isDetecting,
    error,
    translateText 
  } = useTranslation();

  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    await translateText(inputText);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Languages className="h-5 w-5" />
            Input Text
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="input-text">
              Text to translate
              {detectedLanguage && (
                <span className="text-muted-foreground ml-2">
                  (Detected: {detectedLanguage})
                </span>
              )}
            </Label>
            <Textarea
              id="input-text"
              placeholder="Enter text to translate..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="min-h-[200px] resize-none"
              disabled={isTranslating}
            />
          </div>
          
          <Button 
            onClick={handleTranslate}
            disabled={!inputText.trim() || isTranslating || isDetecting}
            className="w-full"
          >
            {isTranslating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Translating...
              </>
            ) : (
              <>
                <Languages className="mr-2 h-4 w-4" />
                Translate to {targetLanguage === "es" ? "Spanish" : "English"}
              </>
            )}
          </Button>

          {error && (
            <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">
              {error}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Translation Result</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="output-text">
              Translated text ({targetLanguage === "es" ? "Spanish" : "English"})
            </Label>
            <Textarea
              id="output-text"
              value={translatedText}
              placeholder="Translation will appear here..."
              className="min-h-[200px] resize-none"
              readOnly
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}