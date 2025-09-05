
const { plugin, mode } = require('../lib');

const pickupLines = [
  "Are you a magician? Because whenever I look at you, everyone else disappears! ✨",
  "Do you have a Band-Aid? Because I just scraped my knee falling for you! 💕",
  "Are you WiFi? Because I'm feeling a connection! 📶",
  "Is your name Google? Because you have everything I've been searching for! 🔍",
  "Are you a camera? Because every time I look at you, I smile! 📸",
  "Do you believe in love at first sight, or should I walk by again? 👀",
  "Are you a parking ticket? Because you've got 'FINE' written all over you! 🎫",
  "Is your dad a boxer? Because you're a knockout! 🥊",
  "Are you made of copper and tellurium? Because you're Cu-Te! ⚗️",
  "Do you have a map? Because I just got lost in your eyes! 🗺️"
];

plugin({
  pattern: 'pickup',
  desc: 'Get a cheesy pickup line',
  react: '😍',
  fromMe: mode,
  type: 'fun'
}, async (message, match) => {
  const randomLine = pickupLines[Math.floor(Math.random() * pickupLines.length)];
  
  const response = `*😍 PICKUP LINE ALERT 😍*

${randomLine}

*Warning: Cheese levels are high!* 🧀

━━━━━━━━━━━━━━━━━━━━
*OGGY-MD* | Your wingman! 😎`;

  await message.send(response);
});
