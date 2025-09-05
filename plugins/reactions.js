const {
    plugin,
    mode,
    fetchGif,
    gifToVideo
} = require('../lib');
const axios = require('axios');

// Sleep/Kiss reactions
plugin({
    pattern: 'sleep ?(.*)',
    desc: 'Send a sleeping reaction GIF',
    react: '😴',
    type: 'fun',
    fromMe: mode
}, async (message, match) => {
    try {
        let sender = `@${message.sender.split("@")[0]}`;
        let mentionedUser = message.mention[0] || (message.reply_message && message.reply_message.sender);

        let msg = mentionedUser
            ? `${sender} is sleeping next to @${mentionedUser.split("@")[0]} 💤`
            : `${sender} is going to sleep! 😴`;

        const apiUrl = "https://api.waifu.pics/sfw/sleep";
        let res = await axios.get(apiUrl);
        let gifUrl = res.data.url;

        let gifBuffer = await fetchGif(gifUrl);
        let videoBuffer = await gifToVideo(gifBuffer);

        await message.send(videoBuffer, {
            caption: `${msg}\n\n*© OGGY-MD*`,
            gifPlayback: true,
            mentions: [message.sender, mentionedUser].filter(Boolean)
        }, 'video');
    } catch (error) {
        await message.send(`❌ *Error:* ${error.message}`);
    }
});

plugin({
    pattern: 'kiss ?(.*)',
    desc: 'Send a kiss reaction GIF',
    react: '💋',
    type: 'fun',
    fromMe: mode
}, async (message, match) => {
    try {
        let sender = `@${message.sender.split("@")[0]}`;
        let mentionedUser = message.mention[0] || (message.reply_message && message.reply_message.sender);

        let msg = mentionedUser
            ? `${sender} kissed @${mentionedUser.split("@")[0]} 💋`
            : `${sender} is sending kisses! 😘`;

        const apiUrl = "https://api.waifu.pics/sfw/kiss";
        let res = await axios.get(apiUrl);
        let gifUrl = res.data.url;

        let gifBuffer = await fetchGif(gifUrl);
        let videoBuffer = await gifToVideo(gifBuffer);

        await message.send(videoBuffer, {
            caption: `${msg}\n\n*© OGGY-MD*`,
            gifPlayback: true,
            mentions: [message.sender, mentionedUser].filter(Boolean)
        }, 'video');
    } catch (error) {
        await message.send(`❌ *Error:* ${error.message}`);
    }
});

// Slap reaction
plugin({
    pattern: 'slap ?(.*)',
    desc: 'Send a slap reaction GIF',
    react: '👋',
    type: 'fun',
    fromMe: mode
}, async (message, match) => {
    try {
        let sender = `@${message.sender.split("@")[0]}`;
        let mentionedUser = message.mention[0] || (message.reply_message && message.reply_message.sender);

        let msg = mentionedUser
            ? `${sender} slapped @${mentionedUser.split("@")[0]} 👋`
            : `${sender} is slapping the air! 😅`;

        const apiUrl = "https://api.waifu.pics/sfw/slap";
        let res = await axios.get(apiUrl);
        let gifUrl = res.data.url;

        let gifBuffer = await fetchGif(gifUrl);
        let videoBuffer = await gifToVideo(gifBuffer);

        await message.send(videoBuffer, {
            caption: `${msg}\n\n*© OGGY-MD*`,
            gifPlayback: true,
            mentions: [message.sender, mentionedUser].filter(Boolean)
        }, 'video');
    } catch (error) {
        await message.send(`❌ *Error:* ${error.message}`);
    }
});

// Kick reaction
plugin({
    pattern: 'kickr ?(.*)',
    desc: 'Send a kick reaction GIF',
    react: '🦵',
    type: 'fun',
    fromMe: mode
}, async (message, match) => {
    try {
        let sender = `@${message.sender.split("@")[0]}`;
        let mentionedUser = message.mention[0] || (message.reply_message && message.reply_message.sender);

        let msg = mentionedUser
            ? `${sender} kicked @${mentionedUser.split("@")[0]} 🦵`
            : `${sender} is kicking around! 😤`;

        const apiUrl = "https://api.waifu.pics/sfw/kick";
        let res = await axios.get(apiUrl);
        let gifUrl = res.data.url;

        let gifBuffer = await fetchGif(gifUrl);
        let videoBuffer = await gifToVideo(gifBuffer);

        await message.send(videoBuffer, {
            caption: `${msg}\n\n*© OGGY-MD*`,
            gifPlayback: true,
            mentions: [message.sender, mentionedUser].filter(Boolean)
        }, 'video');
    } catch (error) {
        await message.send(`❌ *Error:* ${error.message}`);
    }
});

