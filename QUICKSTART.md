# ⚡ Quick Start Guide

Get ShopWhisper up and running in 5 minutes!

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Get Gemini API Key

1. Visit https://makersuite.google.com/app/apikey
2. Sign in with Google
3. Click "Create API Key"
4. Copy the key (starts with `AIzaSy...`)

## Step 3: Build the Extension

```bash
npm run build
```

This creates a `dist/` folder with the compiled extension.

## Step 4: Load in Chrome

1. Open Chrome
2. Go to `chrome://extensions/`
3. Enable "Developer mode" (top right toggle)
4. Click "Load unpacked"
5. Select the `dist/` folder
6. Done! The ShopWhisper icon appears in your toolbar

## Step 5: Configure

1. Click the ShopWhisper icon
2. Click "Open Settings"
3. Enter your API key
4. Add domains: `amazon.com, target.com, walmart.com`
5. Click "Test Connection"
6. Click "Save Settings"

## Step 6: Start Shopping!

1. Click the ShopWhisper icon
2. Type: "Budget wireless earbuds"
3. Get AI-powered recommendations!

---

## Development Mode

For development with auto-rebuild:

```bash
npm run dev
```

Then reload the extension in Chrome after each change.

---

## Troubleshooting

**Extension won't load?**
- Make sure you selected the `dist/` folder, not the root folder

**Settings not saving?**
- Check Chrome DevTools Console for errors
- Verify you entered a valid API key

**No products showing?**
- Ensure domains are in allowlist
- Check API key has proper permissions

---

## Next Steps

- Read [README.md](README.md) for full documentation
- Check [DEVELOPMENT.md](DEVELOPMENT.md) for development guide
- Customize colors in `tailwind.config.js`
- Add features using the React component system

---

**Happy Shopping! 🛍️**

