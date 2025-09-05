const { plugin, mode, runtime } = require('../lib');
const os = require('os');

plugin({
  pattern: 'system',
  desc: 'Get system information',
  react: '💻',
  fromMe: mode,
  type: 'info'
}, async (message) => {
  try {
    const totalMem = Math.round(os.totalmem() / 1024 / 1024);
    const freeMem = Math.round(os.freemem() / 1024 / 1024);
    const usedMem = totalMem - freeMem;
    const memUsage = Math.round((usedMem / totalMem) * 100);

    const cpuInfo = os.cpus();
    const uptime = process.uptime();

    const formatUptime = (seconds) => {
      const days = Math.floor(seconds / 86400);
      const hours = Math.floor((seconds % 86400) / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      const secs = Math.floor(seconds % 60);
      return `${days}d ${hours}h ${minutes}m ${secs}s`;
    };

    const response = `💻 *System Information*

*🏷️ Bot Name:* OGGY-MD
*📱 Platform:* ${os.platform()}
*🏗️ Architecture:* ${os.arch()}
*📊 Node Version:* ${process.version}

*💾 Memory Usage:*
• Total: ${totalMem} MB
• Used: ${usedMem} MB (${memUsage}%)
• Free: ${freeMem} MB

*⚡ CPU Information:*
• Cores: ${cpuInfo.length}
• Model: ${cpuInfo[0].model}

*⏱️ Uptime:*
• Bot: ${formatUptime(uptime)}
• System: ${formatUptime(os.uptime())}

*🌐 Network:*
• Hostname: ${os.hostname()}
• Load Average: ${os.loadavg().map(load => load.toFixed(2)).join(', ')}

━━━━━━━━━━━━━━━━━━━━
*OGGY-MD* | System Monitor 💻`;

    await message.send(response);
  } catch (error) {
    console.error('System Info Error:', error);
    await message.send('❌ *Failed to get system information.*');
  }
});

plugin({
  pattern: 'speed',
  desc: 'Test bot response speed',
  react: '⚡',
  fromMe: mode,
  type: 'info'
}, async (message) => {
  try {
    const start = Date.now();
    const temp = await message.send('⚡ *Testing speed...*');
    const end = Date.now();

    const responseTime = end - start;
    const networkStart = Date.now();

    // Test network speed with a simple HTTP request
    try {
      await fetch('https://www.google.com');
      const networkEnd = Date.now();
      const networkTime = networkEnd - networkStart;

      let responseStatus = '🟢 Excellent';
      if (responseTime > 1000) responseStatus = '🔴 Slow';
      else if (responseTime > 500) responseStatus = '🟡 Average';

      let networkStatus = '🟢 Excellent';
      if (networkTime > 2000) networkStatus = '🔴 Slow';
      else if (networkTime > 1000) networkStatus = '🟡 Average';

      const speedText = `⚡ *Speed Test Results*

*📱 Bot Response:* ${responseTime}ms ${responseStatus}
*🌐 Network Speed:* ${networkTime}ms ${networkStatus}

*📊 Performance:*
• Message Processing: ${responseTime < 500 ? 'Fast' : 'Normal'}
• Network Connection: ${networkTime < 1000 ? 'Fast' : 'Normal'}
• Overall Status: ${responseTime < 500 && networkTime < 1000 ? '🚀 Optimal' : '⚡ Good'}

━━━━━━━━━━━━━━━━━━━━
*OGGY-MD* | Speed Test ⚡`;

      await temp.edit(speedText);
    } catch (netError) {
      const speedText = `⚡ *Speed Test Results*

*📱 Bot Response:* ${responseTime}ms
*🌐 Network:* Connection Test Failed

━━━━━━━━━━━━━━━━━━━━
*OGGY-MD* | Speed Test ⚡`;

      await temp.edit(speedText);
    }
  } catch (error) {
    console.error('Speed Test Error:', error);
    await message.send('❌ *Failed to perform speed test.*');
  }
});