// Happy reaction
plugin({
    pattern: 'happy ?(.*)',
    desc: 'Send a happy reaction GIF',
    react: '😊',
    type: 'fun',
    fromMe: mode
}, async (message, match) => {
    try {
        let sender = `@${message.sender.split("@")[0]}`;
        let mentionedUser = message.mention[0] || (message.reply_message && message.reply_message.sender);

        let msg = mentionedUser
            ? `${sender} is happy because of @${mentionedUser.split("@")[0]} 😊`
            : `${sender} is feeling happy! 🌟`;

        const apiUrl = "https://api.waifu.pics/sfw/happy";
        let res = await axios.get(apiUrl);
        let gifUrl = res.data.url;

        let gifBuffer = await fetchGif(gifUrl);
        let videoBuffer = await gifToVideo(gifBuffer);

        await message.send(videoBuffer, {
            caption: `${msg}\n\n*© OGGY-MD*`,
            gifPlayback: true,
            mentions: [message.sender, mentionedUser].filter(Boolean)
        }, 'video');
    } catch (error) {
        await message.send(`❌ *Error:* ${error.message}`);
    }
});

// Wink reaction
plugin({
    pattern: 'wink ?(.*)',
    desc: 'Send a wink reaction GIF',
    react: '😉',
    type: 'fun',
    fromMe: mode
}, async (message, match) => {
    try {
        let sender = `@${message.sender.split("@")[0]}`;
        let mentionedUser = message.mention[0] || (message.reply_message && message.reply_message.sender);

        let msg = mentionedUser
            ? `${sender} winked at @${mentionedUser.split("@")[0]} 😉`
            : `${sender} is winking! 😏`;

        const apiUrl = "https://api.waifu.pics/sfw/wink";
        let res = await axios.get(apiUrl);
        let gifUrl = res.data.url;

        let gifBuffer = await fetchGif(gifUrl);
        let videoBuffer = await gifToVideo(gifBuffer);

        await message.send(videoBuffer, {
            caption: `${msg}\n\n*© OGGY-MD*`,
            gifPlayback: true,
            mentions: [message.sender, mentionedUser].filter(Boolean)
        }, 'video');
    } catch (error) {
        await message.send(`❌ *Error:* ${error.message}`);
    }
});

// Poke reaction
plugin({
    pattern: 'poke ?(.*)',
    desc: 'Send a poke reaction GIF',
    react: '👉',
    type: 'fun',
    fromMe: mode
}, async (message, match) => {
    try {
        let sender = `@${message.sender.split("@")[0]}`;
        let mentionedUser = message.mention[0] || (message.reply_message && message.reply_message.sender);

        let msg = mentionedUser
            ? `${sender} poked @${mentionedUser.split("@")[0]} 👉`
            : `${sender} is poking everyone! 👆`;

        const apiUrl = "https://api.waifu.pics/sfw/poke";
        let res = await axios.get(apiUrl);
        let gifUrl = res.data.url;

        let gifBuffer = await fetchGif(gifUrl);
        let videoBuffer = await gifToVideo(gifBuffer);

        await message.send(videoBuffer, {
            caption: `${msg}\n\n*© OGGY-MD*`,
            gifPlayback: true,
            mentions: [message.sender, mentionedUser].filter(Boolean)
        }, 'video');
    } catch (error) {
        await message.send(`❌ *Error:* ${error.message}`);
    }
});

// Dance reaction
plugin({
    pattern: 'dance ?(.*)',
    desc: 'Send a dance reaction GIF',
    react: '💃',
    type: 'fun',
    fromMe: mode
}, async (message, match) => {
    try {
        let sender = `@${message.sender.split("@")[0]}`;
        let mentionedUser = message.mention[0] || (message.reply_message && message.reply_message.sender);

        let msg = mentionedUser
            ? `${sender} is dancing with @${mentionedUser.split("@")[0]} 💃🕺`
            : `${sender} is dancing! 🎵`;

        const apiUrl = "https://api.waifu.pics/sfw/dance";
        let res = await axios.get(apiUrl);
        let gifUrl = res.data.url;

        let gifBuffer = await fetchGif(gifUrl);
        let videoBuffer = await gifToVideo(gifBuffer);

        await message.send(videoBuffer, {
            caption: `${msg}\n\n*© OGGY-MD*`,
            gifPlayback: true,
            mentions: [message.sender, mentionedUser].filter(Boolean)
        }, 'video');
    } catch (error) {
        await message.send(`❌ *Error:* ${error.message}`);
    }
});

