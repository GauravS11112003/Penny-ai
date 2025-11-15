/**
 * Agent trigger logic for webhook and content-script flows
 */

import type { AgentPayload, ApiResponse } from './types';

interface TriggerAgentParams {
    type: 'webhook' | 'content-script';
    webhookUrl?: string;
    payload: AgentPayload;
}

/**
 * Trigger the shopping agent
 */
export async function triggerAgent(params: TriggerAgentParams): Promise<ApiResponse> {
    const { type, webhookUrl, payload } = params;

    if (type === 'webhook') {
        return await triggerWebhook(webhookUrl || '', payload);
    } else if (type === 'content-script') {
        return await triggerContentScript(payload);
    } else {
        return { ok: false, error: `Unknown agent type: ${type}` };
    }
}

/**
 * Trigger webhook
 */
async function triggerWebhook(webhookUrl: string, payload: AgentPayload): Promise<ApiResponse> {
    if (!webhookUrl) {
        return { ok: false, error: 'Webhook URL is required' };
    }

    try {
        const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            return {
                ok: false,
                error: `Webhook returned ${response.status}: ${response.statusText}`,
            };
        }

        return { ok: true };
    } catch (error: any) {
        return {
            ok: false,
            error: error.message || 'Network error calling webhook',
        };
    }
}

/**
 * Trigger content script flow
 */
async function triggerContentScript(payload: AgentPayload): Promise<ApiResponse> {
    if (!payload.best_choice?.product_url) {
        return { ok: false, error: 'No product URL to open' };
    }

    try {
        // Open new tab with the product URL
        const tab = await chrome.tabs.create({
            url: payload.best_choice.product_url,
            active: true,
        });

        if (!tab.id) {
            return { ok: false, error: 'Failed to create tab' };
        }

        // Store payload in session storage keyed by tab ID
        await chrome.storage.session.set({
            [`agent_payload_${tab.id}`]: payload,
        });

        // Wait a moment for page to start loading
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Inject content script
        try {
            await chrome.scripting.executeScript({
                target: { tabId: tab.id },
                files: ['content/content.js'],
            });
        } catch (injectError: any) {
            console.log('Content script injection note:', injectError.message);
        }

        // Send message to content script with payload
        try {
            await chrome.tabs.sendMessage(tab.id, {
                type: 'SHOPWHISPER_PAYLOAD',
                payload: payload,
            });
        } catch (msgError: any) {
            console.log('Message sending note:', msgError.message);
        }

        return { ok: true };
    } catch (error: any) {
        return {
            ok: false,
            error: error.message || 'Failed to open product page',
        };
    }
}

