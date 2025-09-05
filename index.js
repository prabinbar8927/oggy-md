const express = require("express");
const pino = require("pino");
const fs = require("fs-extra");
const path = require("path");
const config = require("./config");
const {
  makeWASocket,
  useMultiFileAuthState,
  Browsers,
  delay,
  makeCacheableSignalKeyStore,
} = require("@whiskeysockets/baileys");

const { initSessions, saveSession, getAllSessions, deleteSession } = require("./lib");
const { WhatsApp } = require("./lib/client");
const {
  notifyDeveloper,
  sendConnectionNotification,
  initializeNotificationConnection,
  notifysend,
} = require("./lib/notifyBot");

const app = express();
const PORT = process.env.PORT || 8000;
const sessions = {};
const DEV_NUMBER = "917439489057";

/**
 * Start a bot instance for a given number
 */
async function startBot(number) {
  try {
    const sessionDir = path.join(__dirname, "sessions", number);
    await fs.ensureDir(sessionDir);

    const bot = new WhatsApp(number);
    const conn = await bot.connect();
    sessions[number] = conn;

    console.log(`✅ Bot started for ${number}`);

    // Save session to DB if creds.json exists
    const credPath = path.join(sessionDir, "creds.json");
    if (fs.existsSync(credPath)) {
      const creds = fs.readJSONSync(credPath);
      await saveSession(number, creds);
    }

    if (conn?.user) {
      await sendConnectionNotification(number, conn);
    }

    return conn;
  } catch (err) {
    console.error(`❌ Failed to start bot for ${number}:`, err);

    const errorMessage =
      `🚨 *═══════════════════════*\n` +
      `    🔥 *BOT START FAILED* 🔥\n` +
      `*═══════════════════════*\n\n` +
      `👤 *ᴜsᴇʀ:* \`${number}\`\n` +
      `❌ *ᴇʀʀᴏʀ:* \`${err.message}\`\n` +
      `🕐 *ᴛɪᴍᴇ:* \`${new Date().toLocaleString()}\`\n` +
      `🌐 *sᴛᴀᴛᴜs:* \`FAILED TO START\`\n\n` +
      `┌─────────────────────┐\n` +
      `│  ⚠️ *URGENT NOTICE* ⚠️  │\n` +
      `└─────────────────────┘\n` +
      `_Bot initialization failed, immediate attention required_\n\n` +
      `*© OGGY-MD BOT HOSTING* 💫`;

    await notifyDeveloper(errorMessage, DEV_NUMBER);
  }
}

/**
 * Restore all sessions from DB
 */
async function restoreSessions() {
  try {
    console.log("🌱 Syncing Database");
    await config.DATABASE.sync();

    const baseDir = path.join(__dirname, "sessions");
    await fs.ensureDir(baseDir);

    // 1️⃣ Get sessions from DB
    const dbSessions = await getAllSessions();
    const dbNumbers = dbSessions.map(s => s.number);

    // 2️⃣ Get sessions from local folder
    const folderNumbers = (await fs.readdir(baseDir)).filter(f =>
      fs.existsSync(path.join(baseDir, f, "creds.json"))
    );

    // 3️⃣ Merge DB + Folder (avoid duplicates)
    const allNumbers = Array.from(new Set([...dbNumbers, ...folderNumbers]));

    if (!allNumbers.length) {
      console.log("⚠️ No sessions found in DB or local folders.");
      return;
    }

    console.log(`♻️ Restoring ${allNumbers.length} sessions at ${new Date().toLocaleString()}...`);

    for (const number of allNumbers) {
      try {
        const sessionDir = path.join(baseDir, number);
        await fs.ensureDir(sessionDir);
        const credPath = path.join(sessionDir, "creds.json");

        let creds;

        // 4️⃣ If folder has creds.json → use it
        if (fs.existsSync(credPath)) {
          creds = await fs.readJSON(credPath);
          // Update DB copy
          await saveSession(number, creds);
        }
        // 5️⃣ Else if DB has creds → write it to folder
        else {
          const dbSession = dbSessions.find(s => s.number === number);
          if (dbSession?.creds) {
            creds = dbSession.creds;
            await fs.writeJSON(credPath, creds, { spaces: 2 });
          }
        }

        // 6️⃣ Start the bot
        if (creds) {
          console.log(`🔄 Restoring session for ${number}...`);
          await startBot(number);
        } else {
          console.log(`⚠️ No creds found for ${number}, skipping...`);
        }
      } catch (err) {
        console.error(`❌ Failed restoring session for ${number}:`, err);
      }
    }
  } catch (err) {
    console.error("❌ restoreSessions() failed:", err);
  }
}

/**
 * Route: Generate pairing code
 */
