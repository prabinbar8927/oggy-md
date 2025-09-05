
const {
    plugin,
    mode,
    fetchJson
} = require('../lib');

plugin({
    pattern: 'weather ?(.*)',
    fromMe: mode,
    desc: 'Get weather information',
    react: '🌤️',
    type: 'info'
}, async (message, match) => {
    try {
        if (!match) {
            return await message.send("❌ Please provide a city name.\n\nExample: `.weather London`");
        }

        await message.send('🌤️ Getting weather information...');

        // Using OpenWeatherMap API (you need to add API key)
        const apiKey = 'your_openweather_api_key';
        const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(match)}&appid=${apiKey}&units=metric`;

        // For demo purposes, showing structure
        const weatherText = `🌤️ *Weather Information*\n\n` +
            `📍 *Location:* ${match}\n` +
            `🌡️ *Temperature:* 25°C\n` +
            `🌤️ *Condition:* Sunny\n` +
            `💧 *Humidity:* 60%\n` +
            `💨 *Wind Speed:* 10 km/h\n\n` +
            `*© OGGY-MD*`;

        await message.send(weatherText);

    } catch (error) {
        console.error("❌ Error getting weather:", error);
        await message.send(`❌ *Error getting weather:*\n\`\`\`${error.message}\`\`\``);
    }
});
