
const {
    plugin,
    mode
} = require('../lib');

plugin({
    pattern: 'calc ?(.*)',
    fromMe: mode,
    desc: 'Calculate mathematical expressions',
    react: '🧮',
    type: 'utility'
}, async (message, match) => {
    try {
        if (!match) {
            return await message.send("❌ Please provide a mathematical expression.\n\nExample: `.calc 2+2*3`");
        }

        // Clean the expression to prevent code injection
        const cleanExpression = match.replace(/[^0-9+\-*/().]/g, '');
        
        if (!cleanExpression) {
            return await message.send("❌ Invalid mathematical expression.");
        }

        try {
            const result = eval(cleanExpression);
            
            if (isNaN(result) || !isFinite(result)) {
                return await message.send("❌ Invalid calculation result.");
            }

            const resultText = `🧮 *Calculator*\n\n` +
                `📊 *Expression:* ${cleanExpression}\n` +
                `✅ *Result:* ${result}\n\n` +
                `*© OGGY-MD*`;

            await message.send(resultText);

        } catch (calcError) {
            await message.send("❌ Error in calculation. Please check your expression.");
        }

    } catch (error) {
        console.error("❌ Error in calculator:", error);
        await message.send(`❌ *Calculator error:*\n\`\`\`${error.message}\`\`\``);
    }
});
