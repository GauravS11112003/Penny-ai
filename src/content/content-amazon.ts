/**
 * Amazon Add to Cart content script
 * Injected only when needed to add items to cart
 */

console.log('[ShopWhisper] Amazon content script loaded on:', window.location.href);

// Listen for messages from background script
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    console.log('[ShopWhisper] Message received:', message);

    if (message.type === 'ADD_TO_CART') {
        console.log('[ShopWhisper] Starting add to cart for:', message.productUrl);
        handleAddToCart(message.productUrl)
            .then(() => {
                console.log('[ShopWhisper] Add to cart successful');
                sendResponse({ ok: true });
            })
            .catch((error) => {
                console.error('[ShopWhisper] Add to cart failed:', error);
                sendResponse({ ok: false, error: error.message });
            });
        return true; // Keep channel open for async response
    }
    return false;
});

/**
 * Add product to cart on Amazon
 */
async function handleAddToCart(productUrl: string): Promise<void> {
    // Check if we're on Amazon
    const hostname = window.location.hostname;
    const isAmazon = hostname.includes('amazon.com') || hostname.includes('amazon.');

    if (!isAmazon) {
        throw new Error('This feature only works on Amazon');
    }

    // If we're not on the product page, navigate there first
    if (window.location.href !== productUrl) {
        window.location.href = productUrl;
        return;
    }

    // We're on the product page, find and click Add to Cart
    await clickAddToCart();
}

/**
 * Find and click the Add to Cart button on Amazon
 */
async function clickAddToCart(): Promise<void> {
    console.log('[ShopWhisper] Waiting for page to load...');

    // Wait for page to load
    await new Promise(resolve => {
        if (document.readyState === 'complete') {
            resolve(null);
        } else {
            window.addEventListener('load', () => resolve(null));
        }
    });

    console.log('[ShopWhisper] Page loaded, searching for Add to Cart button...');

    // Wait a bit more for dynamic content
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Common selectors for Amazon's Add to Cart button
    const selectors = [
        '#add-to-cart-button',
        'input[name="submit.add-to-cart"]',
        'button[name="submit.add-to-cart"]',
        '[data-action="add-to-cart"]',
        '#submit\\.add-to-cart',
        'input#add-to-cart-button',
        '.a-button-input[aria-labelledby="submit.add-to-cart-announce"]',
    ];

    let addToCartButton: HTMLElement | null = null;

    // Try to find the button
    for (const selector of selectors) {
        try {
            addToCartButton = document.querySelector<HTMLElement>(selector);
            if (addToCartButton) {
                console.log('[ShopWhisper] Found button with selector:', selector);
                break;
            }
        } catch (e) {
            console.log('[ShopWhisper] Selector failed:', selector, e);
        }
    }

    if (!addToCartButton) {
        console.error('[ShopWhisper] Could not find Add to Cart button. Tried selectors:', selectors);
        console.log('[ShopWhisper] Available buttons:', document.querySelectorAll('button, input[type="submit"]'));
        throw new Error('Could not find Add to Cart button. Please add manually.');
    }

    console.log('[ShopWhisper] Button found:', addToCartButton);

    // Check if button is disabled
    if (addToCartButton.hasAttribute('disabled')) {
        throw new Error('Product is not available for purchase');
    }

    // Scroll button into view
    addToCartButton.scrollIntoView({ behavior: 'smooth', block: 'center' });
    await new Promise(resolve => setTimeout(resolve, 500));

    console.log('[ShopWhisper] Clicking Add to Cart button...');

    // Try multiple click methods for better compatibility
    addToCartButton.click();
    addToCartButton.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));

    // Wait a moment for the action to complete
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log('[ShopWhisper] Checking for success indicators...');

    // Check if we successfully added to cart
    const successIndicators = [
        '.a-alert-success',
        '[data-csa-c-type="success"]',
        '#huc-v2-order-row-confirm-text',
        '#NATC_SMART_WAGON_CONF_MSG_SUCCESS',
        '#sw-atc-confirmation',
        '.sw-atc-message-section',
    ];

    const hasSuccess = successIndicators.some(selector => {
        const element = document.querySelector(selector);
        if (element) {
            console.log('[ShopWhisper] Success indicator found:', selector);
            return true;
        }
        return false;
    });

    if (hasSuccess) {
        console.log('[ShopWhisper] ✓ Successfully added to cart!');
    } else {
        console.log('[ShopWhisper] Confirmation not detected but click was executed');
    }
}

