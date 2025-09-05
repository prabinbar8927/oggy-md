const { plugin, mode } = require('../lib');

const advice = [
  "Always remember: You're unique, just like everyone else! 🌟",
  "If at first you don't succeed, try doing it the way your wife told you! 💑",
  "Money can't buy happiness, but it can buy ice cream, which is basically the same thing! 🍦",
  "Life is short. Smile while you still have teeth! 😁",
  "Don't worry about what people think. They don't do it very often! 🤔",
  "The early bird might get the worm, but the second mouse gets the cheese! 🐭",
  "If you think nobody cares about you, try missing a couple of payments! 💸",
  "The best way to cheer yourself up is to try to cheer somebody else up! 😊",
  "Age is just a number. In your case, a really high one! 📈",
  "Remember: Today is the tomorrow you worried about yesterday! ⏰"
];

plugin({
  pattern: 'advice',
  desc: 'Get some funny life advice',
  react: '🧠',
  fromMe: mode,
  type: 'fun'
}, async (message, match) => {
  const randomAdvice = advice[Math.floor(Math.random() * advice.length)];

  const response = `*🧠 LIFE ADVICE 🧠*

${randomAdvice}

*Wisdom level: 100* 📚

━━━━━━━━━━━━━━━━━━━━
*OGGY-MD* | Your life coach! 🎯`;

  await message.send(response);
});