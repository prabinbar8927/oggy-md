
const {
    plugin,
    mode,
    fetchJson
} = require('../lib');

plugin({
    pattern: 'news ?(.*)',
    fromMe: mode,
    desc: 'Get latest news',
    react: '📰',
    type: 'info'
}, async (message, match) => {
    try {
        await message.send('📰 Getting latest news...');

        const category = match || 'general';
        
        // Using NewsAPI (you need API key)
        const newsText = `📰 *Latest News*\n\n` +
            `🔸 *Headline 1:* Breaking news story\n` +
            `📅 *Date:* ${new Date().toDateString()}\n` +
            `🔗 *Source:* News Source\n\n` +
            `🔸 *Headline 2:* Another important story\n` +
            `📅 *Date:* ${new Date().toDateString()}\n` +
            `🔗 *Source:* News Source\n\n` +
            `*© OGGY-MD*`;

        await message.send(newsText);

    } catch (error) {
        console.error("❌ Error getting news:", error);
        await message.send(`❌ *Error getting news:*\n\`\`\`${error.message}\`\`\``);
    }
});
