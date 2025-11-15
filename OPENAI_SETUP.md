# 🚀 OpenAI Quick Setup Guide

## Step 1: Get Your OpenAI API Key

1. Visit https://platform.openai.com/api-keys
2. Sign in or create an OpenAI account
3. Click **"Create new secret key"**
4. Give it a name like "ShopWhisper"
5. Copy the key (starts with `sk-...`)
6. ⚠️ **Save it somewhere safe** - you won't be able to see it again!

## Step 2: Add Payment Method (Required)

OpenAI requires a payment method even for low usage:

1. Go to https://platform.openai.com/settings/organization/billing/overview
2. Click **"Add payment method"**
3. Add your credit/debit card
4. Set a usage limit (e.g., $10/month) to control costs

## Step 3: Configure ShopWhisper

1. **Load the extension** in Chrome (`dist` folder)
2. **Click the ShopWhisper icon**
3. Click **"Open Settings"**
4. Configure:
   - ✅ **AI Provider**: Select **OpenAI**
   - ✅ **API Key**: Paste your `sk-...` key
   - ✅ **Model**: Choose **gpt-4o** (best) or **gpt-4o-mini** (faster/cheaper)
   - ✅ **Allowlist**: Add domains like `amazon.com, target.com, walmart.com`
   - ✅ **Currency**: Select your preferred currency

5. Click **"Test Connection"** - you should see "OpenAI connection successful! ✓"
6. Click **"Save Settings"**

## Step 4: Test It!

1. Click the ShopWhisper icon
2. Type: **"Budget wireless earbuds under $50"**
3. Wait a few seconds
4. Get AI-powered product recommendations! 🎉

## 📊 What Will It Cost?

### Typical Usage Costs (GPT-4o)

| Daily Usage | Monthly Cost |
|-------------|--------------|
| 10 queries  | ~$0.30-$0.50 |
| 50 queries  | ~$1.50-$2.50 |
| 200 queries | ~$6.00-$10.00 |

### Typical Usage Costs (GPT-4o-mini) - Recommended for Budget

| Daily Usage | Monthly Cost |
|-------------|--------------|
| 10 queries  | ~$0.05-$0.10 |
| 50 queries  | ~$0.25-$0.50 |
| 200 queries | ~$1.00-$2.00 |

**💡 Pro Tip**: Start with `gpt-4o-mini` - it's 95% as good and much cheaper!

## 🔐 Security

- ✅ Your API key is stored **locally only** in Chrome storage
- ✅ Never shared with anyone
- ✅ Transmitted only to OpenAI's official API over HTTPS
- ✅ You can delete it anytime from Settings

## 💰 Cost Control Tips

1. **Set Usage Limits**
   - Go to https://platform.openai.com/settings/organization/limits
   - Set a monthly budget cap

2. **Use GPT-4o-mini**
   - 80% cheaper than GPT-4o
   - Still excellent quality

3. **Keep Queries Concise**
   - ❌ "I'm looking for some really good wireless earbuds that have excellent sound quality..."
   - ✅ "Wireless earbuds with good sound under $50"

4. **Monitor Usage**
   - Check: https://platform.openai.com/usage
   - Track your spending daily

## 🆚 Why OpenAI vs Gemini?

| Feature | OpenAI | Gemini |
|---------|--------|--------|
| Quality | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐☆ |
| Speed | ⭐⭐⭐⭐☆ | ⭐⭐⭐⭐⭐ |
| Free Tier | ❌ No | ✅ Yes (generous) |
| Cost | Moderate | Free/Low |
| Reliability | Excellent | Very Good |

**Recommendation**: 
- **For Production**: OpenAI GPT-4o
- **For Testing**: Gemini (free tier)
- **For Budget**: OpenAI GPT-4o-mini

## 🎓 Available Models

### GPT-4o (Recommended)
- Latest and most capable
- Best understanding of shopping queries
- $5 per 1M input tokens
- $15 per 1M output tokens

### GPT-4o-mini (Budget-Friendly)
- Fast and cost-effective
- 95% quality of GPT-4o
- $0.15 per 1M input tokens
- $0.60 per 1M output tokens
- **Recommended for most users!**

### GPT-4-Turbo
- Previous generation
- Still very capable
- Moderate pricing

### GPT-3.5-Turbo
- Fastest and cheapest
- Good for simple queries
- May lack nuance for complex shopping needs

## ❓ Troubleshooting

### "Invalid API key"
- ✅ Make sure key starts with `sk-`
- ✅ Check you copied the full key
- ✅ Verify key hasn't been revoked

### "Insufficient quota"
- ✅ Add payment method
- ✅ Check billing settings
- ✅ Ensure you have credits

### "Rate limit exceeded"
- ✅ Wait a few seconds
- ✅ Reduce query frequency
- ✅ Upgrade your tier if needed

### "Connection failed"
- ✅ Check internet connection
- ✅ Verify firewall isn't blocking api.openai.com
- ✅ Try different network

## 🔄 Switching Providers

Want to try Gemini instead? It's easy:

1. Get Gemini API key: https://makersuite.google.com/app/apikey
2. Go to ShopWhisper Settings
3. Select **"Google Gemini"** as provider
4. Paste Gemini API key
5. Choose model: `gemini-1.5-pro` or `gemini-1.5-flash`
6. Test & Save!

You can switch back anytime - both keys are saved separately.

## 📚 Resources

- [OpenAI Documentation](https://platform.openai.com/docs)
- [Pricing Details](https://openai.com/api/pricing/)
- [Usage Dashboard](https://platform.openai.com/usage)
- [API Status](https://status.openai.com/)

---

**Ready to shop smarter? Get your API key and start now! 🛍️✨**

