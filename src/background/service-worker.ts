/**
 * ShopWhisper Background Service Worker
 * Handles message passing and agent triggering
 */

import { triggerAgent } from '../lib/agent';
import type { AgentPayload } from '../lib/types';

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

type Message = OpenProductMessage | AddToCartMessage | TriggerAgentMessage;

/**
 * Handle messages from popup and content scripts
 */
chrome.runtime.onMessage.addListener((message: Message, _sender, sendResponse) => {
    switch (message.type) {
        case 'openProduct':
            handleOpenProduct(message, sendResponse);
            return false; // Synchronous response

        case 'addToCart':
            handleAddToCart(message, sendResponse);
            return true; // Async response

        case 'triggerAgent':
            handleTriggerAgent(message, sendResponse);
            return true; // Async response

        default:
            console.log('Unknown message type:', message);
            sendResponse({ ok: false, error: 'Unknown message type' });
            return false;
    }
});

/**
 * Handle opening a product page
 */
function handleOpenProduct(message: OpenProductMessage, sendResponse: (response: any) => void) {
    if (!message.url) {
        sendResponse({ ok: false, error: 'URL is required' });
        return;
    }

    chrome.tabs.create({ url: message.url, active: true }, (tab) => {
        if (chrome.runtime.lastError) {
            sendResponse({ ok: false, error: chrome.runtime.lastError.message });
        } else {
            sendResponse({ ok: true, tabId: tab.id });
        }
    });
}

/**
 * Handle adding product to cart
 */
function handleAddToCart(message: AddToCartMessage, sendResponse: (response: any) => void) {
    console.log('[ShopWhisper Background] Add to cart request for:', message.productUrl);

    if (!message.productUrl) {
        sendResponse({ ok: false, error: 'Product URL is required' });
        return;
    }

    // Check if URL is Amazon
    const isAmazonUrl = message.productUrl.includes('amazon.com') || message.productUrl.includes('amazon.');

    if (!isAmazonUrl) {
        sendResponse({ ok: false, error: 'Add to cart only works for Amazon products' });
        return;
    }

    // Open product page in new tab
    chrome.tabs.create({ url: message.productUrl, active: true }, (tab) => {
        if (chrome.runtime.lastError || !tab.id) {
            sendResponse({ ok: false, error: chrome.runtime.lastError?.message || 'Failed to open tab' });
            return;
        }

        console.log('[ShopWhisper Background] Tab opened:', tab.id);

        // Listen for tab to finish loading
        const tabId = tab.id;
        const listener = (updatedTabId: number, changeInfo: chrome.tabs.TabChangeInfo) => {
            if (updatedTabId === tabId && changeInfo.status === 'complete') {
                console.log('[ShopWhisper Background] Tab loaded, sending message to content script...');
                chrome.tabs.onUpdated.removeListener(listener);

                // Wait a moment for page to settle, then inject and trigger
                setTimeout(() => {
                    console.log('[ShopWhisper Background] Attempting to send message to tab:', tabId);
                    chrome.tabs.sendMessage(
                        tabId,
                        { type: 'ADD_TO_CART', productUrl: message.productUrl },
                        (response) => {
                            if (chrome.runtime.lastError) {
                                console.error('[ShopWhisper Background] Message error:', chrome.runtime.lastError);
                                sendResponse({
                                    ok: false,
                                    error: 'Product page opened. Please add to cart manually.',
                                });
                            } else {
                                console.log('[ShopWhisper Background] Response from content script:', response);
                                sendResponse(response || { ok: true });
                            }
                        }
                    );
                }, 2000); // Increased wait time
            }
        };

        chrome.tabs.onUpdated.addListener(listener);

        // Timeout after 15 seconds
        setTimeout(() => {
            chrome.tabs.onUpdated.removeListener(listener);
            console.log('[ShopWhisper Background] Timeout reached');
        }, 15000);
    });
}

/**
 * Handle triggering the agent
 */
async function handleTriggerAgent(
    message: TriggerAgentMessage,
    sendResponse: (response: any) => void
) {
    try {
        const result = await triggerAgent({
            type: message.agentType,
            webhookUrl: message.webhookUrl,
            payload: message.payload,
        });

        sendResponse(result);
    } catch (error: any) {
        sendResponse({
            ok: false,
            error: error.message || 'Agent trigger failed',
        });
    }
}

/**
 * Handle extension installation
 */
chrome.runtime.onInstalled.addListener((details) => {
    if (details.reason === 'install') {
        console.log('ShopWhisper installed!');
        chrome.runtime.openOptionsPage();
    } else if (details.reason === 'update') {
        console.log('ShopWhisper updated to version', chrome.runtime.getManifest().version);
    }
});

/**
 * Keep service worker alive
 */
let keepAliveInterval: ReturnType<typeof setInterval> | null = null;

function keepAlive() {
    if (keepAliveInterval) {
        clearInterval(keepAliveInterval);
    }

    keepAliveInterval = setInterval(() => {
        chrome.runtime.getPlatformInfo(() => {
            // Just ping to keep alive
        });
    }, 20000); // Every 20 seconds
}

// Start keep-alive
keepAlive();

// Re-establish keep-alive on startup
chrome.runtime.onStartup.addListener(keepAlive);

console.log('ShopWhisper service worker loaded');

