/**
 * Chat Page - Web version of the chat interface
 */

import { useEffect, useRef } from 'react';
import { Home, Loader2, Settings } from 'lucide-react';
import { Sidebar } from '../../components/Sidebar';
import { EmptyState } from '../../components/EmptyState';
import { ChatMessage } from '../../components/ChatMessage';
import { ChatInput } from '../../components/ChatInput';
import { ToastContainer } from '../../components/Toast';
import { useSettingsStore } from '../../store/settingsStore';
import { useChatStore } from '../../store/chatStore';
import { useUIStore } from '../../store/uiStore';
import { useToast } from '../../hooks/useToast';
import { askAI } from '../../lib/aiProvider';
import { parseAllowlist, enforceAllowlist } from '../../lib/allowlist';
import { validateResult } from '../../lib/schema';
import { rerank, addQualityTiers } from '../../lib/ranker';
import { cn } from '../../lib/utils';

interface ChatPageProps {
    onNavigate: (page: 'landing' | 'chat' | 'settings') => void;
}

export function ChatPage({ onNavigate }: ChatPageProps) {
    const settings = useSettingsStore((state) => state.settings);
    const loading = useSettingsStore((state) => state.loading);

    const messages = useChatStore((state) => state.messages);
    const isProcessing = useChatStore((state) => state.isProcessing);
    const addMessage = useChatStore((state) => state.addMessage);
    const setProcessing = useChatStore((state) => state.setProcessing);
    const clearChat = useChatStore((state) => state.clearChat);

    const sidebarOpen = useUIStore((state) => state.sidebarOpen);
    const toggleSidebar = useUIStore((state) => state.toggleSidebar);

    const { showToast } = useToast();
    const chatThreadRef = useRef<HTMLDivElement>(null);
    const userHasScrolledRef = useRef(false);
    const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout>>();

    // ChatGPT-style: Detect if user manually scrolled up
    useEffect(() => {
        const chatDiv = chatThreadRef.current;
        if (!chatDiv) return;

        const handleScroll = () => {
            if (!chatDiv) return;

            const { scrollTop, scrollHeight, clientHeight } = chatDiv;
            const distanceFromBottom = scrollHeight - scrollTop - clientHeight;

            // If user is more than 50px from bottom, they've scrolled up
            userHasScrolledRef.current = distanceFromBottom > 50;

            // Clear any pending auto-scroll timeout when user scrolls
            if (scrollTimeoutRef.current) {
                clearTimeout(scrollTimeoutRef.current);
            }
        };

        chatDiv.addEventListener('scroll', handleScroll);
        return () => chatDiv.removeEventListener('scroll', handleScroll);
    }, []);

    // ChatGPT-style: Continuous auto-scroll that follows content as it appears
    useEffect(() => {
        const chatDiv = chatThreadRef.current;
        if (!chatDiv) return;

        const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
            if (!chatDiv || userHasScrolledRef.current) return;

            chatDiv.scrollTo({
                top: chatDiv.scrollHeight,
                behavior
            });
        };

        // Initial scroll when new message arrives
        scrollToBottom('auto');

        // Reset user scroll flag on new messages (they're engaging with new content)
        userHasScrolledRef.current = false;

        // MutationObserver: Continuously follow content as it grows
        const observer = new MutationObserver(() => {
            // Instantly scroll to bottom as content appears (no delay)
            scrollToBottom('smooth');
        });

        observer.observe(chatDiv, {
            childList: true,
            subtree: true,
            attributes: true,
            characterData: true
        });

        return () => observer.disconnect();
    }, [messages, isProcessing]);

    const handleNewChat = () => {
        if (messages.length > 0) {
            const confirmed = confirm('Start a new chat? Current conversation will be cleared.');
            if (confirmed) {
                clearChat();
            }
        }
    };

    const handleSubmit = async (query: string) => {
        if (!settings || isProcessing) return;

        // Check if settings are configured
        if (!settings.apiKey || !settings.allowlist) {
            showToast('Please configure your settings first', 'warning');
            onNavigate('settings');
            return;
        }

        // Add user message
        addMessage('user', query);

        // Set processing state to show dynamic loader
        setProcessing(true);

        try {
            // Parse allowlist
            const allowlist = parseAllowlist(settings.allowlist);

            // Call AI provider
            const result = await askAI({
                provider: settings.provider,
                query,
                allowlist,
                apiKey: settings.apiKey,
                model: settings.model,
                currency: settings.currency,
            });

            if (!result.ok) {
                addMessage('assistant', `I encountered an error: ${result.error}`);
                showToast(result.error || 'Request failed', 'error');
                return;
            }

            // Validate result
            const validation = validateResult(result.data);
            if (!validation.valid) {
                console.error('Validation errors:', validation.errors);
                console.error('Raw response:', result.data);
                addMessage(
                    'assistant',
                    `I received an invalid response. Please try again. (${validation.errors[0]})`
                );
                showToast('Invalid response format', 'error');
                return;
            }

            const queryType = result.data!.query_type;

            // PROJECT MODE - Handle categorized items
            if (queryType === 'project' && result.data!.project_categories) {
                // Process each category's items through allowlist
                const processedCategories = result.data!.project_categories.map(category => {
                    const { filtered } = enforceAllowlist(category.items, allowlist);
                    return {
                        ...category,
                        items: filtered,
                    };
                }).filter(category => category.items.length > 0);

                if (processedCategories.length === 0) {
                    addMessage(
                        'assistant',
                        'No products found from your trusted stores for this project. Please update your allowlist in Settings.'
                    );
                    showToast('No results from allowed stores', 'error');
                    return;
                }

                // Add project results message
                addMessage('assistant', '', {
                    products: [],
                    metadata: {
                        ...result.data!,
                        project_categories: processedCategories,
                    },
                });
                return;
            }

            // SINGLE PRODUCT or SHOPPING LIST MODE - Handle regular choices
            const { filtered } = enforceAllowlist(result.data!.choices || [], allowlist);

            if (filtered.length === 0) {
                addMessage(
                    'assistant',
                    'No products found from your trusted stores. Please update your allowlist in Settings.'
                );
                showToast('No results from allowed stores', 'error');
                return;
            }

            // Rerank and add tiers
            const reranked = rerank(filtered);
            const withTiers = addQualityTiers(reranked);

            // Add product results message
            addMessage('assistant', '', {
                products: withTiers,
                metadata: {
                    ...result.data!,
                    choices: withTiers,
                },
            });
        } catch (error: any) {
            addMessage('assistant', `An unexpected error occurred: ${error.message}`);
            showToast('Request failed', 'error');
            console.error(error);
        } finally {
            setProcessing(false);
        }
    };

    // Check if setup is complete
    const isSetupComplete = settings && settings.apiKey && settings.allowlist;

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <div className="text-sm text-muted-foreground">Loading penny.ai...</div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex bg-background">
            <Sidebar
                isOpen={sidebarOpen}
                onToggle={toggleSidebar}
                onNewChat={handleNewChat}
                onOpenSettings={() => onNavigate('settings')}
                onClearChat={clearChat}
                hasMessages={messages.length > 0}
            />

            {/* Main Content */}
            <div className={cn(
                "flex-1 flex flex-col transition-all duration-300",
                sidebarOpen ? "ml-64" : "ml-16"
            )}>
                {/* Header */}
                <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
                    <div className="max-w-5xl mx-auto px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                            <button
                                onClick={() => onNavigate('landing')}
                                className="btn btn-ghost btn-icon"
                                title="Home"
                            >
                                <Home className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </header>

                <div className="flex-1 flex flex-col max-w-5xl w-full mx-auto">
                    {/* Setup Notice */}
                    {!isSetupComplete && (
                        <div className="flex items-center justify-center flex-1 p-8">
                            <div className="card p-8 max-w-md text-center space-y-4">
                                <div className="flex justify-center">
                                    <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-muted">
                                        <Settings className="h-8 w-8 text-muted-foreground" />
                                    </div>
                                </div>
                                <h2 className="text-2xl font-semibold">Setup Required</h2>
                                <p className="text-muted-foreground">
                                    Configure your AI provider and trusted stores to start shopping smarter.
                                </p>
                                <button
                                    onClick={() => onNavigate('settings')}
                                    className="btn btn-primary gap-2"
                                >
                                    <Settings className="h-4 w-4" />
                                    Go to Settings
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Chat Thread */}
                    {isSetupComplete && (
                        <>
                            <div
                                ref={chatThreadRef}
                                className="flex-1 overflow-y-auto custom-scrollbar px-6 py-8"
                            >
                                {messages.length === 0 ? (
                                    <EmptyState />
                                ) : (
                                    <div className="space-y-4 max-w-full">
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
                            <div className="border-t bg-background px-6 py-6">
                                <ChatInput onSubmit={handleSubmit} disabled={isProcessing} />
                            </div>
                        </>
                    )}
                </div>

                <ToastContainer />
            </div>
        </div>
    );
}

