const fs = require('fs');
const { Client, GatewayIntentBits } = require('discord.js');

let gameActive = false;
let currentAnswer = '';
function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, '') // remove punctuation
    .replace(/\s+/g, ' ')    // collapse multiple spaces
    .trim();
}

let scores = {};

try {
  const data = fs.readFileSync('scores.json', 'utf8');
  scores = JSON.parse(data);
} catch (err) {
  console.log('⚠️ No existing scores found, starting fresh.');
  scores = {};
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`✅ Logged in as ${client.user.tag}`);
});

client.login(process.env.DISCORD_TOKEN);
client.on('messageCreate', message => {
  if (message.author.bot) return;

  // Leaderboard command
  if (message.content.toLowerCase() === '!leaderboard') {
    if (Object.keys(scores).length === 0) {
      return message.reply('No scores yet!');
    }

    const sorted = Object.entries(scores)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10);

   let leaderboard =
  `> ## <:cheerparata:1454064762223857704> | SAPLING LEADERBOARD | <:cheerparata:1454064762223857704>\n`;

    for (let i = 0; i < sorted.length; i++) {
      const userId = sorted[i][0];
      const points = sorted[i][1];
      leaderboard += `> #${String(i + 1).padStart(2, '0')}: **<@${userId}>** - **${points} saplings 🌿**\n`;
    }

    return message.reply(leaderboard);
  }

  // Game answer
  if (!gameActive) return;

if (normalize(message.content) === normalize(currentAnswer)) {
    gameActive = false;

    const userId = message.author.id;
    if (!scores[userId]) {
      scores[userId] = 0;
    }
   scores[userId] += 1;

// SAVE SCORES TO FILE
fs.writeFileSync('scores.json', JSON.stringify(scores, null, 2));

message.reply(
  `> <:MOODSSS:1453778688834535560>  Correct! **<@${userId}>** earned **+1 sapling 🌿**`
);
  }
});
const GAME_CHANNEL_ID = '1459165743340978370';

const questions = [
  // SPELLING
  { type: 'spelling', prompt: 'SAPS', answer: 'saps' },
  { type: 'spelling', prompt: 'SAPARATA', answer: 'saparata' },
  { type: 'spelling', prompt: 'SILAS', answer: 'silas' },
  { type: 'spelling', prompt: 'SILAS A.P SAPARATA', answer: 'silas a.p saparata' },
  { type: 'spelling', prompt: 'GOON', answer: 'goon' },
  { type: 'spelling', prompt: 'FLUIXON', answer: 'fluixon' },
  { type: 'spelling', prompt: 'FLUX', answer: 'flux' },
  { type: 'spelling', prompt: 'CHAINED LIFE', answer: 'chained life' },
  { type: 'spelling', prompt: 'CHUD', answer: 'chud' },
  { type: 'spelling', prompt: 'SAPLING', answer: 'sapling' },
  { type: 'spelling', prompt: 'SAPLCORD', answer: 'saplcord' },
  { type: 'spelling', prompt: 'AVEN', answer: 'aven' },
  { type: 'spelling', prompt: 'REHA', answer: 'reha' },
  { type: 'spelling', prompt: 'YNCE', answer: 'ynce' },
  { type: 'spelling', prompt: 'ALEX', answer: 'alex' },
  { type: 'spelling', prompt: 'KANA', answer: 'kana' },
  { type: 'spelling', prompt: 'ALI', answer: 'ali' },
  { type: 'spelling', prompt: 'NINI', answer: 'nini' },
  { type: 'spelling', prompt: 'MOON', answer: 'moon' },
  { type: 'spelling', prompt: 'AIDEN', answer: 'aiden' },
  { type: 'spelling', prompt: 'NES', answer: 'nes' },
  { type: 'spelling', prompt: 'ROTATION', answer: 'rotation' },
  { type: 'spelling', prompt: 'SNOWBIRD', answer: 'snowbird' },
  { type: 'spelling', prompt: 'THOMAS', answer: 'thomas' },
  { type: 'spelling', prompt: 'GOTOGA', answer: 'gotoga' },
  { type: 'spelling', prompt: 'BLUE PRINT', answer: 'blue print' },
  { type: 'spelling', prompt: 'KANUKEI', answer: 'kanukei' },
  { type: 'spelling', prompt: 'ENDER', answer: 'ender' },
  { type: 'spelling', prompt: 'BURNEY', answer: 'burney' },
  { type: 'spelling', prompt: 'JOSEPH', answer: 'joseph' },
  { type: 'spelling', prompt: 'SIX SEVEN', answer: 'six seven' },
  { type: 'spelling', prompt: 'WIGGLY WOBBLY', answer: 'wiggly wobbly' },
  { type: 'spelling', prompt: 'LEVI ACKERDADDY', answer: 'levi ackerdaddy' },
  { type: 'spelling', prompt: 'BOOSFER TOE BED', answer: 'boosfer toe bed' },

  // QUESTIONS
  { type: 'question', prompt: 'What is the full name of Saps in trained life?', answer: 'silas a.p. saparata' },
  { type: 'question', prompt: 'What is the name of the civilisation Saps funded in 2.0?', answer: 'theria' },
  { type: 'question', prompt: 'Who was the Vice President of Theria?', answer: 'fluixon' },
  { type: 'question', prompt: 'What Civ Event did the Saps cult occurred?', answer: 'kingdoms' },
  { type: 'question', prompt: 'What Civ event did Saps hosted and made a video for?', answer: 'parables' },
  { type: 'question', prompt: 'Aside from being an editor in ish state what other position did Saps got credited for in 2.5 ending credits?', answer: 'application team' },
  { type: 'question', prompt: 'What is the name of Saps’ cat?', answer: 'joseph' },
  { type: 'question', prompt: 'Who teargasted Saps in prison?', answer: 'thomas' },
  { type: 'question', prompt: 'What role does Saps have during 1.7?', answer: 'prison guard' },
  { type: 'question', prompt: 'What day did Saps die in 2.7?', answer: 'day 2' },
  { type: 'question', prompt: 'How many stream did Saps did during 2.7?', answer: '4' },
  { type: 'question', prompt: 'What number comes after 6?', answer: '7' },
  { type: 'question', prompt: '60 + 7?', answer: '67' },
  { type: 'question', prompt: 'What is Saparata’s fandom name?', answer: 'sapling' },
  { type: 'question', prompt: 'How many pixels does Saparata’s skin have?', answer: '9' },
  { type: 'question', prompt: 'Who betrayed Saps in 2.5?', answer: 'fluixon' },
  { type: 'question', prompt: 'Where did the Saps and Flux duel took place?', answer: 'westhelm colosseum' },
  { type: 'question', prompt: 'What is Saps’ favorite color?', answer: 'dark blue' },
  { type: 'question', prompt: 'Is Saparata bald?', answer: 'yes' },
  { type: 'question', prompt: 'What is Flux’s favorite color?', answer: 'purple' }
];

setInterval(() => {
  const channel = client.channels.cache.get(GAME_CHANNEL_ID);
  if (!channel) return;

  const q = questions[Math.floor(Math.random() * questions.length)];

  currentAnswer = q.answer.toLowerCase();
  gameActive = true;

 if (q.type === 'spelling') {
  channel.send(
    `> ## <:saprata:1453939426097893417> SAPLINGS - SPELLING BEE
> 
> ✏️  Spell the word: **\`${q.prompt}\`**`
  );
} else {
  channel.send(
    `> ## <:saprata:1453939426097893417> SAPLINGS - TRIVIA
> 
> ❓ ${q.prompt}`
  );
}
}, 10 * 60 * 1000);