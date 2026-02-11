require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const Anthropic = require('@anthropic-ai/sdk');
const { scrapeBBCNews, sendEmail } = require('./tools');
const express = require('express');

const token = process.env.TELEGRAM_TOKEN;
const app = express();
const PORT = process.env.PORT || 3000;

// Initialize bot WITHOUT polling
const bot = new TelegramBot(token);

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

console.log('✅ Bot starting with webhook mode...');

// Middleware
app.use(express.json());

// Define tools for Claude
const tools = [
  {
    name: "get_bbc_news",
    description: "Fetches the latest top stories from BBC News. Use this when the user asks about news, current events, or what's happening in the world.",
    input_schema: {
      type: "object",
      properties: {
        topic: {
          type: "string",
          description: "The news topic (optional, defaults to 'top stories')"
        }
      },
      required: []
    }
  },
  {
    name: "send_email",
    description: "Sends an email to a specified recipient. Use this when the user asks to send an email or message someone via email.",
    input_schema: {
      type: "object",
      properties: {
        to: {
          type: "string",
          description: "The recipient's email address"
        },
        subject: {
          type: "string",
          description: "The email subject line"
        },
        body: {
          type: "string",
          description: "The email body/content"
        }
      },
      required: ["to", "subject", "body"]
    }
  }
];

// Process message function
async function processMessage(msg) {
  const chatId = msg.chat.id;
  const userName = msg.from.first_name;
  const userMessage = msg.text;

  if (!userMessage) return; // Skip non-text messages

  console.log(`📩 Message from ${userName}: ${userMessage}`);

  try {
    await bot.sendChatAction(chatId, 'typing');

    let messages = [{ role: 'user', content: userMessage }];
    
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2048,
      tools: tools,
      messages: messages
    });

    // Process tool use
    if (response.stop_reason === 'tool_use') {
      const toolUse = response.content.find(block => block.type === 'tool_use');
      
      if (toolUse) {
        console.log(`🔧 Tool called: ${toolUse.name}`);
        
        let toolResult;
        
        if (toolUse.name === 'get_bbc_news') {
          const articles = await scrapeBBCNews(toolUse.input.topic);
          toolResult = JSON.stringify(articles);
        } else if (toolUse.name === 'send_email') {
          const result = await sendEmail(
            toolUse.input.to,
            toolUse.input.subject,
            toolUse.input.body
          );
          toolResult = JSON.stringify(result);
        }
        
        messages.push({
          role: 'assistant',
          content: response.content
        });
        
        messages.push({
          role: 'user',
          content: [
            {
              type: 'tool_result',
              tool_use_id: toolUse.id,
              content: toolResult
            }
          ]
        });
        
        const finalResponse = await anthropic.messages.create({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 2048,
          tools: tools,
          messages: messages
        });
        
        const textContent = finalResponse.content.find(block => block.type === 'text');
        if (textContent) {
          await bot.sendMessage(chatId, textContent.text);
          console.log(`✅ Response sent`);
        }
      }
    } else {
      const textContent = response.content.find(block => block.type === 'text');
      if (textContent) {
        await bot.sendMessage(chatId, textContent.text);
        console.log(`✅ Response sent`);
      }
    }
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    await bot.sendMessage(chatId, `Sorry, I encountered an error: ${error.message}`);
  }
}

// Health check endpoint
app.get('/', (req, res) => {
  res.send('Bot is running! 🤖');
});

// Webhook endpoint
app.post(`/webhook/${token}`, (req, res) => {
  const msg = req.body.message;
  
  if (msg) {
    processMessage(msg);
  }
  
  res.sendStatus(200);
});

// Start server
app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`);
  
  // Set webhook URL (Railway provides this automatically)
  const webhookUrl = process.env.RAILWAY_PUBLIC_DOMAIN 
    ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}/webhook/${token}`
    : `http://localhost:${PORT}/webhook/${token}`;
  
  try {
    await bot.setWebHook(webhookUrl);
    console.log(`✅ Webhook set to: ${webhookUrl}`);
  } catch (error) {
    console.error('❌ Error setting webhook:', error.message);
  }
});