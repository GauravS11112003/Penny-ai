/**
 * Empty state component for chat - professional welcome screen
 */

import { Sparkles, Zap, Target } from 'lucide-react';

export function EmptyState() {
    return (
        <div className="empty-state min-h-[400px]">
            <div className="max-w-md space-y-6">
                {/* Icon */}
                <div className="flex justify-center">
                    <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-50 border border-primary-200">
                        <svg
                            width="32"
                            height="32"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-primary-600"
                        >
                            <line x1="12" y1="2" x2="12" y2="22" />
                            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                        </svg>
                    </div>
                </div>

                {/* Title and description */}
                <div className="space-y-2">
                    <h2 className="text-2xl font-semibold text-center">
                        Welcome to penny.ai
                    </h2>
                    <p className="text-center text-muted-foreground">
                        Your intelligent shopping companion. Get personalized product recommendations
                        from trusted stores at the best prices.
                    </p>
                </div>

                {/* Example query */}
                <div className="card p-4 bg-muted/50">
                    <div className="flex items-start gap-3">
                        <Sparkles className="h-5 w-5 text-primary-600 flex-shrink-0 mt-0.5" />
                        <div className="space-y-1">
                            <p className="text-xs font-medium text-muted-foreground">TRY ASKING</p>
                            <p className="text-sm font-medium">
                                "Budget wireless earbuds with good battery life"
                            </p>
                        </div>
                    </div>
                </div>

                {/* Features */}
                <div className="grid grid-cols-3 gap-3">
                    <div className="flex flex-col items-center gap-2 text-center">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-50">
                            <Sparkles className="h-5 w-5 text-primary-600" />
                        </div>
                        <span className="text-xs font-medium text-muted-foreground">AI Powered</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 text-center">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-50">
                            <Zap className="h-5 w-5 text-primary-600" />
                        </div>
                        <span className="text-xs font-medium text-muted-foreground">Lightning Fast</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 text-center">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary-50">
                            <Target className="h-5 w-5 text-primary-600" />
                        </div>
                        <span className="text-xs font-medium text-muted-foreground">Accurate</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
