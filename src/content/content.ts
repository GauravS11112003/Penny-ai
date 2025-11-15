/**
 * ShopWhisper Content Script
 * Runs on product pages when agent is triggered
 */

import type { AgentPayload } from '../lib/types';

/**
 * Listen for payload from background script
 */
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === 'SHOPWHISPER_PAYLOAD') {
    handlePayload(message.payload);
    sendResponse({ ok: true });
  }
  return false;
});

/**
 * Handle received payload
 */
function handlePayload(payload: AgentPayload) {
  console.log('ShopWhisper payload received:', payload);

  // Inject payload into window for page scripts to access
  const script = document.createElement('script');
  script.textContent = `
    window.__SHOPWHISPER_PAYLOAD = ${JSON.stringify(payload)};
    window.dispatchEvent(new CustomEvent('shopwhisper:payload', { 
      detail: ${JSON.stringify(payload)} 
    }));
  `;
  (document.head || document.documentElement).appendChild(script);
  script.remove();

  // Show visual indicator
  showIndicator(payload);
}

/**
 * Show visual indicator that ShopWhisper injected data
 */
function showIndicator(payload: AgentPayload) {
  const indicator = document.createElement('div');
  indicator.id = 'shopwhisper-indicator';
  indicator.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 999999;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 16px 20px;
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    font-size: 14px;
    animation: slideIn 0.3s ease-out;
  `;

  indicator.innerHTML = `
    <div style="display: flex; align-items: center; gap: 12px;">
      <div style="font-size: 24px;">🛍️</div>
      <div>
        <div style="font-weight: 600; margin-bottom: 4px;">ShopWhisper</div>
        <div style="font-size: 12px; opacity: 0.9;">
          ${payload.best_choice.title}
        </div>
      </div>
      <button id="shopwhisper-close" style="
        background: rgba(255,255,255,0.2);
        border: none;
        color: white;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        cursor: pointer;
        font-size: 16px;
        display: flex;
        align-items: center;
        justify-content: center;
      ">×</button>
    </div>
  `;

  // Add animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `;
  document.head.appendChild(style);

  document.body.appendChild(indicator);

  // Close button
  const closeBtn = indicator.querySelector('#shopwhisper-close');
  closeBtn?.addEventListener('click', () => {
    indicator.style.animation = 'slideIn 0.3s ease-out reverse';
    setTimeout(() => indicator.remove(), 300);
  });

  // Auto-remove after 5 seconds
  setTimeout(() => {
    if (indicator.parentElement) {
      indicator.style.animation = 'slideIn 0.3s ease-out reverse';
      setTimeout(() => indicator.remove(), 300);
    }
  }, 5000);
}

console.log('ShopWhisper content script loaded');

