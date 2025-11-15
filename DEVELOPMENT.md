# 🔧 Development Guide

This guide covers the development workflow for ShopWhisper React extension.

## Architecture Overview

### Frontend Architecture

```
React App (Popup/Options)
    ↓
Zustand Stores (State Management)
    ↓
Custom Hooks (Chrome APIs)
    ↓
Chrome Extension APIs
```

### Key Concepts

1. **Popup App** (`src/popup/PopupApp.tsx`)
   - Main chat interface
   - Renders at 400x600px
   - Uses `useChatStore` for message state
   - Calls Gemini API via `askGemini()`

2. **Options App** (`src/options/OptionsApp.tsx`)
   - Full-page settings interface
   - Form validation with real-time feedback
   - Connection testing

3. **State Management** (Zustand)
   - `settingsStore`: API key, model, allowlist
   - `chatStore`: Messages, processing state
   - `uiStore`: View modes, UI preferences

4. **Custom Hooks**
   - `useChromeStorage`: Reactive Chrome storage
   - `useChromeMessaging`: Background messaging
   - `useToast`: Toast notifications

## Development Workflow

### Initial Setup

```bash
# Install dependencies
npm install

# Start development mode
npm run dev
```

### Loading Extension

1. Build: `npm run build`
2. Chrome → `chrome://extensions/`
3. Load unpacked → Select `dist/` folder

### Hot Reload

When using `npm run dev`:
1. Make code changes
2. Vite automatically rebuilds
3. Go to `chrome://extensions/`
4. Click refresh icon on ShopWhisper

**Note**: Chrome doesn't have true HMR for extensions. You must manually refresh.

## Component Development

### Creating New Components

```typescript
// src/components/MyComponent.tsx
import React from 'react';
import { cn } from '../lib/utils';

interface MyComponentProps {
  title: string;
  onAction: () => void;
}

export function MyComponent({ title, onAction }: MyComponentProps) {
  return (
    <div className="card p-4">
      <h3 className="text-lg font-semibold">{title}</h3>
      <button onClick={onAction} className="btn btn-primary">
        Click Me
      </button>
    </div>
  );
}
```

### Using Tailwind Classes

ShopWhisper includes custom Tailwind utilities:

```typescript
// Buttons
<button className="btn btn-primary">Primary</button>
<button className="btn btn-secondary">Secondary</button>
<button className="btn btn-ghost">Ghost</button>

// Cards
<div className="card p-4">...</div>
<div className="card card-hover">...</div>

// Messages
<div className="message-user">
  <div className="message-bubble">User message</div>
</div>

// Product badges
<span className="product-badge product-badge-excellent">Excellent</span>
```

## State Management

### Adding to Existing Store

```typescript
// src/store/chatStore.ts
export const useChatStore = create<ChatState>((set) => ({
  // ... existing state
  
  // Add new state
  isTyping: false,
  
  // Add new action
  setTyping: (typing: boolean) => set({ isTyping: typing }),
}));
```

### Creating New Store

```typescript
// src/store/historyStore.ts
import { create } from 'zustand';

interface SearchHistory {
  id: string;
  query: string;
  timestamp: Date;
  results: number;
}

interface HistoryState {
  searches: SearchHistory[];
  addSearch: (search: Omit<SearchHistory, 'id'>) => void;
  clearHistory: () => void;
}

export const useHistoryStore = create<HistoryState>((set) => ({
  searches: [],
  
  addSearch: (search) => {
    const id = `search-${Date.now()}`;
    set((state) => ({
      searches: [...state.searches, { ...search, id }]
    }));
  },
  
  clearHistory: () => set({ searches: [] }),
}));
```

## Chrome API Integration

### Using Chrome Storage Hook

```typescript
import { useChromeStorage } from '../hooks/useChromeStorage';

function MyComponent() {
  const [apiKey, setApiKey, loading] = useChromeStorage('apiKey', '');
  
  if (loading) return <div>Loading...</div>;
  
  return (
    <input 
      value={apiKey} 
      onChange={(e) => setApiKey(e.target.value)} 
    />
  );
}
```

### Sending Messages to Background

```typescript
import { useChromeMessaging } from '../hooks/useChromeMessaging';

function MyComponent() {
  const { openProduct, triggerAgent } = useChromeMessaging();
  
  const handleClick = async () => {
    const result = await openProduct('https://amazon.com/...');
    if (result.ok) {
      console.log('Success!');
    }
  };
  
  return <button onClick={handleClick}>Open Product</button>;
}
```

## Adding New Features

### Example: Price Tracking

**1. Create Type**
```typescript
// src/lib/types.ts
export interface TrackedProduct extends ProductChoice {
  trackedAt: Date;
  priceHistory: Array<{ price: number; date: Date }>;
}
```

