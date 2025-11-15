/**
 * Sidebar component - ChatGPT/Claude style with chat history
 */

import { useState } from 'react';
import {
    MessageSquarePlus,
    Settings,
    Trash2,
    Clock,
    ChevronLeft,
    ChevronRight,
    Sparkles
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
    isOpen: boolean;
    onToggle: () => void;
    onNewChat: () => void;
    onOpenSettings: () => void;
    onClearChat: () => void;
    hasMessages: boolean;
}

export function Sidebar({
    isOpen,
    onToggle,
    onNewChat,
    onOpenSettings,
    onClearChat,
    hasMessages
}: SidebarProps) {
    const [chatHistory] = useState<Array<{ id: string; title: string; timestamp: Date }>>([
        // Placeholder for future chat history feature
    ]);

    return (
        <>
            {/* Overlay for mobile */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/20 z-40 lg:hidden"
                    onClick={onToggle}
                />
            )}

            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed top-0 left-0 h-full bg-card border-r flex flex-col z-50 transition-all duration-300 ease-in-out",
                    isOpen ? "w-64" : "w-0 lg:w-16"
                )}
            >
                {/* Toggle Button */}
                <button
                    onClick={onToggle}
                    className={cn(
                        "absolute -right-3 top-6 w-6 h-6 rounded-full bg-primary text-white",
                        "flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors",
                        "hidden lg:flex"
                    )}
                >
                    {isOpen ? (
                        <ChevronLeft className="h-4 w-4" />
                    ) : (
                        <ChevronRight className="h-4 w-4" />
                    )}
                </button>

                {/* Sidebar Content */}
                <div className={cn(
                    "flex flex-col h-full overflow-hidden",
                    !isOpen && "lg:items-center"
                )}>
                    {/* Logo */}
                    <div className={cn(
                        "flex items-center gap-3 p-4 border-b",
                        !isOpen && "lg:justify-center lg:p-3"
                    )}>
                        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary flex-shrink-0">
                            <Sparkles className="h-5 w-5 text-white" />
                        </div>
                        {isOpen && (
                            <span className="text-lg font-semibold">penny.ai</span>
                        )}
                    </div>

                    {/* New Chat Button */}
                    <div className={cn(
                        "p-3",
                        !isOpen && "lg:px-2"
                    )}>
                        <button
                            onClick={onNewChat}
                            className={cn(
                                "btn btn-primary w-full gap-2 justify-center",
                                !isOpen && "lg:btn-icon"
                            )}
                            title="New Chat"
                        >
                            <MessageSquarePlus className="h-4 w-4" />
                            {isOpen && <span>New Chat</span>}
                        </button>
                    </div>

                    {/* Chat History */}
                    {isOpen && (
                        <div className="flex-1 overflow-y-auto custom-scrollbar px-3">
                            {chatHistory.length > 0 ? (
                                <div className="space-y-1">
                                    <div className="text-xs font-semibold text-muted-foreground px-2 py-2">
                                        Recent Chats
                                    </div>
                                    {chatHistory.map((chat) => (
                                        <button
                                            key={chat.id}
                                            className="w-full text-left px-3 py-2 rounded-lg hover:bg-accent transition-colors text-sm"
                                        >
                                            <div className="font-medium truncate">
                                                {chat.title}
                                            </div>
                                            <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                                                <Clock className="h-3 w-3" />
                                                {chat.timestamp.toLocaleDateString()}
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8 px-4 text-sm text-muted-foreground">
                                    <MessageSquarePlus className="h-8 w-8 mx-auto mb-2 opacity-50" />
                                    <p>No chat history yet</p>
                                    <p className="text-xs mt-1">Start a conversation to see it here</p>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Bottom Actions */}
                    <div className={cn(
                        "border-t p-3 space-y-2",
                        !isOpen && "lg:px-2"
                    )}>
                        {/* Clear Chat */}
                        {hasMessages && (
                            <button
                                onClick={onClearChat}
                                className={cn(
                                    "btn btn-ghost w-full gap-2 justify-start text-sm",
                                    !isOpen && "lg:btn-icon lg:justify-center"
                                )}
                                title="Clear Chat"
                            >
                                <Trash2 className="h-4 w-4" />
                                {isOpen && <span>Clear Chat</span>}
                            </button>
                        )}

                        {/* Settings */}
                        <button
                            onClick={onOpenSettings}
                            className={cn(
                                "btn btn-ghost w-full gap-2 justify-start text-sm",
                                !isOpen && "lg:btn-icon lg:justify-center"
                            )}
                            title="Settings"
                        >
                            <Settings className="h-4 w-4" />
                            {isOpen && <span>Settings</span>}
                        </button>
                    </div>
                </div>
            </aside>

            {/* Mobile Toggle Button (when sidebar is closed) */}
            {!isOpen && (
                <button
                    onClick={onToggle}
                    className="fixed top-4 left-4 z-30 lg:hidden btn btn-primary btn-icon"
                >
                    <ChevronRight className="h-4 w-4" />
                </button>
            )}
        </>
    );
}

