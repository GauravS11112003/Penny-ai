# 🚀 penny.ai Deployment Guide

Complete guide for deploying both the Chrome Extension and Web App.

## 📦 Chrome Extension Deployment

### 1. Build the Extension

```bash
npm run build
```

This creates a `dist/` folder with the extension.

### 2. Test Locally

1. Open Chrome: `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the `dist` folder
5. Test thoroughly

### 3. Prepare for Chrome Web Store

#### Create Icons
Make sure you have the penny.ai logo in three sizes:
- `icons/icon16.png` (16x16px)
- `icons/icon48.png` (48x48px)
- `icons/icon128.png` (128x128px)

#### Create Store Assets
You'll need:
- **Icon**: 128x128px (already have)
- **Screenshots**: 1280x800px or 640x400px (5 screenshots)
- **Promotional images**: 
  - Small: 440x280px
  - Large (optional): 920x680px
  - Marquee (optional): 1400x560px

#### Zip the Extension
```bash
cd dist
zip -r penny-ai-extension.zip .
```

### 4. Publish to Chrome Web Store

1. Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devcenter)
2. Pay one-time $5 developer fee (if first time)
3. Click "New Item"
4. Upload `penny-ai-extension.zip`
5. Fill in details:
   - **Name**: penny.ai - Smart Shopping Assistant
   - **Description**: Your intelligent shopping companion...
   - **Category**: Shopping
   - **Language**: English
6. Upload screenshots and icons
7. Set pricing: Free
8. Submit for review

**Review time**: Usually 1-3 days

---

## 🌐 Web App Deployment

### 1. Build the Web App

```bash
npm run web:build
```

This creates a `dist-web/` folder.

### 2. Choose Hosting Provider

#### Option A: Vercel (Recommended)

**Why Vercel?**
- Zero config
- Automatic HTTPS
- Global CDN
- Free tier
- Custom domains
- Analytics

**Deploy:**

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
npm run web:build
cd dist-web
vercel --prod
```

Or connect GitHub repo for automatic deployments.

**Custom Domain:**
1. Go to project settings
2. Add domain
3. Configure DNS

#### Option B: Netlify

**Why Netlify?**
- Drag & drop interface
- Free tier
- Custom domains
- Form handling
- Serverless functions

**Deploy:**

1. Build: `npm run web:build`
2. Go to [Netlify](https://netlify.com)
3. New site from existing project or drag `dist-web`
4. Configure build settings:
   - **Build command**: `npm run web:build`
   - **Publish directory**: `dist-web`
5. Deploy

#### Option C: GitHub Pages

**Free hosting for GitHub repos:**

1. Build: `npm run web:build`

2. Add to package.json:
```json
"scripts": {
  "deploy": "npm run web:build && gh-pages -d dist-web"
}
```

3. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

4. Deploy:
```bash
npm run deploy
```

5. Enable in GitHub repo settings → Pages

#### Option D: AWS S3 + CloudFront

**For production at scale:**

1. Build: `npm run web:build`

2. Create S3 bucket:
```bash
aws s3 mb s3://penny-ai-app
```

3. Upload:
```bash
aws s3 sync dist-web/ s3://penny-ai-app --acl public-read
```

4. Configure CloudFront for CDN and HTTPS

#### Option E: Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
# Select dist-web as public directory
npm run web:build
firebase deploy
```

### 3. Configure Custom Domain

After deployment, add your custom domain:

**For Vercel:**
1. Project Settings → Domains
2. Add domain: `penny.ai` or `app.penny.ai`
3. Update DNS records as instructed

**For Netlify:**
1. Domain Settings → Add custom domain
2. Update DNS

**DNS Records (example for penny.ai):**
```
Type: A
Name: @
Value: [Provider's IP]

Type: CNAME
Name: www
Value: [Provider's domain]
```

### 4. SSL/HTTPS

All recommended providers automatically provision SSL certificates via Let's Encrypt. No additional configuration needed!

### 5. Environment Variables

If you need API keys or config (usually not for penny.ai):

**Vercel:**
```bash
vercel env add API_KEY
```

**Netlify:**
Dashboard → Site settings → Environment variables

---

## 🔄 Continuous Deployment

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-extension:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run build
      # Upload to Chrome Web Store (requires API)

  deploy-web:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run web:build
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID}}
          vercel-project-id: ${{ secrets.PROJECT_ID}}
```

---

## 📊 Post-Deployment

### 1. Test Everything

**Extension:**
- Install from Chrome Web Store
- Test all features
- Check on different sites
- Verify agent triggers

**Web App:**
- Visit production URL
- Test on mobile
- Test settings persistence
- Check API calls

### 2. Monitor

**Chrome Web Store:**
- Check reviews daily
- Monitor crash reports
- Track install numbers

**Web App:**
- Set up error tracking (Sentry)
- Monitor performance (Lighthouse)
- Check analytics

### 3. Updates

**Extension Updates:**
1. Update version in `manifest.json`
2. `npm run build`
3. Upload new zip to Chrome Web Store
4. Submit for review

**Web App Updates:**
1. Push to GitHub (auto-deploys)
2. Or run `vercel --prod` manually

---

## 🔒 Security Checklist

Before going live:

- [ ] No hardcoded API keys
- [ ] HTTPS enabled
- [ ] CSP headers configured
- [ ] CORS properly set up
- [ ] No console.logs in production
- [ ] Error boundaries implemented
- [ ] Privacy policy page created
- [ ] Terms of service page created

---

## 📝 Marketing Checklist

After deployment:

- [ ] Update README with live links
- [ ] Create demo video
- [ ] Post on Product Hunt
- [ ] Share on Twitter/LinkedIn
- [ ] Write blog post
- [ ] Submit to extension directories
- [ ] Create landing page screenshots
- [ ] Add to portfolio

---

## 🎯 Launch Checklist

**Day Before Launch:**
- [ ] Final testing on staging
- [ ] All assets ready
- [ ] Social media posts scheduled
- [ ] Support email set up
- [ ] Analytics configured

**Launch Day:**
- [ ] Deploy to production
- [ ] Submit to Chrome Web Store
- [ ] Announce on social media
- [ ] Monitor for issues
- [ ] Respond to feedback

**Week One:**
- [ ] Fix critical bugs quickly
- [ ] Engage with users
- [ ] Collect feedback
- [ ] Plan v1.1 features

---

## 💡 Pro Tips

1. **Use Staging**: Deploy to a staging URL first
2. **Version Control**: Tag releases in Git
3. **Changelog**: Maintain CHANGELOG.md
4. **Backup**: Keep old builds
5. **Monitor**: Set up alerts for errors
6. **Respond Fast**: Quick bug fixes build trust
7. **Iterate**: Ship small updates frequently

---

## 📞 Support

After launch, set up:
- Support email: support@penny.ai
- Discord/Slack community
- GitHub Issues for bugs
- Documentation site

---

**Ready to launch penny.ai! 🚀**

Follow this guide step by step for a smooth deployment of both extension and web app.

