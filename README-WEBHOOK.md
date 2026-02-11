# Claude Telegram Bot - Webhook Version (Phase 2)

A production-ready Telegram bot powered by Claude AI with BBC News scraping and email capabilities using webhook mode.

## 📋 Overview

This is the **Phase 2** version of the Claude Telegram Bot that uses **webhook mode** for reliable message delivery. This version includes advanced features like news scraping and email sending through Claude's tool use capability.

### Features
- ✅ Real-time conversation with Claude AI
- ✅ Webhook-based message updates (production-ready)
- ✅ BBC News scraping on demand
- ✅ Email sending capability
- ✅ Claude intelligently decides when to use tools
- ✅ Reliable on cloud platforms
- ✅ Express server with health check endpoint

### Capabilities

**Conversational AI:**
- Natural language understanding
- Context-aware responses
- Multi-turn conversations

**News Scraping:**
- Fetch top BBC News stories
- Summarize current events
- Topic-based news search

**Email Agent:**
- Send emails through the bot
- Compose messages with Claude's help
- Gmail integration (configurable for other providers)

---

## 🚀 Getting Started

### Prerequisites

1. **Node.js** (v20 or higher)
2. **Telegram Bot Token** (from @BotFather)
3. **Anthropic API Key** (from console.anthropic.com)
4. **Email Account** (Gmail recommended, with App Password)
5. **Railway Account** (for deployment)

### How to Get API Keys & Credentials

#### 1. Telegram Bot Token (FREE)
1. Open Telegram and search for `@BotFather`
2. Send `/newbot` command
3. Follow prompts to create your bot
4. Copy the token (format: `123456789:ABCdefGHIjklMNOpqrsTUVwxyz`)

#### 2. Anthropic API Key (PAID - Pay as you go)
1. Go to https://console.anthropic.com
2. Sign up for an account
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key (starts with `sk-ant-...`)

**Pricing:** ~$3-15 per million tokens

#### 3. Gmail App Password (FREE with Gmail account)
1. Go to Google Account Settings
2. Enable 2-Step Verification
3. Go to Security → App passwords
4. Generate password for "Mail"
5. Copy the 16-character password

---

## 📦 Installation

### 1. Create Project
```bash
mkdir claude-telegram-bot-webhook
cd claude-telegram-bot-webhook
npm init -y
```

### 2. Install Dependencies
```bash
npm install @anthropic-ai/sdk node-telegram-bot-api dotenv express cheerio axios nodemailer
```

### 3. Create Project Files

#### `package.json`
```json
{
  "name": "claude-telegram-bot-webhook",
  "version": "2.0.0",
  "description": "Claude Telegram Bot with News & Email - Webhook Mode",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "dev": "node index.js"
  },
  "dependencies": {
    "@anthropic-ai/sdk": "^0.32.1",
    "node-telegram-bot-api": "^0.66.0",
    "dotenv": "^16.4.5",
    "express": "^4.18.2",
    "cheerio": "^1.0.0-rc.12",
    "axios": "^1.6.0",
    "nodemailer": "^6.9.0"
  },
  "engines": {
    "node": ">=20.0.0"
  }
}
```

#### `.env`
```env
TELEGRAM_TOKEN=your_telegram_bot_token_here
ANTHROPIC_API_KEY=your_anthropic_api_key_here
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_gmail_app_password_here
PORT=3000
```

#### `.gitignore`
```
node_modules/
.env
.DS_Store
```

---

## 🧪 Testing Locally (Optional)

Local testing requires exposing your localhost to the internet.

### Using ngrok
```bash
# Install ngrok
npm install -g ngrok

# In terminal 1: Run the bot
npm start

# In terminal 2: Expose port 3000
ngrok http 3000

# Copy the https URL (e.g., https://abc123.ngrok.io)
# Set as environment variable
export RAILWAY_PUBLIC_DOMAIN=abc123.ngrok.io

# Restart the bot
```

---

## 🚂 Deploy to Railway (Recommended)

### Method 1: Using Railway CLI
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Initialize project
railway init

# Deploy
railway up

# Add environment variables
railway variables set TELEGRAM_TOKEN="your_token"
railway variables set ANTHROPIC_API_KEY="your_key"
railway variables set EMAIL_USER="your_email@gmail.com"
railway variables set EMAIL_PASSWORD="your_app_password"
```

### Method 2: Using GitHub (Recommended)
```bash
# Initialize git
git init
git add .
git commit -m "Initial commit - webhook version"

# Push to GitHub
git remote add origin https://github.com/yourusername/your-repo.git
git push -u origin main

# Then in Railway:
# 1. Go to railway.app/dashboard
# 2. Click "New Project"
# 3. Select "Deploy from GitHub"
# 4. Choose your repository
# 5. Railway auto-detects Node.js and deploys
```

### Add Environment Variables in Railway Dashboard

1. Go to your project in Railway
2. Click on your service
3. Go to **"Variables"** tab
4. Add all variables:
```
TELEGRAM_TOKEN=your_token_here
ANTHROPIC_API_KEY=your_anthropic_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
```

### Verify Deployment
```bash
# Check logs
railway logs

# You should see:
# ✅ Bot starting with webhook mode...
# 🚀 Server running on port 3000
# ✅ Webhook set to: https://your-app.railway.app/webhook/...
```

---

## 📊 File Structure
```
claude-telegram-bot-webhook/
├── index.js              # Main bot code with webhook
├── tools.js              # News scraper & email functions
├── package.json          # Dependencies
├── .env                  # Environment variables (not committed)
├── .gitignore           # Git ignore rules
└── README-WEBHOOK.md    # This file
```

---

## 💬 Usage Examples

### Normal Conversation
```
User: "Hello!"
Bot: "Hi! I'm Claude. I can help you with information, check BBC news, or send emails. How can I help you today?"
```

### News Scraping
```
User: "What's the latest news?"
Bot: "Let me check the latest BBC news for you..."
     [Bot scrapes BBC and returns top stories]

