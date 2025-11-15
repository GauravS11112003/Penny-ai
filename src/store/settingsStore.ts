/**
 * Zustand store for settings management
 */

import { create } from 'zustand';
import type { Settings } from '../lib/types';
import { getSettings, saveSettings as saveToStorage } from '../lib/storage';

interface SettingsState {
    settings: Settings | null;
    loading: boolean;
    error: string | null;

    // Actions
    loadSettings: () => Promise<void>;
    updateSettings: (updates: Partial<Settings>) => Promise<void>;
    resetSettings: () => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
    settings: null,
    loading: false,
    error: null,

    loadSettings: async () => {
        set({ loading: true, error: null });
        try {
            const settings = await getSettings();
            set({ settings, loading: false });
        } catch (error: any) {
            set({ error: error.message, loading: false });
        }
    },

    updateSettings: async (updates: Partial<Settings>) => {
        const { settings } = get();
        if (!settings) return;

        const newSettings = { ...settings, ...updates };
        set({ settings: newSettings });

        try {
            await saveToStorage(updates);
        } catch (error: any) {
            set({ error: error.message });
            // Revert on error
            set({ settings });
        }
    },

    resetSettings: async () => {
        try {
            await chrome.storage.sync.clear();
            await get().loadSettings();
        } catch (error: any) {
            set({ error: error.message });
        }
    },
}));

// Initialize settings on store creation
useSettingsStore.getState().loadSettings();

