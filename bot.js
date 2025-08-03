const TelegramBot = require('node-telegram-bot-api');
const fs = require('fs');
const path = require('path');

const token = '
          8072025745:AAFoqYDLmsztbyu_QJDHFAcPBWWRRCYMAVs
        ';
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;

  const options = {
    reply_markup: {
      inline_keyboard: [
        [{ text: '📷 පින්තූරයක්', callback_data: 'photo' }],
        [{ text: '🔗 Video Link එකක්', callback_data: 'link' }],
        [{ text: '📦 APK එකක්', callback_data: 'apk' }]
      ]
    }
  };

  bot.sendMessage(chatId, "ආයුබෝවන්! ඔබට පහත පහසුකම් තිබේ:", options);
});

bot.on('callback_query', (query) => {
  const chatId = query.message.chat.id;
  const data = query.data;

  if (data === 'photo') {
    const photoPath = path.join(__dirname, 'images', 'funny1.jpg');
    bot.sendPhoto(chatId, photoPath, { caption: "😄 මෙන්න එකක්!" });
  }

  if (data === 'link') {
    bot.sendMessage(chatId, "🤣 https://youtube.com/shorts/exampleFunnyVideo");
  }

  if (data === 'apk') {
    const filePath = path.join(__dirname, 'files', 'sample.apk');
    bot.sendDocument(chatId, filePath, {}, {
      filename: 'funnyApp.apk',
      contentType: 'application/vnd.android.package-archive'
    });
  }

  bot.answerCallbackQuery(query.id); // To avoid loading forever
});
