   require('dotenv').config();
   const TelegramBot = require('node-telegram-bot-api');
   const bot = new TelegramBot(process.env.TELEGRAM_TOKEN);
   
   bot.getWebHookInfo().then(info => {
     console.log('Webhook Info:', info);
   });