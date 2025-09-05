const { plugin, commands, mode } = require('../lib');
const { BOT_INFO, PREFIX }  = require('../config');
const { version }   = require('../package.json');
const { isUrls }    = require('../lib/extra');
const os            = require('os');

const runtime = secs => {
  const pad = s => s.toString().padStart(2, '0');
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = Math.floor(secs % 60);
  return `${pad(h)}h ${pad(m)}m ${pad(s)}s`;
};

const readMore = String.fromCharCode(8206).repeat(4001);

plugin({
  pattern: 'menu|list',
  desc: 'Displays the command menu',
  type: 'whatsapp',
  fromMe: mode
}, async (message) => {
  const [botName, rawMediaUrl] = BOT_INFO.split(';');
  const mediaUrl = rawMediaUrl?.replace(/&gif/g, '');
  const isGif = rawMediaUrl?.includes('&gif');
  const userName = message.pushName || 'User';
  const usedGB = ((os.totalmem() - os.freemem()) / 1073741824).toFixed(2);
  const totGB  = (os.totalmem() / 1073741824).toFixed(2);
  const ram    = `${usedGB} / ${totGB} GB`;

  let menuText = `
┏━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃    🤖 *${botName}* 🤖    
┣━━━━━━━━━━━━━━━━━━━━━━━━━┫
┃ 🔥 *Runtime:* ${runtime(process.uptime())}
┃ 🌐 *Mode:* ${mode ? 'Private' : 'Public'}
┃ 💫 *Prefix:* ${PREFIX}
┃ 💾 *RAM:* ${ram}
┃ 🚀 *Version:* v${version}
┃ 👤 *User:* ${userName}
┗━━━━━━━━━━━━━━━━━━━━━━━━━┛

${readMore}
✨━━━━━━━━━━━━━━━━━━━━━━━━━━✨
        🌟 *COMMAND MENU* 🌟
✨━━━━━━━━━━━━━━━━━━━━━━━━━━✨
`;

  let cmnd = [], category = [];

  for (const command of commands) {
    const cmd = command.pattern?.toString().match(/(\W*)([A-Za-züşiğöç1234567890]*)/)?.[2];
    if (!command.dontAddCommandList && cmd) {
      const type = (command.type || "misc").toUpperCase();
      cmnd.push({ cmd, type });
      if (!category.includes(type)) category.push(type);
    }
  }

  const BOT_INFO_FONT = process.env.BOT_INFO_FONT || '0;0';
  const [typFont, ptrnFont] = BOT_INFO_FONT.split(';').map(f => isNaN(f) || parseInt(f) > 35 ? null : f);

  for (const cat of category.sort()) {
    const typeTitle = typFont && typFont !== '0'
      ? await fancy(cat, parseInt(typFont))
      : `${cat}`;

    // Category header with emoji
    const categoryEmoji = {
      'WHATSAPP': '📱',
      'INFO': 'ℹ️',
      'MISC': '🔧',
      'MEDIA': '🎭',
      'GROUP': '👥',
      'SYSTEM': '⚙️',
      'DOWNLOAD': '📥'
    };

    const emoji = categoryEmoji[cat] || '📂';
    menuText += `\n╭─────────────────────╮\n`;
    menuText += `│   ${emoji} *${typeTitle}* ${emoji}   \n`;
    menuText += `╰─────────────────────╯\n`;

    for (const { cmd, type } of cmnd.filter(c => c.type === cat)) {
      const styled = ptrnFont && ptrnFont !== '0'
        ? await fancy(cmd.trim(), parseInt(ptrnFont))
        : `${cmd}`;
      menuText += `┃ ▸ *${styled}*\n`;
    }
    menuText += `┗━━━━━━━━━━━━━━━━━━━━━━━┛\n`;
  }

  menuText += `
╔════════════════════════════╗
║  💖 Made with ❤️ by OGGY-MD  ║
║     🌟 Powered by Node.js 🌟    ║
╚════════════════════════════╝

*© OGGY-MD*
✨ *Type* ${PREFIX}[command] *to use any command*
🔥 *Join our support group for updates!*`;

 try {
  if (mediaUrl && isUrls(mediaUrl)) {
    const opts = {
      video: { url: mediaUrl },
      gifPlayback: true, 
      caption: menuText,
      mimetype: 'video/mp4' 
    };


await message.client.sendMessage(message.jid, {
  video: { url: mediaUrl },
  gifPlayback: true, 
  caption: menuText,
  mimetype: "video/mp4"
         });

  } else {
    await message.send(menuText, {
            contextInfo: {
                externalAdReply: {
                    title: '© OGGY-MD',
                    body: 'Advanced WhatsApp Bot by OGGY-MD',
                    thumbnailUrl: 'https://i.imgur.com/DyLAuEh.jpg',
                    sourceUrl: 'https://github.com/prabinbashyal',
                    mediaType: 1,
                    renderLargerThumbnail: true
                }
            }
        });
  }
} catch (err) {
  console.error('❌ Menu send error:', err);
  await message.send(
    menuText + `\n\n⚠️ *Media failed to load, sending text only.*`
  );
 }
});