User: "Show me today's top stories"
Bot: [Returns formatted list of BBC articles with links]
```

### Email Sending
```
User: "Send an email to john@example.com with subject 'Meeting' and body 'Let's meet tomorrow at 3pm'"
Bot: "I'll send that email for you..."
     ✅ Email sent successfully!

User: "Email my boss saying I'll be late"
Bot: "I can help with that. What's your boss's email address?"
```

### Combined Example
```
User: "Check the news and email me a summary at my.email@example.com"
Bot: [Scrapes news] → [Composes summary] → [Sends email]
     "I've sent you an email with today's top news stories!"
```

---

## 🐛 Troubleshooting

### Bot Not Responding After Deployment

**Problem:** Bot doesn't reply to messages on Railway

**Solutions:**
1. Check Railway logs: `railway logs`
2. Verify webhook is set correctly:
```javascript
   // Create check-webhook.js
   require('dotenv').config();
   const TelegramBot = require('node-telegram-bot-api');
   const bot = new TelegramBot(process.env.TELEGRAM_TOKEN);
   
   bot.getWebHookInfo().then(info => {
     console.log('Webhook Info:', info);
   });
```
   Run: `node check-webhook.js`
3. Ensure environment variables are set in Railway dashboard
4. Check Railway service is "Active" (green)


**Problem:** Bot doesn't reply to messages on Railway
**Solution 1** : Set Webhook Manually (Quick Fix)
Step 1: Delete Old Webhook
```Open your browser and go to this URL (replace with your token):
https://api.telegram.org/bot8369575534:AAHQ9uD8V35HmfQb-IueCBYzNemRPAxmjeA/deleteWebhook
You should see:
json{"ok":true,"result":true,"description":"Webhook was deleted"}```


### Step 2: Set New Webhook

Go to this URL (replace with your token):
```
https://api.telegram.org/bot8369575534:AAHQ9uD8V35HmfQb-IueCBYzNemRPAxmjeA/setWebhook?url=https://claudebottelegram-production.up.railway.app/webhook/8369575534:AAHQ9uD8V35HmfQb-IueCBYzNemRPAxmjeA
You should see:
json{"ok":true,"result":true,"description":"Webhook was set"}
```
### Email Not Sending

**Problem:** Email functionality doesn't work

**Solutions:**
- Verify Gmail App Password (not regular password)
- Check "Less secure app access" setting in Gmail
- For other providers (Outlook, SendGrid), update transporter config in `tools.js`
- Check Railway environment variables are set correctly
- Test email configuration locally first

### BBC Scraper Not Working

**Problem:** News scraping returns empty or errors

**Solutions:**
- BBC may have changed HTML structure
- Check internet connectivity on Railway
- Try alternative news sources
- Use web_search tool as fallback
- Update CSS selectors in `tools.js` if needed

### Node.js Version Error

**Problem:** `ReferenceError: File is not defined`

**Solution:**
Ensure `package.json` has:
```json
"engines": {
  "node": ">=20.0.0"
}
```

### Webhook Not Setting

**Problem:** Logs show error setting webhook

**Solutions:**
1. Delete old webhook first:
```javascript
   await bot.deleteWebHook();
```
2. Check Railway provides public domain
3. Verify webhook URL format is correct
4. Try redeploying

---

## 🔧 Configuration

### Using Different Email Providers

#### Outlook/Hotmail
```javascript
const transporter = nodemailer.createTransporter({
  service: 'hotmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});
```

#### Custom SMTP
```javascript
const transporter = nodemailer.createTransporter({
  host: 'smtp.example.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});
```

#### SendGrid
```javascript
const transporter = nodemailer.createTransport({
  host: 'smtp.sendgrid.net',
  port: 587,
  auth: {
    user: 'apikey',
    pass: process.env.SENDGRID_API_KEY
  }
});
```

### Alternative News Sources
```javascript
// In tools.js, add new function:
async function scrapeOtherNews() {
  const response = await axios.get('https://other-news-site.com');
  // ... parse and return articles
}
```

---

## 📈 Monitoring

### Check Bot Health
```bash
# View live logs
railway logs

# Check webhook status
curl https://your-app.railway.app/

# Response should be: "Bot is running! 🤖"
```

### Monitor API Usage

- **Anthropic:** https://console.anthropic.com/usage
- **Railway:** Dashboard shows resource usage

---

## 🔄 Comparison with Polling Version

| Feature | Polling Version | Webhook Version |
|---------|----------------|-----------------|
| **Connection** | Bot polls Telegram | Telegram pushes to bot |
| **Reliability** | ❌ Prone to timeouts | ✅ Stable |
| **Production** | ❌ Not recommended | ✅ Recommended |
| **Setup** | Simpler | Requires Express |
| **Local Testing** | ✅ Easy | Requires ngrok |
| **Cloud Deployment** | ❌ Connection issues | ✅ Works well |
| **Features** | Basic chat | Chat + News + Email |

---

## 📝 Notes

- Webhook mode is more reliable on cloud platforms
- Claude's tool use automatically decides when to scrape news or send emails
- Keep all credentials secure
- Monitor costs regularly

---

## 📞 Support Resources

- **Telegram Bot API:** https://core.telegram.org/bots/api
- **Anthropic Documentation:** https://docs.anthropic.com
- **Railway Documentation:** https://docs.railway.app
- **Nodemailer Documentation:** https://nodemailer.com

---

**Version:** 2.0.0 (Webhook Mode with Tools)  
**Last Updated:** February 2026  
**Status:** Production Ready ✅