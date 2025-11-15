/**
 * Main Popup Application Component - ChatGPT/Claude style interface
 */

import { useEffect, useRef } from 'react';
import { Sidebar } from '../components/Sidebar';
import { SetupNotice } from '../components/SetupNotice';
import { EmptyState } from '../components/EmptyState';
import { ChatMessage } from '../components/ChatMessage';
import { ChatInput } from '../components/ChatInput';
import { ToastContainer } from '../components/Toast';
import { useSettingsStore } from '../store/settingsStore';
import { useChatStore } from '../store/chatStore';
import { useUIStore } from '../store/uiStore';
import { useToast } from '../hooks/useToast';
import { askAI } from '../lib/aiProvider';
import { parseAllowlist, enforceAllowlist } from '../lib/allowlist';
import { validateResult } from '../lib/schema';
import { rerank, addQualityTiers } from '../lib/ranker';
import { Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

export function PopupApp() {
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

    const handleOpenSettings = () => {
        chrome.runtime.openOptionsPage();
    };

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
            <div className="w-[600px] h-[800px] flex items-center justify-center bg-background">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <div className="text-sm text-muted-foreground">Loading penny.ai...</div>
                </div>
            </div>
        );
    }

    if (!isSetupComplete) {
        return (
            <div className="w-[600px] h-[800px] flex bg-background">
                <Sidebar
                    isOpen={sidebarOpen}
                    onToggle={toggleSidebar}
                    onNewChat={handleNewChat}
                    onOpenSettings={handleOpenSettings}
                    onClearChat={clearChat}
                    hasMessages={messages.length > 0}
                />
                <div className={cn(
                    "flex flex-col flex-1 transition-all duration-300",
                    sidebarOpen ? "lg:ml-64" : "lg:ml-16"
                )}>
                    <div className="flex-1 overflow-hidden flex items-center justify-center">
                        <SetupNotice onOpenSettings={handleOpenSettings} />
                    </div>
                    <ToastContainer />
                </div>
            </div>
        );
    }

    return (
        <div className="w-[600px] h-[800px] flex bg-background">
            <Sidebar
                isOpen={sidebarOpen}
                onToggle={toggleSidebar}
                onNewChat={handleNewChat}
                onOpenSettings={handleOpenSettings}
                onClearChat={clearChat}
                hasMessages={messages.length > 0}
            />

            {/* Main Content */}
            <div className={cn(
                "flex flex-col flex-1 transition-all duration-300",
                sidebarOpen ? "lg:ml-64" : "lg:ml-16"
            )}>
                {/* Chat Thread */}
                <div
                    ref={chatThreadRef}
                    className="flex-1 overflow-y-auto custom-scrollbar px-6 py-4"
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
                <div className="border-t bg-background px-6 py-4">
                    <ChatInput onSubmit={handleSubmit} disabled={isProcessing} />
                </div>

                <ToastContainer />
            </div>
        </div>
    );
}
