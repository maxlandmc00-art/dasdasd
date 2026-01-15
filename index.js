const express = require('express');
const { Client, GatewayIntentBits } = require('discord.js');

const app = express();

app.get('/', (req, res) => {
  res.send('Botlar aktif!');
});

app.listen(3000, () => {
  console.log('Uptime servisi çalışıyor.');
});

// TOKENLERİ BURAYA YAZ
const tokens = [

];

tokens.forEach((token, index) => {
  const client = new Client({ intents: [GatewayIntentBits.Guilds] });

  client.on('ready', () => {
    console.log(`[BOT ${index + 1}] ${client.user.tag} aktif!`);
  });

  client.login(token).catch(err => {
    console.error(`[HATA] Bot ${index + 1} başlatılamadı: ${err.message}`);
  });
});