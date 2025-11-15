/**
 * Settings Page - Web version reusing OptionsApp logic
 */

import { Home, ArrowLeft } from 'lucide-react';
import { OptionsApp } from '../../options/OptionsApp';

interface SettingsPageProps {
    onNavigate: (page: 'landing' | 'chat' | 'settings') => void;
}

export function SettingsPage({ onNavigate }: SettingsPageProps) {
    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
                <div className="max-w-4xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={() => onNavigate('landing')}
                            className="flex items-center gap-2"
                        >
                            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
                                <svg
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="text-white"
                                >
                                    <line x1="12" y1="2" x2="12" y2="22" />
                                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                                </svg>
                            </div>
                            <span className="text-lg font-semibold">penny.ai</span>
                        </button>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => onNavigate('chat')}
                                className="btn btn-ghost btn-sm gap-2"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                Back to Chat
                            </button>
                            <button
                                onClick={() => onNavigate('landing')}
                                className="btn btn-ghost btn-icon"
                                title="Home"
                            >
                                <Home className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Reuse OptionsApp component */}
            <div className="pb-8">
                <OptionsApp />
            </div>
        </div>
    );
}

