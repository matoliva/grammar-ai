"use client";

import { TranslationForm } from "@/components/translation/translation-form";
import { SettingsPanel } from "@/components/translation/settings-panel";
import { TranslationSettingsProvider } from "@/hooks/use-translation-settings";

export default function TranslatePage() {
  return (
    <TranslationSettingsProvider>
      <div className="flex h-full">
        <div className="flex-1 p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight">Translate</h1>
              <p className="text-muted-foreground">
                Translate text between languages with AI-powered accuracy.
              </p>
            </div>
            <TranslationForm />
          </div>
        </div>
        <div className="w-80 border-l border-border">
          <SettingsPanel />
        </div>
      </div>
    </TranslationSettingsProvider>
  );
}