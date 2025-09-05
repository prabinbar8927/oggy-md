
const { plugin, mode } = require('../lib');

const quotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
  },
  {
    text: "Life is what happens to you while you're busy making other plans.",
    author: "John Lennon"
  },
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt"
  },
  {
    text: "It is during our darkest moments that we must focus to see the light.",
    author: "Aristotle"
  },
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill"
  },
  {
    text: "The only impossible journey is the one you never begin.",
    author: "Tony Robbins"
  },
  {
    text: "In the middle of difficulty lies opportunity.",
    author: "Albert Einstein"
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  },
  {
    text: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson"
  },
  {
    text: "The best time to plant a tree was 20 years ago. The second best time is now.",
    author: "Chinese Proverb"
  },
  {
    text: "Your limitation—it's only your imagination.",
    author: "Unknown"
  },
  {
    text: "Push yourself, because no one else is going to do it for you.",
    author: "Unknown"
  },
  {
    text: "Great things never come from comfort zones.",
    author: "Unknown"
  },
  {
    text: "Dream it. Wish it. Do it.",
    author: "Unknown"
  },
  {
    text: "Don't stop when you're tired. Stop when you're done.",
    author: "Unknown"
  },
  {
    text: "I have not failed. I've just found 10,000 ways that won't work.",
    author: "Thomas Edison"
  },
  {
    text: "Be yourself; everyone else is already taken.",
    author: "Oscar Wilde"
  },
  {
    text: "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.",
    author: "Albert Einstein"
  },
  {
    text: "A room without books is like a body without a soul.",
    author: "Marcus Tullius Cicero"
  },
  {
    text: "Be the change that you wish to see in the world.",
    author: "Mahatma Gandhi"
  }
];

const funnyQuotes = [
  "I'm not arguing, I'm just explaining why I'm right.",
  "I told my wife she was drawing her eyebrows too high. She looked surprised.",
  "I haven't slept for ten days, because that would be too long.",
  "I used to hate facial hair, but then it grew on me.",
  "I'm reading a book about anti-gravity. It's impossible to put down!",
  "Why don't scientists trust atoms? Because they make up everything!",
  "I would avoid the sushi if I were you. It's a little fishy.",
  "I'm terrified of elevators, so I'm going to start taking steps to avoid them.",
  "Did you hear about the mathematician who's afraid of negative numbers? He'll stop at nothing to avoid them.",
  "I invented a new word: Plagiarism!"
];

plugin({
  pattern: 'quote ?(.*)',
  desc: 'Get an inspirational or funny quote',
  react: '💭',
  fromMe: mode,
  type: 'fun'
}, async (message, match) => {
  const type = match?.toLowerCase();
  let selectedQuote;
  let quoteType = "💫 INSPIRATIONAL QUOTE";
  
  if (type === 'funny' || type === 'fun') {
    const randomFunny = funnyQuotes[Math.floor(Math.random() * funnyQuotes.length)];
    selectedQuote = { text: randomFunny, author: "Anonymous" };
    quoteType = "😂 FUNNY QUOTE";
  } else {
    selectedQuote = quotes[Math.floor(Math.random() * quotes.length)];
  }
  
  const response = `
╔═══════════════════════════╗
║       ${quoteType}       ║
╚═══════════════════════════╝

✨ *"${selectedQuote.text}"*

👤 *- ${selectedQuote.author}*

━━━━━━━━━━━━━━━━━━━━━━━━━
💡 *Daily inspiration by OGGY-MD* 
━━━━━━━━━━━━━━━━━━━━━━━━━

_Use: .quote funny for funny quotes_`;

  await message.send(response);
});

plugin({
  pattern: 'dailyquote',
  desc: 'Get your daily quote based on date',
  react: '📅',
  fromMe: mode,
  type: 'fun'
}, async (message) => {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
  const quoteIndex = dayOfYear % quotes.length;
  const dailyQuote = quotes[quoteIndex];
  
  const response = `
╔═══════════════════════════╗
║       📅 DAILY QUOTE      ║
╚═══════════════════════════╝

🌅 *Today's Quote (${today.toDateString()})*

✨ *"${dailyQuote.text}"*

👤 *- ${dailyQuote.author}*

━━━━━━━━━━━━━━━━━━━━━━━━━
🌟 *Your daily dose of motivation!*
━━━━━━━━━━━━━━━━━━━━━━━━━

*PRABIN-MD* | Inspiring minds daily! 💫`;

  await message.send(response);
});
