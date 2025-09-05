
const { plugin, mode, getBuffer } = require('../lib');

plugin({
  pattern: 'qr ?(.*)',
  desc: 'Generate QR code from text',
  react: '📱',
  fromMe: mode,
  type: 'tools'
}, async (message, match) => {
  try {
    const text = match || (message.reply_message ? message.reply_message.text : null);
    if (!text) {
      return await message.send('*📱 QR Code Generator*\n\nUsage: `.qr your text here`\n\nExample: `.qr Hello World`');
    }

    await message.send('📱 *Generating QR Code...*');

    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(text)}`;
    const qrBuffer = await getBuffer(qrUrl);

    const caption = `📱 *QR Code Generated*\n\n*Text:* ${text}\n\n━━━━━━━━━━━━━━━━━━━━\n*OGGY-MD* | QR Generator 📱`;

    await message.send(qrBuffer, { caption }, 'image');
  } catch (error) {
    console.error('QR Error:', error);
    await message.send('❌ *Failed to generate QR code.*');
  }
});

plugin({
  pattern: 'readqr',
  desc: 'Read QR code from image',
  react: '🔍',
  fromMe: mode,
  type: 'tools'
}, async (message) => {
  try {
    const media = message.reply_message?.image || message.reply_message?.document;
    if (!media) {
      return await message.send('*🔍 QR Code Reader*\n\nReply to an image containing a QR code with `.readqr`');
    }

    await message.send('🔍 *Reading QR Code...*');

    // Download the image
    const buffer = await message.reply_message.download();
    
    // Use a QR reading API service
    const formData = new FormData();
    formData.append('file', new Blob([buffer]), 'qr.jpg');
    
    const response = await fetch('https://api.qrserver.com/v1/read-qr-code/', {
      method: 'POST',
      body: formData
    });

    const data = await response.json();
    
    if (data && data[0] && data[0].symbol && data[0].symbol[0]) {
      const qrData = data[0].symbol[0].data;
      const result = `🔍 *QR Code Content*\n\n${qrData}\n\n━━━━━━━━━━━━━━━━━━━━\n*OGGY-MD* | QR Reader 🔍`;
      await message.send(result);
    } else {
      await message.send('❌ *No QR code found in the image.*');
    }
  } catch (error) {
    console.error('QR Read Error:', error);
    await message.send('❌ *Failed to read QR code.*');
  }
});
