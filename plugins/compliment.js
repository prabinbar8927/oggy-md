
const { plugin, mode } = require('../lib');

const compliments = [
  "You're absolutely amazing! ✨",
  "Your smile could light up the whole world! 😊",
  "You have such a beautiful soul! 💖",
  "You're incredibly talented! 🌟",
  "You make the world a better place! 🌍",
  "You're one of a kind! 🦋",
  "Your kindness is contagious! 💕",
  "You're stronger than you think! 💪",
  "You have great taste in everything! 👌",
  "You're a ray of sunshine! ☀️",
  "You're absolutely fantastic! 🎉",
  "Your creativity is inspiring! 🎨",
  "You have such a positive energy! ⚡",
  "You're truly special! 💎",
  "You light up every room you enter! 💡"
];

plugin({
  pattern: 'compliment ?(.*)',
  desc: 'Give someone a nice compliment',
  react: '💖',
  fromMe: mode,
  type: 'fun'
}, async (message, match) => {
  const target = match || (message.reply_message?.sender ? '@' + message.reply_message.sender.split('@')[0] : 'you');
  const randomCompliment = compliments[Math.floor(Math.random() * compliments.length)];
  
  const response = `*💖 COMPLIMENT TIME 💖*

Hey ${target}! 

${randomCompliment}

*Keep being awesome!* 🌟

━━━━━━━━━━━━━━━━━━━━
*OGGY-MD* | Spreading love! 💕`;

  const options = {
    contextInfo: {
      mentionedJid: message.reply_message?.sender ? [message.reply_message.sender] : []
    }
  };

  await message.send(response, options);
});
