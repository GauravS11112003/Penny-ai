/**
 * Content script that injects the floating widget on web pages
 */

import ReactDOM from 'react-dom/client';
import { FloatingWidget } from '../components/FloatingWidget';
import '../styles/globals.css';

// Create shadow DOM to isolate styles
function injectFloatingWidget() {
    // Check if already injected
    if (document.getElementById('penny-ai-widget-root')) {
        return;
    }

    // Create container
    const container = document.createElement('div');
    container.id = 'penny-ai-widget-root';
    container.style.cssText = 'all: initial; position: fixed; z-index: 999999;';

    // Create shadow root for style isolation
    const shadowRoot = container.attachShadow({ mode: 'open' });

    // Create style element for shadow DOM
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
    
    :host {
      all: initial;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
  `;
    shadowRoot.appendChild(styleSheet);

    // Create React root container
    const reactRoot = document.createElement('div');
    shadowRoot.appendChild(reactRoot);

    // Append to body
    document.body.appendChild(container);

    // Render React component
    const root = ReactDOM.createRoot(reactRoot);
    root.render(<FloatingWidget />);

    console.log('penny.ai floating widget injected');
}

// Inject when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectFloatingWidget);
} else {
    injectFloatingWidget();
}

// Listen for messages from background script
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message.type === 'TOGGLE_WIDGET') {
        // Toggle widget visibility
        const widget = document.getElementById('penny-ai-widget-root');
        if (widget) {
            widget.style.display = widget.style.display === 'none' ? 'fixed' : 'none';
        }
        sendResponse({ ok: true });
    }
    return false;
});

export { };

