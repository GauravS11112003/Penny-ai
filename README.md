# ≡ƒÆ░ penny.ai

**Your intelligent shopping companion**

penny.ai is available as both a **Chrome Extension** and **Web Application**! Get AI-powered shopping assistance directly in your browser or visit our web app. Built with modern React, TypeScript, and Tailwind CSS, featuring a clean, professional interface inspired by ChatGPT, Claude, and Grammarly.

## ≡ƒîÉ Two Ways to Use penny.ai

- **Chrome Extension**: Always available in your browser with floating widget
- **Web App**: Access from any device at [your-domain.com](https://#) (after deployment)

Both share the same beautiful UI and powerful features!

## Γ£¿ Features

- ≡ƒñû **AI-Powered Search**: Natural language shopping queries using OpenAI or Google Gemini
- ≡ƒÄ» **Smart Recommendations**: Quality-focused product recommendations at the best prices
- ≡ƒ¢í∩╕Å **Trusted Stores**: Only recommend products from stores you trust
- ≡ƒÆ¼ **ChatGPT-Style Interface**: Clean, modern chat interface for seamless interaction
- ≡ƒöÆ **Privacy First**: Your API key stays local, no data collection
- ΓÜí **Lightning Fast**: Built with Vite for optimal performance
- ≡ƒÄ¿ **Professional Design**: Premium UI using shadcn/ui components
- ≡ƒôª **State Management**: Reactive state with Zustand
- ≡ƒîÉ **Non-Intrusive Widget**: Floating assistant that doesn't get in your way

## ≡ƒÅù∩╕Å Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with shadcn/ui components
- **UI Components**: Radix UI primitives
- **State Management**: Zustand
- **AI Providers**: OpenAI GPT-4 or Google Gemini
- **Extension**: Chrome Manifest V3
- **Icons**: Lucide React

## ≡ƒÜÇ Quick Start

Choose your platform:

### Option A: Chrome Extension

#### 1. Prerequisites

You'll need an API key from either:

**Option A: OpenAI (Recommended)**
1. Visit [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign in and create a new secret key
3. Copy your API key (starts with `sk-...`)

**Option B: Google Gemini**
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in and create an API key
3. Copy your API key (starts with `AIzaSy...`)

### 2. Install Dependencies

```bash
npm install
```

### 3. Build the Extension

```bash
# Development build with watch mode
npm run dev

# Production build
npm run build
```

### 4. Load Extension in Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right)
3. Click **Load unpacked**
4. Select the `dist` folder from the project directory
5. penny.ai will appear in your extensions toolbar

### 5. Configure Settings

1. Click the penny.ai icon in your toolbar
2. Click **Open Settings** (or it will open automatically on first use)
3. Configure:
   - **AI Provider**: Choose OpenAI or Google Gemini
   - **API Key**: Paste your API key
   - **Model**: Select your preferred model
     - OpenAI: `gpt-4o` (best quality) or `gpt-4o-mini` (faster/cheaper)
     - Gemini: `gemini-1.5-pro` (best) or `gemini-1.5-flash` (faster)
   - **Allowed Domains**: Enter trusted stores (e.g., `amazon.com, target.com, bestbuy.com`)
   - **Currency**: Select your preferred currency

4. Click **Test Connection** to verify
5. Click **Save Settings**

#### 6. Start Shopping!

1. Click the penny.ai icon to open the assistant
2. Ask questions like:
   - "Budget wireless earbuds with good battery life"
   - "Ergonomic office chair under $200"
   - "Reliable gaming mouse for FPS"
3. Review AI-powered recommendations
4. Click **View Product** to open on the store's website

### Option B: Web Application

#### 1. Start Development Server

```bash
npm install
npm run web:dev
```

Opens at http://localhost:3000

#### 2. Configure Settings

1. Click "Get Started" or navigate to Settings
2. Follow the same setup as extension (API key, stores, etc.)
3. Settings are saved in your browser's localStorage

#### 3. Deploy (Optional)

```bash
# Build for production
npm run web:build

# Deploy to Vercel
cd dist-web
vercel --prod

# Or deploy to Netlify, GitHub Pages, etc.
```

See `DEPLOYMENT.md` for detailed deployment instructions.

#### 4. Start Shopping on the Web!

1. Visit the deployed URL or localhost:3000
2. Click "Try Chat" or "Get Started"
3. Same experience as the extension!

≡ƒôû **For detailed web app information, see `WEB_APP.md`**

## ≡ƒÄ¿ Design Philosophy

penny.ai is designed to be:

- **Professional, not flashy**: Clean, modern interface without gimmicky elements
- **Non-intrusive**: Like Grammarly and Simplify, it's there when you need it
- **Trustworthy**: Clear, honest information without pushy sales tactics
- **Fast and efficient**: Optimized performance for a smooth experience

## ≡ƒ¢á∩╕Å Development

### Available Scripts

#### Extension Commands
```bash
# Development mode (watch mode with HMR)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

#### Web App Commands
```bash
# Start dev server (http://localhost:3000)
npm run web:dev

# Build for production
npm run web:build

# Preview production build
npm run web:preview
```

#### Universal Commands
```bash
# Install dependencies
npm install

# Type checking
npm run type-check

# Build both extension and web app
npm run build:all
```

### Project Structure

```
penny.ai/
Γö£ΓöÇΓöÇ src/
Γöé   Γö£ΓöÇΓöÇ components/         # React components
Γöé   Γöé   Γö£ΓöÇΓöÇ ChatInput.tsx
Γöé   Γöé   Γö£ΓöÇΓöÇ ChatMessage.tsx
Γöé   Γöé   Γö£ΓöÇΓöÇ ProductCard.tsx
Γöé   Γöé   Γö£ΓöÇΓöÇ Header.tsx
Γöé   Γöé   Γö£ΓöÇΓöÇ EmptyState.tsx
Γöé   Γöé   Γö£ΓöÇΓöÇ SetupNotice.tsx
Γöé   Γöé   Γö£ΓöÇΓöÇ Toast.tsx
Γöé   Γöé   ΓööΓöÇΓöÇ FloatingWidget.tsx
Γöé   Γö£ΓöÇΓöÇ hooks/              # Custom React hooks
Γöé   Γö£ΓöÇΓöÇ store/              # Zustand stores
Γöé   Γö£ΓöÇΓöÇ lib/                # Core utilities
Γöé   Γö£ΓöÇΓöÇ popup/              # Extension popup
Γöé   Γö£ΓöÇΓöÇ options/            # Settings page
Γöé   Γö£ΓöÇΓöÇ background/         # Service worker
Γöé   Γö£ΓöÇΓöÇ content/            # Content scripts
Γöé   ΓööΓöÇΓöÇ styles/             # Global styles
Γö£ΓöÇΓöÇ icons/                  # Extension icons
Γö£ΓöÇΓöÇ dist/                   # Build output
Γö£ΓöÇΓöÇ scripts/                # Build scripts
ΓööΓöÇΓöÇ manifest.json           # Extension manifest
```

### Customizing

#### Colors & Theme

Edit `tailwind.config.js` and `src/styles/globals.css`:

```javascript
// tailwind.config.js
theme: {
  extend: {
    colors: {
      primary: { /* your brand colors */ },
    },
  },
}
```

#### Ranking Algorithm

Edit `src/lib/ranker.ts` to adjust product ranking:

```typescript
const weights = {
  affordability: 0.5,  // Price weight
  quality: 0.4,        // Quality weight
  fit: 0.1             // Query fit weight
};
```

## ≡ƒöÆ Privacy & Security

- API keys are stored locally in Chrome's secure storage
- No data is sent to penny.ai servers
- Shopping queries go directly to your chosen AI provider
- No tracking, no analytics, no data collection
- Open source - audit the code yourself

## ≡ƒº¬ Testing

### Manual Testing

1. Build: `npm run build`
2. Load extension from `dist/` folder
3. Open DevTools to check for errors
4. Test with various queries

### Example Queries

```
"Budget wireless earbuds with good battery"
"Ergonomic office chair under $200"
"Gaming mouse with high DPI"
"Noise-cancelling headphones under $100"
"Affordable standing desk"
```

### Debugging

- **Popup**: Right-click extension icon ΓåÆ Inspect popup
- **Options Page**: Open settings ΓåÆ Press F12
- **Background**: chrome://extensions/ ΓåÆ Service Worker ΓåÆ Inspect
- **Content Script**: On any page ΓåÆ F12 ΓåÆ Console

## ≡ƒñ¥ Contributing

Contributions welcome! Ideas for enhancements:

- Price tracking over time
- Comparison views
- Deal alerts
- Shopping lists
- Browser history integration
- Multi-language support
- Dark mode

## ≡ƒôä License

This project is provided as-is for personal and educational use.

## ≡ƒÖÅ Acknowledgments

- OpenAI and Google for AI capabilities
- shadcn/ui for beautiful components
- Radix UI for accessible primitives
- The React and Tailwind communities
- Chrome Extensions team for great documentation

---

## ≡ƒÆí Why penny.ai?

penny.ai makes online shopping smarter by:

Γ£à **Saving Time**: Get instant recommendations instead of browsing dozens of sites  
Γ£à **Saving Money**: AI finds the best deals at the best prices  
Γ£à **Building Trust**: Only trusted stores, quality-focused results  
Γ£à **Providing Clarity**: Clear rationale for every recommendation  
Γ£à **Respecting Privacy**: Your data stays on your device  

---

## ≡ƒöº Troubleshooting

### Build Issues

**Error: Cannot find module**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Type errors**
```bash
npm run type-check
```

### Extension Issues

**Extension won't load**
- Ensure you loaded the `dist` folder (not root)
- Check chrome://extensions/ for error messages
- Verify all files built correctly

**Settings not saving**
- Check Chrome storage permissions
- Open DevTools Console for errors
- Try clearing extension storage

**API errors**
- Verify API key is valid and active
- Check API quota/billing limits
- Test connection in settings

---

**Made with Γ¥ñ∩╕Å for smarter shopping**

Need help? Check the browser console logs or review the [AI_PROVIDERS.md](AI_PROVIDERS.md) guide.
