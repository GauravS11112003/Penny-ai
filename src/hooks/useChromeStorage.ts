/**
 * Custom hook for Chrome storage with reactive updates
 */

import { useState, useEffect, useCallback } from 'react';
import type { Settings } from '../lib/types';

/**
 * Hook to use Chrome storage with reactive updates
 */
export function useChromeStorage<K extends keyof Settings>(
    key: K,
    defaultValue: Settings[K]
): [Settings[K], (value: Settings[K]) => Promise<void>, boolean] {
    const [value, setValue] = useState<Settings[K]>(defaultValue);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Load initial value
        chrome.storage.sync.get([key], (result) => {
            if (result[key] !== undefined) {
                setValue(result[key]);
            }
            setLoading(false);
        });

        // Listen for changes
        const handleChange = (
            changes: { [key: string]: chrome.storage.StorageChange },
            areaName: string
        ) => {
            if (areaName === 'sync' && changes[key]) {
                setValue(changes[key].newValue);
            }
        };

        chrome.storage.onChanged.addListener(handleChange);

        return () => {
            chrome.storage.onChanged.removeListener(handleChange);
        };
    }, [key]);

    const updateValue = useCallback(
        async (newValue: Settings[K]) => {
            await chrome.storage.sync.set({ [key]: newValue });
            setValue(newValue);
        },
        [key]
    );

    return [value, updateValue, loading];
}

/**
 * Hook to use all settings from Chrome storage
 */
export function useSettings(): [
    Settings | null,
    (settings: Partial<Settings>) => Promise<void>,
    boolean
] {
    const [settings, setSettings] = useState<Settings | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Load initial settings
        const loadSettings = async () => {
            const { getSettings } = await import('../lib/storage');
            const result = await getSettings();
            setSettings(result);
            setLoading(false);
        };

        loadSettings();

        // Listen for changes
        const handleChange = () => {
            loadSettings();
        };

        chrome.storage.onChanged.addListener(handleChange);

        return () => {
            chrome.storage.onChanged.removeListener(handleChange);
        };
    }, []);

    const updateSettings = useCallback(async (newSettings: Partial<Settings>) => {
        await chrome.storage.sync.set(newSettings);
        setSettings((prev) => (prev ? { ...prev, ...newSettings } : null));
    }, []);

    return [settings, updateSettings, loading];
}

