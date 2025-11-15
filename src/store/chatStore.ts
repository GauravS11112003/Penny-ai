/**
 * Zustand store for chat/conversation state
 */

import { create } from 'zustand';
import type { GeminiResult, ProductChoice } from '../lib/types';

export type MessageRole = 'user' | 'assistant' | 'system';

export interface ChatMessage {
    id: string;
    role: MessageRole;
    content: string;
    timestamp: Date;
    products?: ProductChoice[];
    metadata?: GeminiResult;
}

interface ChatState {
    messages: ChatMessage[];
    isProcessing: boolean;
    currentQuery: string;

    // Actions
    addMessage: (role: MessageRole, content: string, metadata?: Partial<ChatMessage>) => string;
    removeMessage: (id: string) => void;
    updateMessage: (id: string, updates: Partial<ChatMessage>) => void;
    clearChat: () => void;
    setProcessing: (processing: boolean) => void;
    setCurrentQuery: (query: string) => void;
}

export const useChatStore = create<ChatState>((set) => ({
    messages: [],
    isProcessing: false,
    currentQuery: '',

    addMessage: (role, content, metadata = {}) => {
        const id = `msg-${Date.now()}-${Math.random()}`;
        const message: ChatMessage = {
            id,
            role,
            content,
            timestamp: new Date(),
            ...metadata,
        };

        set((state) => ({
            messages: [...state.messages, message],
        }));

        return id;
    },

    removeMessage: (id) => {
        set((state) => ({
            messages: state.messages.filter((m) => m.id !== id),
        }));
    },

    updateMessage: (id, updates) => {
        set((state) => ({
            messages: state.messages.map((m) =>
                m.id === id ? { ...m, ...updates } : m
            ),
        }));
    },

    clearChat: () => {
        set({ messages: [], isProcessing: false, currentQuery: '' });
    },

    setProcessing: (processing) => {
        set({ isProcessing: processing });
    },

    setCurrentQuery: (query) => {
        set({ currentQuery: query });
    },
}));

