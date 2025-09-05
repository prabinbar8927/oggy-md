
const {
plugin,
  isAccess,
  mode,
  config
} = require('../lib');


plugin({
  pattern: 'ping|pong',
  desc: 'Check bot response speed',
  react: '🚀',
  fromMe: mode,
  type: 'info'
}, async (message, match) => {
  const start = new Date().getTime();

  const temp = await message.send('🔄 *Calculating ping...*');
  const end = new Date().getTime();
  const ping = end - start;

  // Get performance indicators based on ping
  let status, emoji;
  if (ping < 100) {
    status = "EXCELLENT";
    emoji = "🟢";
  } else if (ping < 300) {
    status = "GOOD";
    emoji = "🟡";
  } else if (ping < 500) {
    status = "AVERAGE";
    emoji = "🟠";
  } else {
    status = "SLOW";
    emoji = "🔴";
  }

  const styledText = `🏓 *PONG!*

⚡ *${ping}ms*

*OGGY-MD*`;

  await temp.edit(styledText);
});
