// ISC - Indian Sniper Clan | Main Bot - VC VERSION
// Owner: @rreeyyaannsshhphantom.exe & @damnitrizz_shivam
// Game: Rivals | discord.js v14 | Single File main.js

require('dotenv').config();
const http = require('http');

// Keep alive
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('ISC Bot is Online!');
}).listen(process.env.PORT || 8080, () => {
  console.log('Web server running on', process.env.PORT || 8080);
});

const {
  Client, GatewayIntentBits, Partials, EmbedBuilder, ActionRowBuilder,
  StringSelectMenuBuilder, ButtonBuilder, ButtonStyle, SlashCommandBuilder,
  PermissionFlagsBits, ChannelType, REST, Routes, AttachmentBuilder,
  ActivityType, MessageFlags
} = require('discord.js');

// VOICE - Ultron style VC
const { joinVoiceChannel, getVoiceConnection, createAudioPlayer, createAudioResource, AudioPlayerStatus, VoiceConnectionStatus, entersState } = require('@discordjs/voice');

const TOKEN = process.env.TOKEN || process.env.DISCORD_TOKEN;
if (!TOKEN) {
  console.error('ERROR: No TOKEN found!');
  process.exit(1);
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates
  ],
  partials: [Partials.Channel, Partials.Message, Partials.GuildMember]
});

const RED = 0xFF0000;
const FOOTER = 'ISC | Owner: @rreeyyaannsshhphantom.exe';
const FORM_LINK = 'https://forms.gle/urk4m5teoSeM4QjH6';
const ISC_EMAIL = 'iscclan0@gmail.com';
const BOSSES = '@rreeyyaannsshhphantom.exe & @damnitrizz_shivam';

function embed(title, desc) {
  return new EmbedBuilder().setColor(RED).setTitle(title).setDescription(desc).setFooter({ text: FOOTER }).setTimestamp();
}

