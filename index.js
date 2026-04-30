const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// CONFIG
const REPORT_CHANNEL_NAME = "general";
const ALERT_CHANNEL_NAME = "asdasdasd";

let reportedUsers = new Set();

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

// Detect reports
client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (message.channel.name !== REPORT_CHANNEL_NAME) return;

  reportedUsers.add(message.author.username);

  const alertChannel = message.guild.channels.cache.find(
    ch => ch.name === ALERT_CHANNEL_NAME
  );

  if (!alertChannel) return;

  alertChannel.send(
    `📢 New Report: ${message.author.username} submitted`
  );
});

// Admin command
client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  if (message.content === "!checkreport") {
    if (reportedUsers.size === 0) {
      return message.reply("No reports yet.");
    }

    const list = Array.from(reportedUsers).join("\n");

    message.channel.send(`📊 Reports:\n${list}`);
  }
});

// LOGIN
client.login(process.env.TOKEN);