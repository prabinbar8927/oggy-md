
const { plugin, mode } = require('../lib');

plugin({
  pattern: 'password ?(.*)',
  desc: 'Generate secure passwords',
  react: '🔑',
  fromMe: mode,
  type: 'tools'
}, async (message, match) => {
  try {
    const params = match ? match.split(' ') : [];
    let length = 12;
    let includeSymbols = true;
    let includeNumbers = true;
    let includeUppercase = true;
    let includeLowercase = true;

    // Parse parameters
    if (params.length > 0 && !isNaN(params[0])) {
      length = Math.min(Math.max(parseInt(params[0]), 4), 50);
    }

    if (params.includes('nosymbols')) includeSymbols = false;
    if (params.includes('nonumbers')) includeNumbers = false;
    if (params.includes('nouppercase')) includeUppercase = false;
    if (params.includes('nolowercase')) includeLowercase = false;

    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let charset = '';
    if (includeLowercase) charset += lowercase;
    if (includeUppercase) charset += uppercase;
    if (includeNumbers) charset += numbers;
    if (includeSymbols) charset += symbols;

    if (charset === '') {
      return await message.send('❌ *At least one character type must be enabled!*');
    }

    let password = '';
    for (let i = 0; i < length; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length));
    }

    // Calculate password strength
    let strength = 'Weak';
    let score = 0;
    if (length >= 8) score++;
    if (length >= 12) score++;
    if (includeUppercase && includeLowercase) score++;
    if (includeNumbers) score++;
    if (includeSymbols) score++;

    if (score >= 4) strength = 'Strong';
    else if (score >= 3) strength = 'Medium';

    const response = `🔑 *Password Generated*

*Password:* \`${password}\`
*Length:* ${length} characters
*Strength:* ${strength}

*Includes:*
${includeLowercase ? '✅' : '❌'} Lowercase letters
${includeUppercase ? '✅' : '❌'} Uppercase letters  
${includeNumbers ? '✅' : '❌'} Numbers
${includeSymbols ? '✅' : '❌'} Special symbols

━━━━━━━━━━━━━━━━━━━━
*OGGY-MD* | Security Tools 🔑

*Usage:* \`.password [length] [options]\`
*Options:* nosymbols, nonumbers, nouppercase, nolowercase`;

    await message.send(response);
  } catch (error) {
    console.error('Password Generator Error:', error);
    await message.send('❌ *Failed to generate password.*');
  }
});

plugin({
  pattern: 'passcheck ?(.*)',
  desc: 'Check password strength',
  react: '🛡️',
  fromMe: mode,
  type: 'tools'
}, async (message, match) => {
  try {
    const password = match || (message.reply_message ? message.reply_message.text : null);
    if (!password) {
      return await message.send('*🛡️ Password Strength Checker*\n\nUsage: `.passcheck your_password`\n\nExample: `.passcheck MyP@ssw0rd123`');
    }

    let score = 0;
    let feedback = [];

    // Length check
    if (password.length >= 8) {
      score += 2;
    } else {
      feedback.push('❌ Use at least 8 characters');
    }

    if (password.length >= 12) {
      score += 1;
    }

    // Character variety checks
    if (/[a-z]/.test(password)) {
      score += 1;
    } else {
      feedback.push('❌ Add lowercase letters');
    }

    if (/[A-Z]/.test(password)) {
      score += 1;
    } else {
      feedback.push('❌ Add uppercase letters');
    }

    if (/[0-9]/.test(password)) {
      score += 1;
    } else {
      feedback.push('❌ Add numbers');
    }

    if (/[^A-Za-z0-9]/.test(password)) {
      score += 2;
    } else {
      feedback.push('❌ Add special characters (!@#$%^&*)');
    }

    // Common patterns check
    if (/(.)\1{2,}/.test(password)) {
      score -= 1;
      feedback.push('❌ Avoid repeating characters');
    }

    if (/123|abc|qwe|password|admin/i.test(password)) {
      score -= 2;
      feedback.push('❌ Avoid common patterns');
    }

    // Determine strength
    let strength, color, emoji;
    if (score >= 7) {
      strength = 'Very Strong';
      color = '🟢';
      emoji = '🛡️';
    } else if (score >= 5) {
      strength = 'Strong';
      color = '🟡';
      emoji = '🔒';
    } else if (score >= 3) {
      strength = 'Medium';
      color = '🟠';
      emoji = '⚠️';
    } else {
      strength = 'Weak';
      color = '🔴';
      emoji = '❌';
    }

    const response = `🛡️ *Password Strength Analysis*

*Password:* \`${password}\`
*Strength:* ${color} ${strength} ${emoji}
*Score:* ${score}/8

*Analysis:*
✅ Length: ${password.length} characters
${/[a-z]/.test(password) ? '✅' : '❌'} Lowercase letters
${/[A-Z]/.test(password) ? '✅' : '❌'} Uppercase letters
${/[0-9]/.test(password) ? '✅' : '❌'} Numbers
${/[^A-Za-z0-9]/.test(password) ? '✅' : '❌'} Special characters

${feedback.length > 0 ? '*Suggestions:*\n' + feedback.join('\n') : '*Perfect! This is a strong password. 🎉*'}

━━━━━━━━━━━━━━━━━━━━
*OGGY-MD* | Security Analysis 🛡️`;

    await message.send(response);
  } catch (error) {
    console.error('Password Check Error:', error);
    await message.send('❌ *Failed to analyze password.*');
  }
});