// TTS - Google TTS diye voice e kotha bolbe
async function speakInVC(connection, text) {
  try {
    const player = createAudioPlayer();
    const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodeURIComponent(text)}`;
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) return;
    const buffer = Buffer.from(await res.arrayBuffer());
    const resource = createAudioResource(buffer, { inputType: 'arbitrary' });
    connection.subscribe(player);
    player.play(resource);
    console.log('[VC TTS] Speaking:', text);
  } catch (e) { console.log('TTS error:', e.message); }
}

async function joinAndGreet(member, username) {
  const vc = member.voice.channel;
  if (!vc) return null;
  const connection = joinVoiceChannel({
    channelId: vc.id,
    guildId: vc.guild.id,
    adapterCreator: vc.guild.voiceAdapterCreator,
    selfDeaf: false,
    selfMute: false,
  });
  try {
    await entersState(connection, VoiceConnectionStatus.Ready, 15000);
    await speakInVC(connection, `Hello ${username}! I am ISC Bot. Welcome to Indian Sniper Clan. Please introduce yourself!`);
  } catch (e) { console.log('VC join error:', e.message); }
  return connection;
}

// ================= 56 COMMANDS =================
const commands = [
  new SlashCommandBuilder().setName('menu').setDescription('Show ISC Main Menu'),
  new SlashCommandBuilder().setName('help').setDescription('Get help'),
  new SlashCommandBuilder().setName('ping').setDescription('Bot ping'),
  new SlashCommandBuilder().setName('rules').setDescription('Show ISC Rules'),
  new SlashCommandBuilder().setName('owner').setDescription('Show ISC Owner'),
  new SlashCommandBuilder().setName('register').setDescription('Join ISC'),
  new SlashCommandBuilder().setName('trial').setDescription('Trial info'),
  new SlashCommandBuilder().setName('serverinfo').setDescription('Server info'),
  new SlashCommandBuilder().setName('userinfo').setDescription('User info').addUserOption(o => o.setName('user').setDescription('User').setRequired(false)),
  new SlashCommandBuilder().setName('avatar').setDescription('Show avatar').addUserOption(o => o.setName('user').setDescription('User').setRequired(false)),
  new SlashCommandBuilder().setName('rank').setDescription('Your rank'),
  new SlashCommandBuilder().setName('leaderboard').setDescription('ISC Leaderboard'),
  new SlashCommandBuilder().setName('tips').setDescription('Rivals tips'),
  new SlashCommandBuilder().setName('sensi').setDescription('Best sensi'),
  new SlashCommandBuilder().setName('loadout').setDescription('Best loadout'),
  new SlashCommandBuilder().setName('practice').setDescription('Practice routine'),
  new SlashCommandBuilder().setName('map').setDescription('Map tips'),
  new SlashCommandBuilder().setName('sniper').setDescription('Sniper tips'),
  new SlashCommandBuilder().setName('movement').setDescription('Movement tips'),
  new SlashCommandBuilder().setName('aim').setDescription('Aim tips'),
  new SlashCommandBuilder().setName('clutch').setDescription('Clutch tips'),
  new SlashCommandBuilder().setName('duo').setDescription('Find duo partner'),
  new SlashCommandBuilder().setName('squad').setDescription('Find squad'),
  new SlashCommandBuilder().setName('meme').setDescription('Random meme'),
  new SlashCommandBuilder().setName('roast').setDescription('Roast someone').addUserOption(o => o.setName('user').setDescription('User').setRequired(false)),
  new SlashCommandBuilder().setName('8ball').setDescription('Ask 8ball').addStringOption(o => o.setName('question').setDescription('Question').setRequired(true)),
  new SlashCommandBuilder().setName('coinflip').setDescription('Flip a coin'),
  new SlashCommandBuilder().setName('dice').setDescription('Roll dice'),
  new SlashCommandBuilder().setName('joke').setDescription('Random joke'),
  new SlashCommandBuilder().setName('say').setDescription('Bot says').addStringOption(o => o.setName('text').setDescription('Text').setRequired(true)),
  new SlashCommandBuilder().setName('hug').setDescription('Hug someone').addUserOption(o => o.setName('user').setDescription('User').setRequired(true)),
  new SlashCommandBuilder().setName('slap').setDescription('Slap someone').addUserOption(o => o.setName('user').setDescription('User').setRequired(true)),
  new SlashCommandBuilder().setName('love').setDescription('Love meter').addUserOption(o => o.setName('user').setDescription('User').setRequired(true)),
  new SlashCommandBuilder().setName('quote').setDescription('Motivational quote'),
  new SlashCommandBuilder().setName('kick').setDescription('Kick user').addUserOption(o => o.setName('user').setDescription('User').setRequired(true)).addStringOption(o => o.setName('reason').setDescription('Reason').setRequired(false)),
  new SlashCommandBuilder().setName('ban').setDescription('Ban user').addUserOption(o => o.setName('user').setDescription('User').setRequired(true)).addStringOption(o => o.setName('reason').setDescription('Reason').setRequired(false)),
  new SlashCommandBuilder().setName('unban').setDescription('Unban user').addStringOption(o => o.setName('userid').setDescription('User ID').setRequired(true)),
  new SlashCommandBuilder().setName('timeout').setDescription('Timeout user').addUserOption(o => o.setName('user').setDescription('User').setRequired(true)).addIntegerOption(o => o.setName('minutes').setDescription('Minutes').setRequired(true)),
  new SlashCommandBuilder().setName('untimeout').setDescription('Remove timeout').addUserOption(o => o.setName('user').setDescription('User').setRequired(true)),
  new SlashCommandBuilder().setName('clear').setDescription('Delete messages').addIntegerOption(o => o.setName('amount').setDescription('1-100').setRequired(true)),
  new SlashCommandBuilder().setName('warn').setDescription('Warn user').addUserOption(o => o.setName('user').setDescription('User').setRequired(true)).addStringOption(o => o.setName('reason').setDescription('Reason').setRequired(false)),
  new SlashCommandBuilder().setName('slowmode').setDescription('Set slowmode').addIntegerOption(o => o.setName('seconds').setDescription('Seconds 0-21600').setRequired(true)),
  new SlashCommandBuilder().setName('lock').setDescription('Lock channel'),
  new SlashCommandBuilder().setName('unlock').setDescription('Unlock channel'),
  new SlashCommandBuilder().setName('ticket').setDescription('Show Ticket Panel'),
  new SlashCommandBuilder().setName('ticket-panel').setDescription('Send Ticket Panel in current channel'),
  new SlashCommandBuilder().setName('ticket-close').setDescription('Close current ticket'),
  new SlashCommandBuilder().setName('ticket-add').setDescription('Add user to ticket').addUserOption(o => o.setName('user').setDescription('User').setRequired(true)),
  new SlashCommandBuilder().setName('ticket-remove').setDescription('Remove user from ticket').addUserOption(o => o.setName('user').setDescription('User').setRequired(true)),
  new SlashCommandBuilder().setName('ticket-claim').setDescription('Staff claims ticket'),
  new SlashCommandBuilder().setName('ticket-transcript').setDescription('Send ticket transcript'),
  new SlashCommandBuilder().setName('call').setDescription('Call ISC Bot - ISC VC te asbe ar introduce korbe'),
  new SlashCommandBuilder().setName('leave').setDescription('ISC VC theke beriye jabe'),
  new SlashCommandBuilder().setName('about').setDescription('Show everything about ISC'),
  new SlashCommandBuilder().setName('introduce').setDescription('Introduce yourself to ISC'),
  new SlashCommandBuilder().setName('helpme').setDescription('Need help? Ticket or Email'),
].map(c => c.toJSON());

client.once('clientReady', async () => {
  console.log(`Logged in as ${client.user.tag}`);
  client.user.setActivity('Rivals | /menu | 56 Commands', { type: ActivityType.Playing });
  try {
    const rest = new REST({ version: '10' }).setToken(TOKEN);
    await rest.put(Routes.applicationCommands(client.user.id), { body: commands });
    console.log(`Registered ${commands.length} commands`);
  } catch (e) { console.error('Command register error:', e); }
});
client.once('ready', () => console.log('Ready event fired'));

function ticketPanelRow() {
  const menu = new StringSelectMenuBuilder()
    .setCustomId('ticket_select')
    .setPlaceholder('Ticket er karon select kor')
    .addOptions([
      { label: 'Coaching', value: 'Coaching', description: 'Coaching lagbe', emoji: '🎯' },
      { label: 'Trial', value: 'Trial', description: 'Trial dite chai', emoji: '🔥' },
      { label: 'Report', value: 'Report', description: 'Kauke report korte chai', emoji: '🚨' },
      { label: 'Other', value: 'Other', description: 'Onno kichu', emoji: '💬' },
    ]);
  return new ActionRowBuilder().addComponents(menu);
}
function ticketPanelEmbed() {
  return embed('🎫 ISC Support Ticket', 'Niche theke karon select koro:\n\n🎯 **Coaching** - Coaching lagbe\n🔥 **Trial** - Trial dite chai\n🚨 **Report** - Report korte chai\n💬 **Other** - Onno kichu');
}
function aboutEmbed() {
  return embed('🤖 About ISC - Indian Sniper Clan',
  `**Hello! Ami ISC Bot!**\n\n` +
  `👑 **Boss:** ${BOSSES}\n` +
  `🎮 **Game:** Rivals\n` +
  `📞 **Call:** /call likhe amake VC te dako, ami introduce korbo\n` +
  `🎯 **Ami ki pari:** Tips, Sensi, Loadout, Practice, Squad, Meme, Roast\n` +
  `📝 **Join:** /register + Form fill koro\n` +
  `🔥 **Trial:** /ticket kholo\n\n` +
  `**Help lagle?** Niche Ticket kholo ba Email koro!`);
}
function helpRow() {
  return new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId('help_ticket').setLabel('🎫 Open Ticket').setStyle(ButtonStyle.Primary),
    new ButtonBuilder().setCustomId('help_email').setLabel('📧 Email Us').setStyle(ButtonStyle.Secondary),
    new ButtonBuilder().setCustomId('call_isc').setLabel('📞 Call ISC').setStyle(ButtonStyle.Success)
  );
}
function callRow() {
  return new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId('start_intro').setLabel('👋 Introduce Yourself').setStyle(ButtonStyle.Primary),
    new ButtonBuilder().setCustomId('show_about').setLabel('🤖 About ISC').setStyle(ButtonStyle.Secondary),
    new ButtonBuilder().setCustomId('leave_vc').setLabel('📞 Leave VC').setStyle(ButtonStyle.Danger)
  );
}

client.on('guildMemberAdd', async (member) => {
  try {
    const channel = member.guild.channels.cache.find(c => c.name === 'welcome' && c.type === ChannelType.GuildText)
      || member.guild.channels.cache.find(c => c.name.includes('welcome'));
    if (!channel) return;
    const e = embed('🔥 Welcome to ISC - Indian Sniper Clan!',
      `Hello ${member}! 👋\n\nAmi **ISC Bot**! Ami ${BOSSES} er assistant.\n\n**Ebar tor pala - Introduce kor!**\nTor naam ki? Kotha theke? Ki rank?\n\nNiche **Introduce Yourself** e click kor, tarpor About ISC dekh!`);
    await channel.send({ embeds: [e], components: [callRow()] });
  } catch (e) { console.log('Welcome error:', e.message); }
});

// Auto Hello jokhon keu VC te dhukbe
client.on('voiceStateUpdate', async (oldState, newState) => {
  try {
    if (newState.member.user.bot) return;
    if (!oldState.channelId && newState.channelId) {
      const conn = getVoiceConnection(newState.guild.id);
      if (conn) {
        await speakInVC(conn, `Hello ${newState.member.displayName}! Welcome to ISC. Please introduce yourself!`);
      }
    }
  } catch (e) { console.log('voiceState error:', e.message); }
});

client.on('messageCreate', async (msg) => {
  try {
    if (msg.author.bot) return;
    if (msg.content.startsWith('/')) return;
    const text = msg.content.toLowerCase();
    const username = msg.author.username;
    let reply = null;
    if (text.includes('hello') || text.includes('hii') || text === 'hi' || text.includes(' hey') || text.startsWith('hey')) reply = `Hey ${username}! 🔥 Kemon achis? Ami ISC Main Bot! Help lagle /menu likh!`;
    else if (text.includes('owner')) reply = `Owner holo amader @rreeyyaannsshhphantom.exe 🔥 ISC er Boss!`;
    else if (text.includes('join') || text.includes('register')) reply = `ISC te join korte form fill kor: ${FORM_LINK} 🔥`;
    else if (text.includes('trial')) reply = `Trial 1v1 3 Rounds hobe bro! Ready thakle /ticket kholo!`;
    else if (text.includes('sensi')) reply = `Best Sensi: DPI 800, In-Game 0.3-0.5, ADS 0.8 🔥`;
    else if (text.includes('kemon achis') || text.includes('how are you')) reply = `Ami bhalo achi bro! Tui kemon achis? 🔥`;
    else if (text.includes('bye') || text.includes('tata')) reply = `Bye bro! Abar asis! 🔥`;
    else if (text.includes('good morning')) reply = `Good Morning bro! 🔥 Ajke practice korbi to?`;
    else if (text.includes('good night')) reply = `Good Night bro! Kalke abar khelbo!`;
    else if (text.includes('help')) reply = `Help lagle /menu likh, sob command peye jabi! Ba /ticket kholo!`;
    else if (text.includes('khela') || text.includes('rivals') || text.includes('game')) reply = `Rivals khelbi? Squad baniye ne! 🔥`;
    else if (text.includes('ticket')) reply = `Ticket khulte /ticket likh bro!`;
    else if (text.includes('thanks') || text.includes('thank you')) reply = `Welcome bro! Anytime! 🔥`;
    if (reply) await msg.reply(reply);
  } catch (e) { console.log('Chatbot error:', e.message); }
});

client.on('interactionCreate', async (interaction) => {
  try {
    if (interaction.isButton()) {
      if (interaction.customId === 'call_isc') {
        const member = interaction.member;
        if (!member.voice.channel) return interaction.reply({ content: 'Age VC te dhoko bro! Tarpor Call ISC maro!', flags: MessageFlags.Ephemeral });
        await joinAndGreet(member, member.displayName);
        return interaction.reply({ embeds: [embed('📞 ISC VC te Dhukeche!', `Hello ${interaction.user}! 👋\n\nAmi VC te chole esechi! Ebar VC te mukhe introduce koro!`)], components: [callRow()], flags: MessageFlags.Ephemeral });
      }
      if (interaction.customId === 'leave_vc') {
        const conn = getVoiceConnection(interaction.guildId);
        if (conn) conn.destroy();
        return interaction.reply({ content: 'ISC VC theke beriye gelo! Bye bro! 🔥', flags: MessageFlags.Ephemeral });
      }
      if (interaction.customId === 'start_intro') {
        return interaction.reply({ content: `Hello ${interaction.user}! 👋 Ebar tumi introduce koro!\n\n**Naam:** ...\n**Kotha theke:** ...\n**Rank:** ...\n**Favourite Weapon:** ...`, flags: MessageFlags.Ephemeral });
      }
      if (interaction.customId === 'show_about') {
        return interaction.reply({ embeds: [aboutEmbed()], components: [helpRow()], flags: MessageFlags.Ephemeral });
      }
      if (interaction.customId === 'help_ticket') {
        return interaction.reply({ embeds: [ticketPanelEmbed()], components: [ticketPanelRow()], flags: MessageFlags.Ephemeral });
      }
      if (interaction.customId === 'help_email') {
        return interaction.reply({ embeds: [embed('📧 Email Us', `Help lagle mail koro:\n\n**${ISC_EMAIL}**`)], flags: MessageFlags.Ephemeral });
      }
      if (interaction.customId === 'close_ticket') {
        await interaction.reply('Ticket bondho hochhe...');
        setTimeout(() => interaction.channel.delete().catch(() => {}), 3000);
        return;
      }
    }
    if (interaction.isStringSelectMenu() && interaction.customId === 'ticket_select') {
      const reason = interaction.values[0];
      const guild = interaction.guild;
      const user = interaction.user;
      const channelName = `ticket-${user.username.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
      let existing = guild.channels.cache.find(c => c.name === channelName);
      if (existing) return interaction.reply({ content: `Tumar ticket already ache: ${existing}`, flags: MessageFlags.Ephemeral });
      const channel = await guild.channels.create({
        name: channelName,
        type: ChannelType.GuildText,
        permissionOverwrites: [
          { id: guild.roles.everyone.id, deny: [PermissionFlagsBits.ViewChannel] },
          { id: user.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.ReadMessageHistory] },
          { id: client.user.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] },
        ]
      });
      const closeBtn = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId('close_ticket').setLabel('🔒 Close Ticket').setStyle(ButtonStyle.Danger)
      );
      await channel.send({ content: `Hello ${user}, ISC Staff will help you soon. Reason: **${reason}**`, components: [closeBtn] });
      return interaction.reply({ content: `Ticket khola hoyeche: ${channel}`, flags: MessageFlags.Ephemeral });
    }
    if (!interaction.isChatInputCommand()) return;
    const { commandName } = interaction;
    const isStaff = interaction.member.permissions.has(PermissionFlagsBits.ManageMessages) || interaction.member.permissions.has(PermissionFlagsBits.Administrator);

    if (commandName === 'call') {
      const member = interaction.member;
      if (!member.voice.channel) return interaction.reply({ content: `❌ ${interaction.user}, age ekta Voice Channel e dhoko! Tarpor /call maro, ami VC te asbo! 🔥`, flags: MessageFlags.Ephemeral });
      await joinAndGreet(member, member.displayName);
      return interaction.reply({ embeds: [embed('📞 Hello! ISC Here! VC te Dhuklam!', `Hello ${interaction.user}! 👋\n\nAmi **ISC Bot**! ${BOSSES} er assistant.\n\nAmi VC te dhuke gechi, VC te Hello bollam!\n\n**Ebar tumi VC te mukhe introduce koro!** Tor naam, kotha theke, rank ki?\n\nHelp lagle /helpme likh!`)], components: [callRow()] });
    }
    if (commandName === 'leave') {
      const conn = getVoiceConnection(interaction.guildId);
      if (!conn) return interaction.reply({ content: 'Ami VC te nei bro!', flags: MessageFlags.Ephemeral });
      conn.destroy();
      return interaction.reply({ embeds: [embed('📞 ISC Left VC', 'Bye bro! Abar dakle /call maro! 🔥')] });
    }
    if (commandName === 'about') return interaction.reply({ embeds: [aboutEmbed()], components: [helpRow()] });
    if (commandName === 'introduce') return interaction.reply({ embeds: [embed('👋 Introduce Yourself!', `${interaction.user}, ebar tumi introduce koro!\n\n**Naam:**\n**Kotha theke:**\n**Rank:**\n**Favourite Weapon:**\n\nVC te mukhe bolo ba chat e likho! 🔥`)] });
    if (commandName === 'helpme') return interaction.reply({ embeds: [embed('🆘 Need Help?', `Hello ${interaction.user}!\n\nHelp lagle 2 ta option:\n\n🎫 **Ticket:** Private ticket kholo\n📧 **Email:** ${ISC_EMAIL} e mail koro`)], components: [helpRow()] });
    if (commandName === 'menu' || commandName === 'help') {
      const e = embed('🔥 ISC - Indian Sniper Clan | MENU', `**INFO:** /menu /help /ping /rules /owner /register /trial /serverinfo /userinfo /avatar /rank /leaderboard\n\n**NEW ISC VC:** /call /leave /about /introduce /helpme\n\n**RIVALS:** /tips /sensi /loadout /practice /map /sniper /movement /aim /clutch /duo /squad\n\n**FUN:** /meme /roast /8ball /coinflip /dice /joke /say /hug /slap /love /quote\n\n**ADMIN:** /kick /ban /unban /timeout /untimeout /clear /warn /slowmode /lock /unlock\n\n**TICKETS:** /ticket /ticket-panel /ticket-close /ticket-add /ticket-remove /ticket-claim /ticket-transcript\n\n**HELP:** Ticket kholo ba Email koro: ${ISC_EMAIL}\n\n**Owner:** ${BOSSES}`);
      return interaction.reply({ embeds: [e] });
    }
    if (commandName === 'ping') return interaction.reply({ embeds: [embed('🏓 Pong!', `Ping: ${client.ws.ping}ms`)] });
    if (commandName === 'rules') return interaction.reply({ embeds: [embed('📜 ISC Rules', '1. Respect sobaike\n2. **No Cheat = Ban**\n3. Use Clan Tag\n4. Stay Active\n5. No Toxic\n6. Follow Staff instructions')] });
    if (commandName === 'owner') return interaction.reply({ embeds: [embed('👑 ISC Owner', `Owner: **${BOSSES}** 🔥\nISC er Boss!`)] });
    if (commandName === 'register') return interaction.reply({ embeds: [embed('📝 Join ISC', `Form fill kor: ${FORM_LINK} 🔥\nTarpor /ticket kholo Trial er jonno!`)] });
    if (commandName === 'trial') return interaction.reply({ embeds: [embed('🔥 Trial Rules', 'Trial Rules 1v1 3 Rounds\nNo Toxic\nNo Cheat = Ban\nReady thakle /ticket kholo!')] });
    if (commandName === 'serverinfo') {
      const g = interaction.guild;
      return interaction.reply({ embeds: [embed('🏰 Server Info', `Name: ${g.name}\nMembers: ${g.memberCount}\nCreated: ${g.createdAt.toDateString()}\nOwner: @rreeyyaannsshhphantom.exe`)] });
    }
    if (commandName === 'userinfo') {
      const u = interaction.options.getUser('user') || interaction.user;
      const m = await interaction.guild.members.fetch(u.id).catch(() => null);
      return interaction.reply({ embeds: [embed('👤 User Info', `User: ${u.tag}\nID: ${u.id}\nJoined: ${m ? m.joinedAt.toDateString() : 'Unknown'}`)] });
    }
    if (commandName === 'avatar') {
      const u = interaction.options.getUser('user') || interaction.user;
      const e = embed(`🖼️ ${u.username} Avatar`, '').setImage(u.displayAvatarURL({ size: 512 }));
      return interaction.reply({ embeds: [e] });
    }
    if (commandName === 'rank') return interaction.reply({ embeds: [embed('🏆 Your Rank', `${interaction.user}, Tumi ISC er Pro Sniper! 🔥 Keep grinding!`)] });
    if (commandName === 'leaderboard') return interaction.reply({ embeds: [embed('🏆 ISC Leaderboard', '1. @rreeyyaannsshhphantom.exe - Boss 🔥\n2. Top Sniper - Coming Soon\n3. Practice kore rank barao!')] });
    if (commandName === 'tips') return interaction.reply({ embeds: [embed('🎯 Rivals Tips', '1. Crosshair placement high rakho\n2. Peek kore shoot koro\n3. Movement use koro\n4. Daily 30min aim practice')] });
    if (commandName === 'sensi') return interaction.reply({ embeds: [embed('🎯 Best Sensi', 'DPI 800, In-Game 0.3-0.5, ADS 0.8 🔥')] });
    if (commandName === 'loadout') return interaction.reply({ embeds: [embed('🔫 Best Loadout', 'AR + Sniper + Katana 🔥\nSniper for long, AR for close')] });
    if (commandName === 'practice') return interaction.reply({ embeds: [embed('🏋️ Practice Routine', '1. 10 min Aim Training\n2. 10 min Movement\n3. 3x 1v1 Custom\n4. Squad Scrims')] });
    if (commandName === 'map') return interaction.reply({ embeds: [embed('🗺️ Map Tips', 'Map er high ground control koro, corner check koro, sound sune peek koro!')] });
    if (commandName === 'sniper') return interaction.reply({ embeds: [embed('🎯 Sniper Tips', 'Hold angle, quick-scope practice koro, flick na kore tracking koro!')] });
    if (commandName === 'movement') return interaction.reply({ embeds: [embed('💨 Movement Tips', 'Slide + Jump + Strafe combo use koro, kokhono straight line e dourabe na!')] });
    if (commandName === 'aim') return interaction.reply({ embeds: [embed('🎯 Aim Tips', 'Daily aim trainer, sensi change koro na bar bar, warmup must!')] });
    if (commandName === 'clutch') return interaction.reply({ embeds: [embed('🔥 Clutch Tips', 'Calm thako, 1v1 kore fight nao, sound use koro, panic koro na!')] });
    if (commandName === 'duo') return interaction.reply({ embeds: [embed('👥 Duo Partner', `${interaction.user} Duo khujche! Join korte chaile reply dao! 🔥`)] });
    if (commandName === 'squad') return interaction.reply({ embeds: [embed('👥 Squad Up', `${interaction.user} Squad banachhe! Join korte chaile reply dao! 🔥`)] });
    const memes = ['ISC Sniper be like: 1 shot 1 kill 🔥', 'Enemy: Kotha theke marlo? ISC: Upor theke 😎', 'Rivals e amar aim: 100% ... miss 😂'];
    const jokes = ['Sniper ar WiFi er moddhe ki mil? Dutoi signal na pele kaaj kore na 😂', 'Keno sniper exam e fail korlo? Karon se shob somoy target miss kore!'];
    const quotes = ['"Aim small, miss small." 🔥', '"Practice makes a Sniper perfect."', '"Calm mind, steady aim."'];
    if (commandName === 'meme') return interaction.reply({ embeds: [embed('😂 Meme', memes[Math.floor(Math.random() * memes.length)])] });
    if (commandName === 'roast') {
      const u = interaction.options.getUser('user') || interaction.user;
      return interaction.reply({ embeds: [embed('🔥 Roast', `${u}, tor aim dekhe mone hoy tui chokh bondho kore khelis! 😂`)] });
    }
    if (commandName === '8ball') {
      const ans = ['Yes 🔥', 'No bro 😅', 'Pakka!', 'Try kor, hoye jabe!', '50-50!'];
      return interaction.reply({ embeds: [embed('🎱 8Ball', `Q: ${interaction.options.getString('question')}\nA: ${ans[Math.floor(Math.random() * ans.length)]}`)] });
    }
    if (commandName === 'coinflip') return interaction.reply({ embeds: [embed('🪙 Coinflip', Math.random() > 0.5 ? 'Heads! 🔥' : 'Tails! 🔥')] });
    if (commandName === 'dice') return interaction.reply({ embeds: [embed('🎲 Dice', `Tumi pele: ${Math.floor(Math.random() * 6) + 1} 🎲`)] });
    if (commandName === 'joke') return interaction.reply({ embeds: [embed('😂 Joke', jokes[Math.floor(Math.random() * jokes.length)])] });
    if (commandName === 'say') return interaction.reply({ content: interaction.options.getString('text') });
    if (commandName === 'hug') return interaction.reply({ embeds: [embed('🤗 Hug', `${interaction.user} hugged ${interaction.options.getUser('user')} 🤗`)] });
    if (commandName === 'slap') return interaction.reply({ embeds: [embed('👋 Slap', `${interaction.user} slapped ${interaction.options.getUser('user')} 😂`)] });
    if (commandName === 'love') return interaction.reply({ embeds: [embed('❤️ Love Meter', `${interaction.user} x ${interaction.options.getUser('user')} = ${Math.floor(Math.random() * 101)}% Love! ❤️`)] });
    if (commandName === 'quote') return interaction.reply({ embeds: [embed('💬 Quote', quotes[Math.floor(Math.random() * quotes.length)])] });
    if (commandName === 'ticket' || commandName === 'ticket-panel') {
      return interaction.reply({ embeds: [ticketPanelEmbed()], components: [ticketPanelRow()] });
    }
    if (commandName === 'ticket-close') {
      if (!interaction.channel.name.startsWith('ticket-')) return interaction.reply({ content: 'Eta ticket channel na!', flags: MessageFlags.Ephemeral });
      await interaction.reply('Ticket bondho hochhe...');
      setTimeout(() => interaction.channel.delete().catch(() => {}), 3000);
      return;
    }
    if (commandName === 'ticket-add') {
      const u = interaction.options.getUser('user');
      await interaction.channel.permissionOverwrites.edit(u.id, { ViewChannel: true, SendMessages: true });
      return interaction.reply({ embeds: [embed('✅ Ticket', `${u} ke ticket e add kora hoyeche!`)] });
    }
    if (commandName === 'ticket-remove') {
      const u = interaction.options.getUser('user');
      await interaction.channel.permissionOverwrites.edit(u.id, { ViewChannel: false });
      return interaction.reply({ embeds: [embed('✅ Ticket', `${u} ke ticket theke remove kora hoyeche!`)] });
    }
    if (commandName === 'ticket-claim') {
      if (!isStaff) return interaction.reply({ content: 'Only Staff!', flags: MessageFlags.Ephemeral });
      return interaction.reply({ embeds: [embed('✅ Ticket Claimed', `${interaction.user} ei ticket ta claim koreche! 🔥`)] });
    }
    if (commandName === 'ticket-transcript') {
      const msgs = await interaction.channel.messages.fetch({ limit: 50 });
      const text = [...msgs.values()].reverse().map(m => `${m.author.tag}: ${m.content}`).join('\n') || 'No messages';
      const file = new AttachmentBuilder(Buffer.from(text), { name: 'transcript.txt' });
      return interaction.reply({ content: 'Transcript:', files: [file] });
    }
    if (['kick','ban','unban','timeout','untimeout','clear','warn','slowmode','lock','unlock'].includes(commandName)) {
      if (!isStaff) return interaction.reply({ content: '❌ Only Staff can use this!', flags: MessageFlags.Ephemeral });
    }
    if (commandName === 'kick') {
      const u = interaction.options.getUser('user'); const m = await interaction.guild.members.fetch(u.id);
      await m.kick(interaction.options.getString('reason') || 'No reason');
      return interaction.reply({ embeds: [embed('👢 Kicked', `${u.tag} ke kick kora hoyeche!`)] });
    }
    if (commandName === 'ban') {
      const u = interaction.options.getUser('user');
      await interaction.guild.members.ban(u.id, { reason: interaction.options.getString('reason') || 'No reason' });
      return interaction.reply({ embeds: [embed('🔨 Banned', `${u.tag} ke ban kora hoyeche!`)] });
    }
    if (commandName === 'unban') {
      await interaction.guild.members.unban(interaction.options.getString('userid'));
      return interaction.reply({ embeds: [embed('✅ Unbanned', `ID ${interaction.options.getString('userid')} ke unban kora hoyeche!`)] });
    }
    if (commandName === 'timeout') {
      const u = interaction.options.getUser('user'); const m = await interaction.guild.members.fetch(u.id);
      await m.timeout(interaction.options.getInteger('minutes') * 60000, 'Timeout');
      return interaction.reply({ embeds: [embed('⏰ Timeout', `${u.tag} ke ${interaction.options.getInteger('minutes')} min timeout deoa hoyeche!`)] });
    }
    if (commandName === 'untimeout') {
      const u = interaction.options.getUser('user'); const m = await interaction.guild.members.fetch(u.id);
      await m.timeout(null);
      return interaction.reply({ embeds: [embed('✅ Untimeout', `${u.tag} er timeout remove kora hoyeche!`)] });
    }
    if (commandName === 'clear') {
      const amount = interaction.options.getInteger('amount');
      if (amount < 1 || amount > 100) return interaction.reply({ content: '1-100 er moddhe dao!', flags: MessageFlags.Ephemeral });
      await interaction.channel.bulkDelete(amount, true);
      return interaction.reply({ content: `${amount} ta message delete kora hoyeche!`, flags: MessageFlags.Ephemeral });
    }
    if (commandName === 'warn') return interaction.reply({ embeds: [embed('⚠️ Warn', `${interaction.options.getUser('user')} ke warn kora hoyeche! Reason: ${interaction.options.getString('reason') || 'No reason'}`)] });
    if (commandName === 'slowmode') {
      await interaction.channel.setRateLimitPerUser(interaction.options.getInteger('seconds'));
      return interaction.reply({ embeds: [embed('🐢 Slowmode', `Slowmode set: ${interaction.options.getInteger('seconds')} sec`)] });
    }
    if (commandName === 'lock') {
      await interaction.channel.permissionOverwrites.edit(interaction.guild.roles.everyone, { SendMessages: false });
      return interaction.reply({ embeds: [embed('🔒 Locked', 'Channel lock kora hoyeche!')] });
    }
    if (commandName === 'unlock') {
      await interaction.channel.permissionOverwrites.edit(interaction.guild.roles.everyone, { SendMessages: true });
      return interaction.reply({ embeds: [embed('🔓 Unlocked', 'Channel unlock kora hoyeche!')] });
    }
  } catch (e) {
    console.log('Interaction error:', e.message);
    if (!interaction.replied && !interaction.deferred) interaction.reply({ content: 'Error hoyeche bro! Try again.', flags: MessageFlags.Ephemeral }).catch(() => {});
  }
});

client.login(TOKEN);
client.on('error', (e) => console.log('Client error:', e.message));
