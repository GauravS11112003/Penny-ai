/**
 * Storage utilities for managing settings
 * Supports both Chrome extension storage and localStorage for web app
 */

import type { Settings } from './types';

export const DEFAULTS: Settings = {
    provider: 'openai',
    apiKey: '',
    model: 'gpt-4o',
    allowlist: 'amazon.com,target.com,bestbuy.com,walmart.com',
    agentType: 'content-script',
    agentWebhook: '',
    currency: 'USD',
};

// Detect if we're in a Chrome extension context
const isExtension = typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync;
const STORAGE_KEY = 'penny-ai-settings';

/**
 * Get all settings from storage
 */
export async function getSettings(): Promise<Settings> {
    if (isExtension) {
        return new Promise((resolve) => {
            chrome.storage.sync.get(DEFAULTS, (items) => {
                resolve(items as Settings);
            });
        });
    } else {
        // Web app: use localStorage
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                return { ...DEFAULTS, ...parsed };
            }
        } catch (error) {
            console.error('Failed to load settings from localStorage:', error);
        }
        return DEFAULTS;
    }
}

/**
 * Save settings to storage
 */
export async function saveSettings(settings: Partial<Settings>): Promise<void> {
    if (isExtension) {
        return new Promise((resolve) => {
            chrome.storage.sync.set(settings, () => {
                resolve();
            });
        });
    } else {
        // Web app: use localStorage
        try {
            const current = await getSettings();
            const updated = { ...current, ...settings };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch (error) {
            console.error('Failed to save settings to localStorage:', error);
            throw error;
        }
    }
}

/**
 * Get a single setting
 */
export async function getSetting<K extends keyof Settings>(
    key: K
): Promise<Settings[K]> {
    const settings = await getSettings();
    return settings[key];
}

/**
 * Save a single setting
 */
export async function saveSetting<K extends keyof Settings>(
    key: K,
    value: Settings[K]
): Promise<void> {
    return saveSettings({ [key]: value } as Partial<Settings>);
}

/**
 * Clear all settings
 */
export async function clearSettings(): Promise<void> {
    if (isExtension) {
        return new Promise((resolve) => {
            chrome.storage.sync.clear(() => {
                resolve();
            });
        });
    } else {
        // Web app: clear localStorage
        localStorage.removeItem(STORAGE_KEY);
    }
}
