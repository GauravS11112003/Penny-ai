# penny.ai

**Your intelligent shopping companion**

penny.ai ships as both a **Chrome Extension** and a **Web App**. Keep the assistant docked in your browser or launch the full chat experience anywhere. Built with modern React + TypeScript, Tailwind CSS, shadcn/ui, and Radix primitives, it delivers a polished interface inspired by ChatGPT, Claude, and Grammarly.

---

## Two Ways to Use penny.ai

- **Chrome Extension** – floating widget that is always within reach
- **Web App** – deploy to Vercel/Netlify and share a link with anyone

Both experiences share the exact same chat UI, AI providers, and shopping intelligence.

---

## Features

- **AI-Powered Search** – Natural-language shopping queries via OpenAI or Google Gemini
- **Smart Recommendations** – Weighted scoring emphasizes quality + affordability
- **Trusted Stores** – Enforce an allowlist so results only come from retailers you approve
- **ChatGPT-Style Interface** – Threaded chat, typing indicators, responsive layout
- **Privacy First** – API keys live locally; nothing is sent to penny.ai servers
- **Lightning Fast** – Vite builds + Zustand state make interactions instant
- **Professional UI** – Tailwind CSS, shadcn/ui components, Radix primitives
- **Floating Widget** – Optional mini assistant that never gets in your way

---

## Tech Stack

- **Framework**: React 18 + TypeScript
- **State Management**: Zustand
- **Styling**: Tailwind CSS + shadcn/ui + Radix UI
- **Build Tooling**: Vite
- **AI Providers**: OpenAI GPT-4 / GPT-4o or Google Gemini 1.5
- **Extension**: Chrome Manifest V3
- **Icons**: Lucide React

---

## Documentation

- `docs/deployment.md` – Detailed deployment steps for the extension and web app
- `docs/development.md` – Architecture overview, workflows, and debugging tips
- `docs/ai-providers.md` – Provider setup guides and troubleshooting
- `docs/web-app.md` – Web experience details, UX flows, and customization notes

---

## Quick Start

Choose your path:

### Option A: Chrome Extension

#### 1. Prerequisites

You’ll need an AI provider + API key:

**OpenAI (Recommended)**
1. Visit [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign in and create a new secret key
3. Copy your API key (starts with `sk-...`)

**Google Gemini**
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

See `docs/deployment.md` for detailed deployment instructions.

#### 4. Start Shopping on the Web!

1. Visit the deployed URL or localhost:3000
2. Click "Try Chat" or "Get Started"
3. Same experience as the extension!

📖 **See `docs/web-app.md` for deeper web-app docs.**

---

## Design Philosophy

penny.ai is designed to be:

- **Professional, not flashy**: Clean, modern interface without gimmicky elements
- **Non-intrusive**: Like Grammarly and Simplify, it's there when you need it
- **Trustworthy**: Clear, honest information without pushy sales tactics
- **Fast and efficient**: Optimized performance for a smooth experience

---

## Development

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
├── src/
│   ├── components/         # React components
│   ├── hooks/              # Custom React hooks
│   ├── store/              # Zustand stores
│   ├── lib/                # Core utilities (AI, ranking, schema, etc.)
│   ├── popup/              # Extension popup UI
│   ├── options/            # Extension settings page
│   ├── background/         # Service worker
│   ├── content/            # Content scripts (floating widget, Amazon agent)
│   └── styles/             # Global styles
├── icons/                  # Extension icons
├── dist/                   # Extension build output
├── dist-web/               # Web app build output
├── scripts/                # Build helpers
└── manifest.json           # Chrome manifest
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

---

## Privacy & Security

- API keys are stored locally in Chrome's secure storage
- No data is sent to penny.ai servers
- Shopping queries go directly to your chosen AI provider
- No tracking, no analytics, no data collection
- Open source - audit the code yourself

---

## Testing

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

- **Popup**: Right-click extension icon → Inspect popup
- **Options Page**: Open settings → Press F12
- **Background**: `chrome://extensions/` → Service Worker → Inspect
- **Content Script**: On any page → F12 → Console

---

## Contributing

Contributions welcome! Ideas for enhancements:

- Price tracking over time
- Comparison views
- Deal alerts
- Shopping lists
- Browser history integration
- Multi-language support
- Dark mode

---

## License

This project is provided as-is for personal and educational use.

---

## Acknowledgments

- OpenAI and Google for AI capabilities
- shadcn/ui for beautiful components
- Radix UI for accessible primitives
- The React and Tailwind communities
- Chrome Extensions team for great documentation

---

## Why penny.ai?

penny.ai makes online shopping smarter by:

- **Saving Time**: Get instant recommendations instead of browsing dozens of sites  
- **Saving Money**: AI finds the best deals at the best prices  
- **Building Trust**: Only trusted stores, quality-focused results  
- **Providing Clarity**: Clear rationale for every recommendation  
- **Respecting Privacy**: Your data stays on your device  

---

## Troubleshooting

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

**Made with ❤️ for smarter shopping**

Need help? Check the browser console logs or review the [`docs/ai-providers.md`](docs/ai-providers.md) guide.
