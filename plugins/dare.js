
const { plugin, mode } = require('../lib');

const truths = [
  "What's the most embarrassing thing you've ever done?",
  "Who was your first crush?",
  "What's your biggest fear?",
  "Have you ever lied to your best friend?",
  "What's the weirdest dream you've ever had?",
  "What's your most embarrassing childhood memory?",
  "Who do you have a crush on right now?",
  "What's the last lie you told?",
  "What's your biggest insecurity?",
  "Have you ever cheated on a test?"
];

const dares = [
  "Send a voice message singing your favorite song!",
  "Change your profile picture to something funny for 1 hour!",
  "Text your crush 'I like you' (just kidding, don't do this!)",
  "Do 10 push-ups and send a video!",
  "Speak in a funny accent for the next 10 messages!",
  "Send a selfie making the weirdest face possible!",
  "Dance to your favorite song and send a video!",
  "Call someone and sing 'Happy Birthday' to them!",
  "Write a poem about the last person who messaged you!",
  "Imitate your favorite celebrity for 5 minutes!"
];

plugin({
  pattern: 'truth',
  desc: 'Get a truth question',
  react: '🤔',
  fromMe: mode,
  type: 'fun'
}, async (message, match) => {
  const randomTruth = truths[Math.floor(Math.random() * truths.length)];
  
  const response = `*🤔 TRUTH TIME 🤔*

${randomTruth}

*Answer honestly!* 😊

━━━━━━━━━━━━━━━━━━━━
*OGGY-MD* | Truth seeker! 🕵️‍♂️`;

  await message.send(response);
});

plugin({
  pattern: 'dare',
  desc: 'Get a dare challenge',
  react: '😈',
  fromMe: mode,
  type: 'fun'
}, async (message, match) => {
  const randomDare = dares[Math.floor(Math.random() * dares.length)];
  
  const response = `*😈 DARE CHALLENGE 😈*

${randomDare}

*Are you brave enough?* 💪

━━━━━━━━━━━━━━━━━━━━
*OGGY-MD* | Dare master! 🎯`;

  await message.send(response);
});
