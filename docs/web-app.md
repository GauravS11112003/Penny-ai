# 🌐 penny.ai Web App

## Overview

penny.ai is now available as both a **Chrome Extension** and a **Web Application**! The web app provides the same beautiful, professional interface and AI-powered shopping assistance directly in your browser.

## 🚀 Quick Start

### Development

```bash
# Start the web app development server
npm run web:dev

# Opens at http://localhost:3000
```

### Production Build

```bash
# Build web app only
npm run web:build

# Build both extension and web app
npm run build:all

# Preview web build
npm run web:preview
```

## 🎯 Features

### Landing Page
- **Professional SaaS-style homepage**
- Hero section with clear value proposition
- Feature cards highlighting benefits
- How it works section
- Call-to-action buttons
- Responsive design

### Chat Interface
- **Same UI as extension**: ChatGPT-style interface
- **Real-time AI responses**: Using OpenAI or Gemini
- **Product recommendations**: Quality-ranked results
- **Clean, modern design**: Professional and fast

### Settings Page
- **Reuses extension settings UI**
- Configure AI provider
- Set up trusted stores
- Test API connection
- Privacy-focused

## 🏗️ Architecture

### Shared Components
The web app reuses 100% of the extension's components:
- `ChatInput`, `ChatMessage`, `ProductCard`
- `EmptyState`, `Header`, `Toast`
- `OptionsApp` for settings
- All stores (Zustand)
- All utilities and AI providers

### Storage
- **Extension**: Chrome storage API
- **Web App**: localStorage with same schema
- **Seamless**: Same code, different storage backends

### Dual Build System
```
src/
├── web/              # Web app specific
│   ├── index.html
│   ├── main.tsx
│   ├── WebApp.tsx
│   └── pages/
│       ├── LandingPage.tsx
│       ├── ChatPage.tsx
│       └── SettingsPage.tsx
├── components/       # Shared
├── store/           # Shared
└── lib/             # Shared
```

Two separate Vite configs:
- `vite.config.ts` - Chrome extension
- `vite.web.config.ts` - Web app

### Build Outputs
```
dist/         # Extension build
dist-web/     # Web app build
```

## 🔄 Extension ↔ Web Integration

### From Extension to Web
Users can click a link in the extension to open the web app:
- Settings stored locally carry over via URL params (future)
- Seamless transition between contexts

### From Web to Extension
Landing page includes:
- "Add to Chrome" button
- Links to Chrome Web Store
- Extension features highlighted

## 📱 Responsive Design

The web app is fully responsive:
- **Desktop**: Full-width with max-width container
- **Tablet**: Optimized layout
- **Mobile**: Stack layout, touch-friendly

## 🎨 Design Consistency

Both extension and web app share:
- Same color palette (green primary)
- Same typography (Inter font)
- Same components
- Same animations
- Same user experience

## 🚀 Deployment Options

### Static Hosting
Deploy to any static hosting service:
- **Vercel**: `vercel --prod dist-web`
- **Netlify**: Drag & drop `dist-web` folder
- **GitHub Pages**: Push `dist-web` to gh-pages branch
- **AWS S3**: Upload `dist-web` contents

### Example: Vercel Deployment

1. Build the web app:
```bash
npm run web:build
```

2. Install Vercel CLI:
```bash
npm i -g vercel
```

3. Deploy:
```bash
cd dist-web
vercel --prod
```

### Example: Netlify Deployment

1. Build the web app:
```bash
npm run web:build
```

2. In Netlify dashboard:
   - New site from directory
   - Upload `dist-web` folder
   - Done!

## 🔒 Security Considerations

### API Keys
- Stored in localStorage (web) or Chrome storage (extension)
- Never sent to penny.ai servers
- Stay on user's device
- Clear on logout

### CORS
AI provider APIs (OpenAI, Gemini) must allow cross-origin requests from your domain. This is typically already configured for client-side requests.

### HTTPS
Always deploy web app over HTTPS for security.

## 🎯 Use Cases

### Web App Best For:
- ✅ Quick access without installing extension
- ✅ Sharing with others (send URL)
- ✅ Mobile shopping
- ✅ Devices where extensions aren't available
- ✅ Testing before installing extension

### Extension Best For:
- ✅ Always available in browser
- ✅ Floating widget on any page
- ✅ One-click access from toolbar
- ✅ Better integration with browsing
- ✅ Agent automation features

## 📊 Analytics (Optional)

To add analytics to the web app:

1. Install analytics package:
```bash
npm install @vercel/analytics
```

2. Add to `src/web/main.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

// In render:
<>
  <WebApp />
  <Analytics />
</>
```

## 🧪 Testing

### Test Web App Locally
```bash
npm run web:dev
```

Visit:
- http://localhost:3000 - Landing page
- http://localhost:3000#chat - Chat interface
- http://localhost:3000#settings - Settings

### Test Production Build
```bash
npm run web:build
npm run web:preview
```

## 📝 Customization

### Update Landing Page
Edit `src/web/pages/LandingPage.tsx`:
- Change hero text
- Add/remove features
- Update CTAs
- Add testimonials

### Add Analytics
Add tracking to navigation:
```typescript
const navigateTo = (page: Page) => {
  // Track navigation
  analytics.track('page_view', { page });
  setCurrentPage(page);
};
```

### Custom Domain
After deployment, add your custom domain:
- Vercel: Add domain in project settings
- Netlify: Add domain in site settings

## 🤝 Contributing

Both extension and web app share the same codebase. Changes to shared components automatically benefit both!

## 📄 License

Same as main project - for personal and educational use.

---

## 🎉 Benefits of Dual Platform

**One Codebase, Two Platforms**:
- ✅ Maintain one UI/UX
- ✅ Fix bugs once
- ✅ Add features to both
- ✅ Consistent branding
- ✅ Better reach

**Reach More Users**:
- Extension users get quick access
- Web users don't need to install
- Mobile users can use web version
- Share URL easily

**Professional Image**:
- Shows product maturity
- Increases trust
- Better for marketing
- Easier to demo

---

**Ready to launch penny.ai on the web! 🚀**

Questions? Check `README.md` for main documentation or `REDESIGN_SUMMARY.md` for technical details.

