# 🚀 penny.ai - Quick Command Reference

## Essential Commands

### 🏃 Start Developing Right Now

```bash
# Web App (opens in browser)
npm run web:dev

# Extension (builds to dist/ folder)
npm run dev
```

### 🔨 Build for Production

```bash
# Extension only
npm run build

# Web app only
npm run web:build

# Both at once
npm run build:all
```

### 👀 Preview Production Build

```bash
# Extension
npm run preview

# Web app
npm run web:preview
```

### ✅ Quality Checks

```bash
# TypeScript type checking
npm run type-check

# (Add linting if configured)
npm run lint
```

## 📁 What Gets Built

| Command | Output Directory | Size | Purpose |
|---------|-----------------|------|---------|
| `npm run build` | `dist/` | ~220KB | Chrome Extension |
| `npm run web:build` | `dist-web/` | ~265KB | Web Application |
| `npm run build:all` | Both | ~485KB | Both platforms |

## 🎯 Quick Start Workflows

### First Time Setup
```bash
npm install              # Install dependencies
npm run web:dev         # See it running immediately!
```

### Daily Development
```bash
npm run dev             # Extension (auto-rebuild)
# Or
npm run web:dev         # Web app (http://localhost:3000)
```

### Before Committing
```bash
npm run type-check      # Check for TypeScript errors
npm run build:all       # Ensure both build successfully
```

### Deploy Extension
```bash
npm run build           # Build extension
cd dist
# Zip and upload to Chrome Web Store
```

### Deploy Web App
```bash
npm run web:build       # Build web app
cd dist-web
vercel --prod           # Deploy to Vercel
# Or upload to Netlify, etc.
```

## 🔧 Debugging

### Extension Debugging
```bash
# 1. Build
npm run build

# 2. Load in Chrome
chrome://extensions/ → Load unpacked → select dist/

# 3. View logs
Right-click extension icon → Inspect popup
```

### Web App Debugging
```bash
# 1. Start dev server
npm run web:dev

# 2. Open browser
http://localhost:3000

# 3. DevTools
F12 or Cmd+Option+I
```

## 🌐 URLs

### Development
- Web App: http://localhost:3000
- Web App Chat: http://localhost:3000#chat
- Web App Settings: http://localhost:3000#settings

### Production (after deploy)
- Chrome Web Store: (Your listing URL)
- Web App: (Your domain, e.g., penny.ai)

## 💡 Pro Tips

### Faster Development
```bash
# Terminal 1: Extension
npm run dev

# Terminal 2: Web App
npm run web:dev

# Work on both simultaneously!
```

### Quick Tests
```bash
# Build and preview
npm run web:build && npm run web:preview

# Quick type check
npm run type-check
```

### Clean Builds
```bash
# Remove old builds
rm -rf dist dist-web

# Fresh build
npm run build:all
```

## 🎨 Customization

### Update Branding
1. Replace icons in `icons/`
2. Update `manifest.json` name/description
3. Edit landing page in `src/web/pages/LandingPage.tsx`
4. Adjust colors in `tailwind.config.js`

### Add Features
1. Create component in `src/components/`
2. Use in both extension and web app
3. Share code automatically!

## 📦 Dependencies

### Install Packages
```bash
npm install package-name

# For dev dependencies
npm install --save-dev package-name
```

### Update Dependencies
```bash
# Check outdated
npm outdated

# Update all
npm update

# Update specific
npm update package-name
```

## 🐛 Troubleshooting

### Build Errors
```bash
# Clean and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build:all
```

### Extension Won't Load
```bash
# Rebuild
npm run build

# Check dist/ folder exists
ls dist/

# Reload in Chrome
chrome://extensions/ → Reload button
```

### Web App Port in Use
```bash
# Kill process on port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID [PID] /F

# Mac/Linux:
lsof -ti:3000 | xargs kill -9
```

## 📚 Documentation

| File | Purpose |
|------|---------|
| `README.md` | Main documentation |
| `WEB_APP.md` | Web app details |
| `DEPLOYMENT.md` | Deploy guides |
| `PROJECT_COMPLETE.md` | Complete overview |
| `COMMANDS.md` | This file |

## ⚡ Speed Run

```bash
# Clone/download project
git clone [repo-url]

# Install and run
cd penny-ai
npm install
npm run web:dev

# Open browser
# http://localhost:3000

# That's it! 🎉
```

---

**Bookmark this file for quick reference!** 📌