**2. Create Store**
```typescript
// src/store/trackerStore.ts
import { create } from 'zustand';

interface TrackerState {
  tracked: TrackedProduct[];
  addProduct: (product: ProductChoice) => void;
  removeProduct: (url: string) => void;
}

export const useTrackerStore = create<TrackerState>((set) => ({
  tracked: [],
  addProduct: (product) => set((state) => ({
    tracked: [...state.tracked, {
      ...product,
      trackedAt: new Date(),
      priceHistory: [{ price: product.estimated_price, date: new Date() }]
    }]
  })),
  removeProduct: (url) => set((state) => ({
    tracked: state.tracked.filter(p => p.product_url !== url)
  })),
}));
```

**3. Create Component**
```typescript
// src/components/PriceTracker.tsx
import { useTrackerStore } from '../store/trackerStore';

export function PriceTracker() {
  const tracked = useTrackerStore((state) => state.tracked);
  
  return (
    <div className="space-y-3">
      {tracked.map((product) => (
        <div key={product.product_url} className="card p-4">
          <h3>{product.title}</h3>
          <p>${product.estimated_price}</p>
        </div>
      ))}
    </div>
  );
}
```

**4. Add to UI**
```typescript
// src/popup/PopupApp.tsx
import { PriceTracker } from '../components/PriceTracker';

// Add a tab or view mode
{viewMode === 'tracker' && <PriceTracker />}
```

## Styling Guide

### Design Tokens

Colors are defined in `tailwind.config.js`:
- `primary-*`: Blue shades (main brand)
- `accent-*`: Purple shades (highlights)
- `slate-*`: Gray shades (text, backgrounds)

### Custom Animations

```css
/* Available animations */
animate-slide-up     /* Slide up with fade */
animate-fade-in      /* Simple fade in */
animate-pulse-soft   /* Gentle pulse */
```

### Gradient Utilities

```typescript
<div className="premium-header">Premium gradient</div>
<span className="gradient-text">Gradient text</span>
```

## Debugging

### React DevTools

1. Install React DevTools extension
2. Right-click popup → Inspect
3. React tab shows component tree

### Console Logging

```typescript
// Development only
if (import.meta.env.DEV) {
  console.log('Debug info:', data);
}
```

### Chrome DevTools

- **Popup**: Right-click icon → Inspect popup
- **Options**: F12 on options page
- **Background**: chrome://extensions/ → Service Worker → Inspect
- **Content**: F12 on product page

## Performance Tips

1. **Memoize expensive computations**
```typescript
const rankedProducts = useMemo(() => 
  rerank(products), 
  [products]
);
```

2. **Use selective subscriptions**
```typescript
// Bad: Re-renders on ANY store change
const store = useStore();

// Good: Only re-renders when specific value changes
const messages = useStore((state) => state.messages);
```

3. **Lazy load heavy components**
```typescript
const PriceChart = lazy(() => import('./PriceChart'));
```

## Testing

### Manual Test Checklist

- [ ] Popup opens correctly
- [ ] Settings save and persist
- [ ] API connection test works
- [ ] Chat sends queries
- [ ] Products display with cards
- [ ] Open product button works
- [ ] Trigger agent works
- [ ] Toast notifications appear
- [ ] Responsive at 400x600px

### Error Scenarios

- [ ] Invalid API key handling
- [ ] Network failure handling
- [ ] Empty allowlist handling
- [ ] Malformed API response
- [ ] Missing product data

## Build & Deploy

### Production Build

```bash
npm run build
```

Output in `dist/` folder:
```
dist/
├── popup/
│   ├── popup.html
│   ├── popup.js
│   └── popup.css
├── options/
│   ├── options.html
│   ├── options.js
│   └── options.css
├── background/
│   └── service-worker.js
├── content/
│   └── content.js
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── manifest.json
```

### Packaging

```bash
# Build
npm run build

# Zip for distribution
cd dist
zip -r ../shopwhisper.zip .
```

Upload `shopwhisper.zip` to Chrome Web Store.

## Common Issues

### Issue: React not found

**Fix**: Ensure imports are correct:
```typescript
import React from 'react';
```

### Issue: Styles not applying

**Fix**: Import globals.css in entry points:
```typescript
import '../styles/globals.css';
```

### Issue: Store not updating

**Fix**: Use functional updates:
```typescript
// Bad
set({ items: state.items.push(newItem) });

// Good
set((state) => ({ items: [...state.items, newItem] }));
```

### Issue: Chrome API undefined

**Fix**: Ensure `@types/chrome` is installed:
```bash
npm install --save-dev @types/chrome
```

## Resources

- [React Docs](https://react.dev)
- [Zustand Docs](https://docs.pmnd.rs/zustand)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Chrome Extensions](https://developer.chrome.com/docs/extensions)
- [Vite](https://vitejs.dev)

---

Happy coding! 🚀