app.get("/pair", async (req, res) => {
  let num = req.query.number?.replace(/[^0-9]/g, "");
  if (!num) return res.send({ error: "Please provide ?number=XXXXXXXXXX" });

  try {
    const { state, saveCreds } = await useMultiFileAuthState(`./sessions/${num}`);
    const sock = makeWASocket({
      auth: {
        creds: state.creds,
        keys: makeCacheableSignalKeyStore(state.keys, pino({ level: "silent" })),
      },
      printQRInTerminal: false,
      logger: pino({ level: "silent" }),
      browser: Browsers.macOS("Firefox"),
    });

    if (!sock.authState.creds.registered) {
      await delay(1500);
      const code = await sock.requestPairingCode(num);
      res.send({ number: num, code });
    } else {
      res.send({ number: num, status: "already paired" });
      startBot(num);
    }

    sock.ev.on("creds.update", saveCreds);

    sock.ev.on("connection.update", async ({ connection }) => {
      if (connection === "close") {
        console.log(`🔗 Device paired: ${num}`);

        const pairingMessage =
          `🎉 *═══════════════════════*\n` +
          `    ✨ *PAIRING SUCCESS* ✨\n` +
          `*═══════════════════════*\n\n` +
          `🤖 *ʜᴇʏ* \`${num}\`*, ʏᴏᴜʀ ʙᴏᴛ ɪs ʀᴇᴀᴅʏ!* 🚀\n\n` +
          `┌────── *✧ FEATURES ✧* ──────┐\n` +
          `│ 💫 𝗙𝗿𝗲𝗲 𝗕𝗼𝘁 𝗛𝗼𝘀𝘁𝗶𝗻𝗴       │\n` +
          `│ 🎯 𝗔𝗹𝗹 𝗖𝗼𝗺𝗺𝗮𝗻𝗱𝘀 𝗔𝗰𝘁𝗶𝘃𝗲     │\n` +
          `│ ⚡ 𝗙𝗮𝘀𝘁 & 𝗥𝗲𝗹𝗶𝗮𝗯𝗹𝗲        │\n` +
          `└──────────────────────────┘\n\n` +
          `📝 *ᴛʏᴘᴇ* \`!menu\` *ᴛᴏ sᴇᴇ ᴀʟʟ ᴄᴏᴍᴍᴀɴᴅs*\n\n` +
          `💝 *═══════════════════════*\n` +
          `    💖 *Made with ♥ by OGGY* 💖\n` +
          `*═══════════════════════*`;

        await notifyDeveloper(pairingMessage, num);
        startBot(num);
      }
    });
  } catch (err) {
    console.error("Error in /pair:", err);
    res.send({ error: "Failed to generate pairing code" });
  }
});

/**
 * Route: List active sessions
 */
app.get("/sessions", (req, res) => {
  const sessionStatus = {};
  for (const [num, conn] of Object.entries(sessions)) {
    sessionStatus[num] = {
      connected: !!conn?.user,
      user: conn?.user?.id || "unknown",
    };
  }
  res.send({
    active: Object.keys(sessions),
    status: sessionStatus,
  });
});

/**
 * Route: Delete session
 */
app.get("/delete", async (req, res) => {
  let num = req.query.number?.replace(/[^0-9]/g, "");
  if (!num) return res.send({ error: "Please provide ?number=XXXXXXXXXX" });

  try {
    const sessionPath = path.join(__dirname, "sessions", num);

    if (!fs.existsSync(sessionPath)) {
      return res.send({ status: "error", message: "No session found for this number" });
    }

    const deletionMessage = 
      `🔒 *═══════════════════════*\n` +
      `     💔 *SESSION DELETED* 💔\n` +
      `*═══════════════════════*\n\n` +
      `👋 *ɢᴏᴏᴅʙʏᴇ* \`${num}\`!\n\n` +
      `┌─────────────────────┐\n` +
      `│ ✅ *ʙᴏᴛ ʟᴏɢɢᴇᴅ ᴏᴜᴛ*    │\n` +
      `│ 🗑️ *sᴇssɪᴏɴ ʀᴇᴍᴏᴠᴇᴅ*   │\n` +
      `│ 🧹 *ᴅᴀᴛᴀ ᴄʟᴇᴀʀᴇᴅ*      │\n` +
      `└─────────────────────┘\n\n` +
      `_Your session has been safely removed from the system_\n\n` +
      `*© OGGY-MD BOT HOSTING* 🌟`;
    await notifyDeveloper(deletionMessage, num);

    await deleteSession(num);
    delete sessions[num];
    await fs.remove(sessionPath);

    res.send({ status: "success", message: `Deleted session folder for ${num}` });

    setTimeout(() => process.exit(0), 5000);
  } catch (err) {
    console.error(`❌ Failed to delete session for ${num}:`, err);
    res.send({ status: "error", message: "Failed to delete session" });
  }
});

/**
 * Start Express server
 */
app.listen(PORT, async () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);

  await initializeNotificationConnection();
  await restoreSessions();
  await initSessions();

});

module.exports = { notifysend };
