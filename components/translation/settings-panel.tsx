"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Settings, Languages, Globe } from "lucide-react";
import { useTranslationSettings } from "@/hooks/use-translation-settings";

export function SettingsPanel() {
  const { targetLanguage, setTargetLanguage, detectedLanguage } = useTranslationSettings();

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Settings className="h-5 w-5" />
          Translation Settings
        </h2>
        <p className="text-sm text-muted-foreground">
          Configure your translation preferences
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Globe className="h-4 w-4" />
            Language Detection
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <Label className="text-sm">Source Language</Label>
            <Badge variant="secondary" className="text-xs">
              {detectedLanguage ? (
                <span className="flex items-center gap-1">
                  <Languages className="h-3 w-3" />
                  {detectedLanguage}
                </span>
              ) : (
                "Auto-detect"
              )}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">
            The source language is automatically detected from your input text.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Languages className="h-4 w-4" />
            Target Language
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <Label htmlFor="target-language" className="text-sm">
              Translate to
            </Label>
            <Select value={targetLanguage} onValueChange={setTargetLanguage}>
              <SelectTrigger id="target-language">
                <SelectValue placeholder="Select target language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="es">
                  <div className="flex items-center gap-2">
                    🇪🇸 Spanish
                  </div>
                </SelectItem>
                <SelectItem value="en">
                  <div className="flex items-center gap-2">
                    🇺🇸 English
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
          <p className="text-xs text-muted-foreground">
            Choose the language you want to translate your text into.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">About Translation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="text-xs text-muted-foreground space-y-1">
            <p>• Powered by Chrome AI Built-in APIs</p>
            <p>• Real-time language detection</p>
            <p>• Streaming translation results</p>
            <p>• High accuracy translations</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}