// Cringe reaction
plugin({
    pattern: 'cringe ?(.*)',
    desc: 'Send a cringe reaction GIF',
    react: '😬',
    type: 'fun',
    fromMe: mode
}, async (message, match) => {
    try {
        let sender = `@${message.sender.split("@")[0]}`;
        let mentionedUser = message.mention[0] || (message.reply_message && message.reply_message.sender);

        let msg = mentionedUser
            ? `${sender} finds @${mentionedUser.split("@")[0]} cringe 😬`
            : `${sender} is cringing! 🤢`;

        const apiUrl = "https://api.waifu.pics/sfw/cringe";
        let res = await axios.get(apiUrl);
        let gifUrl = res.data.url;

        let gifBuffer = await fetchGif(gifUrl);
        let videoBuffer = await gifToVideo(gifBuffer);

        await message.send(videoBuffer, {
            caption: `${msg}\n\n*© OGGY-MD*`,
            gifPlayback: true,
            mentions: [message.sender, mentionedUser].filter(Boolean)
        }, 'video');
    } catch (error) {
        await message.send(`❌ *Error:* ${error.message}`);
    }
});

// Bite reaction
plugin({
    pattern: 'bite ?(.*)',
    desc: 'Send a bite reaction GIF',
    react: '🦷',
    type: 'fun',
    fromMe: mode
}, async (message, match) => {
    try {
        let sender = `@${message.sender.split("@")[0]}`;
        let mentionedUser = message.mention[0] || (message.reply_message && message.reply_message.sender);

        let msg = mentionedUser
            ? `${sender} bit @${mentionedUser.split("@")[0]} 🦷`
            : `${sender} is biting the air! 😤`;

        const apiUrl = "https://api.waifu.pics/sfw/bite";
        let res = await axios.get(apiUrl);
        let gifUrl = res.data.url;

        let gifBuffer = await fetchGif(gifUrl);
        let videoBuffer = await gifToVideo(gifBuffer);

        await message.send(videoBuffer, {
            caption: `${msg}\n\n*© OGGY-MD*`,
            gifPlayback: true,
            mentions: [message.sender, mentionedUser].filter(Boolean)
        }, 'video');
    } catch (error) {
        await message.send(`❌ *Error:* ${error.message}`);
    }
});

// Kill reaction (playful)
plugin({
    pattern: 'kill ?(.*)',
    desc: 'Send a kill reaction GIF (playful)',
    react: '💀',
    type: 'fun',
    fromMe: mode
}, async (message, match) => {
    try {
        let sender = `@${message.sender.split("@")[0]}`;
        let mentionedUser = message.mention[0] || (message.reply_message && message.reply_message.sender);

        let msg = mentionedUser
            ? `${sender} playfully killed @${mentionedUser.split("@")[0]} 💀`
            : `${sender} is on a rampage! 😈`;

        const apiUrl = "https://api.waifu.pics/sfw/kill";
        let res = await axios.get(apiUrl);
        let gifUrl = res.data.url;

        let gifBuffer = await fetchGif(gifUrl);
        let videoBuffer = await gifToVideo(gifBuffer);

        await message.send(videoBuffer, {
            caption: `${msg}\n\n⚠️ *Just for fun - no real harm!*\n*© OGGY-MD*`,
            gifPlayback: true,
            mentions: [message.sender, mentionedUser].filter(Boolean)
        }, 'video');
    } catch (error) {
        await message.send(`❌ *Error:* ${error.message}`);
    }
});

// Smile reaction
plugin({
    pattern: 'smile ?(.*)',
    desc: 'Send a smile reaction GIF',
    react: '😊',
    type: 'fun',
    fromMe: mode
}, async (message, match) => {
    try {
        let sender = `@${message.sender.split("@")[0]}`;
        let mentionedUser = message.mention[0] || (message.reply_message && message.reply_message.sender);

        let msg = mentionedUser
            ? `${sender} smiled at @${mentionedUser.split("@")[0]} 😊`
            : `${sender} is smiling! ✨`;

        const apiUrl = "https://api.waifu.pics/sfw/smile";
        let res = await axios.get(apiUrl);
        let gifUrl = res.data.url;

        let gifBuffer = await fetchGif(gifUrl);
        let videoBuffer = await gifToVideo(gifBuffer);

        await message.send(videoBuffer, {
            caption: `${msg}\n\n*© OGGY-MD*`,
            gifPlayback: true,
            mentions: [message.sender, mentionedUser].filter(Boolean)
        }, 'video');
    } catch (error) {
        await message.send(`❌ *Error:* ${error.message}`);
    }
});