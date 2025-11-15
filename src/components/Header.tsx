/**
 * Header component for popup
 */

import { Settings } from 'lucide-react';
import { cn } from '../lib/utils';

interface HeaderProps {
    onSettingsClick: () => void;
}

export function Header({ onSettingsClick }: HeaderProps) {
    return (
        <header className="app-header flex items-center justify-between">
            <div className="flex items-center gap-3">
                {/* Logo matching the penny.ai brand */}
                <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary-500">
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
                    <div>
                        <h1 className="text-lg font-semibold tracking-tight">penny.ai</h1>
                        <p className="text-xs text-muted-foreground">Smart Shopping Assistant</p>
                    </div>
                </div>
            </div>
            <button
                onClick={onSettingsClick}
                className={cn(
                    "btn btn-ghost btn-icon",
                    "text-muted-foreground hover:text-foreground"
                )}
                title="Settings"
            >
                <Settings className="h-5 w-5" />
            </button>
        </header>
    );
}
