/**
 * Zustand store for UI state
 */

import { create } from 'zustand';

export type ViewMode = 'chat' | 'history' | 'settings';

interface UIState {
    viewMode: ViewMode;
    sidebarOpen: boolean;
    compactMode: boolean;

    // Actions
    setViewMode: (mode: ViewMode) => void;
    toggleSidebar: () => void;
    setSidebarOpen: (open: boolean) => void;
    toggleCompactMode: () => void;
}

export const useUIStore = create<UIState>((set) => ({
    viewMode: 'chat',
    sidebarOpen: true, // Open by default
    compactMode: false,

    setViewMode: (mode) => set({ viewMode: mode }),

    toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

    setSidebarOpen: (open) => set({ sidebarOpen: open }),

    toggleCompactMode: () => set((state) => ({ compactMode: !state.compactMode })),
}));

