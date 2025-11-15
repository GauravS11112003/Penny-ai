/**
 * Floating Widget - Non-intrusive, Grammarly/Simplify-style interface
 */

import { useState, useRef, useEffect } from 'react';
import { ChatInput } from './ChatInput';
import { ChatMessage } from './ChatMessage';
import { useChatStore } from '../store/chatStore';
import { useSettingsStore } from '../store/settingsStore';
import { useToast } from '../hooks/useToast';
import { askAI } from '../lib/aiProvider';
import { parseAllowlist, enforceAllowlist } from '../lib/allowlist';
import { validateResult } from '../lib/schema';
import { rerank, addQualityTiers } from '../lib/ranker';
import { Minimize2, Trash2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface FloatingWidgetProps {
    initialPosition?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
}

export function FloatingWidget({ initialPosition = 'bottom-right' }: FloatingWidgetProps) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [position] = useState(initialPosition);
    const chatAreaRef = useRef<HTMLDivElement>(null);

    const settings = useSettingsStore((state) => state.settings);
    const messages = useChatStore((state) => state.messages);
    const isProcessing = useChatStore((state) => state.isProcessing);
    const addMessage = useChatStore((state) => state.addMessage);
    const removeMessage = useChatStore((state) => state.removeMessage);
    const setProcessing = useChatStore((state) => state.setProcessing);
    const clearChat = useChatStore((state) => state.clearChat);

    const { showToast } = useToast();

    // Auto-scroll to bottom when messages change
    useEffect(() => {
        if (chatAreaRef.current) {
            chatAreaRef.current.scrollTop = chatAreaRef.current.scrollHeight;
        }
    }, [messages]);

    const getPositionClasses = () => {
        switch (position) {
            case 'bottom-right':
                return 'bottom-6 right-6';
            case 'bottom-left':
                return 'bottom-6 left-6';
            case 'top-right':
                return 'top-6 right-6';
            case 'top-left':
                return 'top-6 left-6';
            default:
                return 'bottom-6 right-6';
        }
    };

    const handleSubmit = async (query: string) => {
        if (!settings || isProcessing) return;

        addMessage('user', query);
        const thinkingId = addMessage('assistant', 'Analyzing your request...');
        setProcessing(true);

        try {
            const allowlist = parseAllowlist(settings.allowlist);
            const result = await askAI({
                provider: settings.provider,
                query,
                allowlist,
                apiKey: settings.apiKey,
                model: settings.model,
                currency: settings.currency,
            });

            removeMessage(thinkingId);

            if (!result.ok) {
                addMessage('assistant', `I encountered an error: ${result.error}`);
                showToast(result.error || 'Request failed', 'error');
                return;
            }

            const validation = validateResult(result.data);
            if (!validation.valid) {
                addMessage('assistant', 'I received an invalid response. Please try again.');
                showToast('Invalid response format', 'error');
                return;
            }

            const { filtered } = enforceAllowlist(result.data!.choices, allowlist);

            if (filtered.length === 0) {
                addMessage('assistant', 'No products found from your trusted stores.');
                showToast('No results from allowed stores', 'error');
                return;
            }

            const reranked = rerank(filtered);
            const withTiers = addQualityTiers(reranked);

            addMessage('assistant', '', {
                products: withTiers,
                metadata: { ...result.data!, choices: withTiers },
            });
        } catch (error: any) {
            removeMessage(thinkingId);
            addMessage('assistant', `An unexpected error occurred: ${error.message}`);
            showToast('Request failed', 'error');
        } finally {
            setProcessing(false);
        }
    };

    // Minimized state - clean, non-intrusive button
    if (!isExpanded) {
        return (
            <button
                onClick={() => setIsExpanded(true)}
                className={cn(
                    "floating-widget minimized",
                    "shadow-xl hover:shadow-2xl",
                    "bg-primary text-primary-foreground",
                    "transition-all duration-300",
                    "group",
                    getPositionClasses()
                )}
                title="Open penny.ai"
            >
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform group-hover:scale-110"
                >
                    <line x1="12" y1="2" x2="12" y2="22" />
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
            </button>
        );
    }

    // Expanded state - clean, professional chat interface
    return (
        <div
            className={cn(
                "floating-widget expanded",
                "flex flex-col",
                "shadow-2xl",
                getPositionClasses()
            )}
            style={{ height: '600px' }}
        >
            {/* Header */}
            <div className="flex-shrink-0 app-header flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
                        <svg
                            width="16"
                            height="16"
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
                        <h3 className="text-sm font-semibold">penny.ai</h3>
                    </div>
                </div>
                <div className="flex items-center gap-1">
                    <button
                        onClick={clearChat}
                        className="btn btn-ghost btn-icon btn-sm"
                        title="Clear chat"
                    >
                        <Trash2 className="h-4 w-4" />
                    </button>
                    <button
                        onClick={() => setIsExpanded(false)}
                        className="btn btn-ghost btn-icon btn-sm"
                        title="Minimize"
                    >
                        <Minimize2 className="h-4 w-4" />
                    </button>
                </div>
            </div>

            {/* Chat Area */}
            <div
                ref={chatAreaRef}
                className="flex-1 overflow-y-auto custom-scrollbar p-4 bg-background"
            >
                {messages.length === 0 ? (
                    <div className="flex items-center justify-center h-full">
                        <div className="text-center space-y-3 max-w-xs">
                            <div className="flex justify-center">
                                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary-50">
                                    <svg
                                        width="24"
                                        height="24"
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
                            <p className="text-sm text-muted-foreground">
                                What are you shopping for?
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {messages.map((message) => (
                            <ChatMessage key={message.id} message={message} />
                        ))}
                        {isProcessing && messages[messages.length - 1]?.role !== 'assistant' && (
                            <ChatMessage
                                message={{
                                    id: 'loading',
                                    role: 'assistant',
                                    content: '',
                                    timestamp: new Date(),
                                }}
                                isLoading
                            />
                        )}
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div className="flex-shrink-0 border-t p-3 bg-background">
                <ChatInput
                    onSubmit={handleSubmit}
                    disabled={isProcessing}
                    placeholder="Ask about products..."
                />
            </div>
        </div>
    );
}
