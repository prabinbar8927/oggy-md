
const { plugin, mode, config } = require('../lib');

plugin({
  pattern: 'ai ?(.*)',
  desc: 'Chat with AI using Gemini',
  react: '🤖',
  fromMe: mode,
  type: 'ai'
}, async (message, match) => {
  try {
    if (!config.GEMINI_API_KEY) {
      return await message.send('*❌ Gemini API key not configured!*\n\nGet your API key from: https://aistudio.google.com/apikey');
    }

    const query = match || (message.reply_message ? message.reply_message.text : null);
    if (!query) {
      return await message.send('*🤖 AI Assistant*\n\nUsage: `.ai your question`\n\nExample: `.ai What is the capital of France?`');
    }

    await message.send('🤖 *Thinking...*');

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${config.GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: query }]
        }]
      })
    });

    const data = await response.json();
    
    if (data.candidates && data.candidates[0]) {
      const aiResponse = data.candidates[0].content.parts[0].text;
      
      const formattedResponse = `🤖 *AI Response*\n\n${aiResponse}\n\n━━━━━━━━━━━━━━━━━━━━\n*OGGY-MD* | AI Assistant 🧠`;
      
      await message.send(formattedResponse);
    } else {
      await message.send('❌ *Error getting AI response. Please try again.*');
    }
  } catch (error) {
    console.error('AI Error:', error);
    await message.send('❌ *AI service temporarily unavailable.*');
  }
});
