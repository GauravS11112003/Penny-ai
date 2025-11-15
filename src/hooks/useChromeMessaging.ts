/**
 * Custom hooks for Chrome runtime messaging
 * Supports both extension and web app contexts
 */

import { useCallback, useEffect } from 'react';
import type { AgentPayload, ApiResponse } from '../lib/types';

interface OpenProductMessage {
    type: 'openProduct';
    url: string;
}

interface AddToCartMessage {
    type: 'addToCart';
    productUrl: string;
}

interface TriggerAgentMessage {
    type: 'triggerAgent';
    agentType: 'content-script' | 'webhook';
    webhookUrl?: string;
    payload: AgentPayload;
}

type ChromeMessage = OpenProductMessage | AddToCartMessage | TriggerAgentMessage;

// Detect if we're in a Chrome extension context
const isExtension = typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.sendMessage;

/**
 * Hook to send messages to the background script (extension) or perform actions directly (web)
 */
export function useChromeMessaging() {
    const sendMessage = useCallback(
        <T = any>(message: ChromeMessage): Promise<ApiResponse<T>> => {
            if (!isExtension) {
                // Web app fallback
                return Promise.resolve({
                    ok: false,
                    error: 'Not available in web app',
                });
            }

            return new Promise((resolve) => {
                chrome.runtime.sendMessage(message, (response) => {
                    if (chrome.runtime.lastError) {
                        resolve({
                            ok: false,
                            error: chrome.runtime.lastError.message,
                        });
                    } else {
                        resolve(response || { ok: false, error: 'No response from background' });
                    }
                });
            });
        },
        []
    );

    const openProduct = useCallback(
        async (url: string): Promise<ApiResponse> => {
            if (isExtension) {
                return sendMessage({ type: 'openProduct', url });
            } else {
                // Web app: open directly in new tab
                try {
                    window.open(url, '_blank', 'noopener,noreferrer');
                    return { ok: true };
                } catch (error: any) {
                    return { ok: false, error: error.message };
                }
            }
        },
        [sendMessage]
    );

    const addToCart = useCallback(
        async (productUrl: string): Promise<ApiResponse> => {
            if (isExtension) {
                return sendMessage({ type: 'addToCart', productUrl });
            } else {
                // Web app: just open the product page
                try {
                    window.open(productUrl, '_blank', 'noopener,noreferrer');
                    return {
                        ok: false,
                        error: 'Auto add-to-cart only works in the extension. Product opened in new tab.'
                    };
                } catch (error: any) {
                    return { ok: false, error: error.message };
                }
            }
        },
        [sendMessage]
    );

    const triggerAgent = useCallback(
        async (
            agentType: 'content-script' | 'webhook',
            payload: AgentPayload,
            webhookUrl?: string
        ): Promise<ApiResponse> => {
            if (agentType === 'webhook' && webhookUrl) {
                // Webhook works in both extension and web
                try {
                    const response = await fetch(webhookUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload),
                    });

                    if (response.ok) {
                        return { ok: true };
                    } else {
                        return { ok: false, error: `Webhook returned ${response.status}` };
                    }
                } catch (error: any) {
                    return { ok: false, error: error.message };
                }
            }

            if (isExtension) {
                return sendMessage({
                    type: 'triggerAgent',
                    agentType,
                    webhookUrl,
                    payload,
                });
            } else {
                return { ok: false, error: 'Agent not available in web app' };
            }
        },
        [sendMessage]
    );

    return {
        sendMessage,
        openProduct,
        addToCart,
        triggerAgent,
    };
}

/**
 * Hook to listen for messages from content scripts or background (extension only)
 */
export function useChromeMessageListener<T = any>(
    callback: (message: T, sender: chrome.runtime.MessageSender) => void | Promise<void>
) {
    useEffect(() => {
        if (!isExtension) return;

        const listener = (
            message: T,
            sender: chrome.runtime.MessageSender,
            sendResponse: (response?: any) => void
        ) => {
            const result = callback(message, sender);

            // Handle async callbacks
            if (result instanceof Promise) {
                result.then(() => sendResponse({ ok: true })).catch(() => sendResponse({ ok: false }));
                return true; // Keep channel open for async response
            }

            return false;
        };

        chrome.runtime.onMessage.addListener(listener);

        return () => {
            chrome.runtime.onMessage.removeListener(listener);
        };
    }, [callback]);
}
