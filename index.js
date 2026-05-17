require('dotenv').config();
const { Telegraf } = require('telegraf');
const express = require('express');

const token = process.env.TELEGRAM_TOKEN;
const port = process.env.PORT || 3000;

if (!token) {
  console.error("Erro: TELEGRAM_TOKEN não configurado no ambiente.");
  process.exit(1);
}

const bot = new Telegraf(token);

// --- COMANDOS E LÓGICA DO BOT (FOCO: FESTA CAIPIRA) ---

const gatilhosSaudacao = ['oi', 'olá', 'ola', 'bom dia', 'boa tarde', 'boa noite', 'menu', 'inicio', 'início', 'paz', '/start', 'festa', 'ajudar'];

bot.on('text', async (ctx) => {
  const body = ctx.message.text.toLowerCase().trim();
  const name = ctx.from.first_name || 'irmão(ã)';

  // 1. Mensagem de Boas-Vindas e Menu Caipira
  if (gatilhosSaudacao.includes(body)) {
    return ctx.reply(
      `Olá, ${name}✨! 👋\n` +
      `*Opa! Seja bem-vindo ao canal da nossa Festa Caipira!* 🌽🔥\n\n` +
      `A nossa festança tá chegando e ó... pra esse Arraiá ficar bonito demais da conta, nóis precisa da ajuda de ocês! Quer saber como participar e ajudar a nossa igreja? 🎉🤠\n\n` +
      `Escolha uma das opções abaixo digitando apenas o número:\n\n` +
      `1️⃣ Data e horário 🗓️\n` +
      `2️⃣ Contribuir em valores 💰\n` +
      `3️⃣ Contribuir com alimentos 🌭\n` +
      `4️⃣ Prendas e prêmios 🎁\n` +
      `5️⃣ Servir na Festa 🙋‍♂️🙋‍♀️\n\n` +
      `_Digite o número da opção que deseja saber mais!_`, 
      { parse_mode: 'Markdown' }
    );
  }

  // 2. Opção 1: Data, Horário e Localização
  if (body === '1') {
    return ctx.reply(
      `🗓️ *Anote aí pra não esquecer, sô!*\n\n` +
      `🔥 *Dia 18/07 (Sábado)*\n` +
      `🕔 *À partir das 17h*\n\n` +
      `📍 *Nossa Localização:*\n` +
      `Rua Dr. Zuquim, 1228 - Santana.\n\n` +
      `🤠 Já clica no link do mapa pra não se perder no caminho:\n` +
      `https://maps.app.goo.gl/ivRpURgj4tLcYWM88`, 
      { parse_mode: 'Markdown' }
    );
  } 

  // 3. Opção 2: Contribuir em Valores
  if (body === '2') {
    return ctx.reply(
      `💰 *Contribuir em Valores para a Festança* 💰\n\n` +
      `Se ocê quer dar aquela força financeira para ajudar a nossa igreja na organização e nos custos desse Arraiá abençoado, o nosso PIX está aqui bem facinho!\n\n` +
      `🔑 *Chave PIX:* \`cantinaverbosantana@gmail.com\`\n\n` +
      `📲 *Importante:* Assim que fizer o PIX, manda o comprovante lá no WhatsApp da nossa Secretaria pra gente registrar certinho, tá bão?\n\n` +
      `👉 [Clique aqui para enviar o comprovante](https://wa.me/5511988897593)\n\n` +
      `Nóis agradece demais pelo seu coração generoso! Deus abençoe! 🙌💛`, 
      { parse_mode: 'Markdown', disable_web_page_preview: true }
    );
  }

  // 4. Opção 3: Contribuir com Alimentos
  if (body === '3') {
    return ctx.reply(
      `🌭 *Contribuir com Alimentos* 🍿\n\n` +
      `Pra nossa festança ter aquela comilança boa, ocê pode nos ajudar trazendo ingredientes ou quitutes do nosso cardápio!\n\n` +
      `📋 Nós temos uma *lista completa de necessidades*. Pra dar uma olhadinha nela e escolher com o que vai colaborar, é só chamar as irmãs responsáveis no WhatsApp:\n\n` +
      `👩‍🌾 *Eliana:* [Clique aqui para falar com a Eliana](https://wa.me/5511995039228)\n` +
      `👩‍🌾 *Fernanda:* [Clique aqui para falar com a Fernanda](https://wa.me/5511980991033)\n\n` +
      `Deus abençoe imensamente a sua generosidade! 🙏💛`, 
      { parse_mode: 'Markdown', disable_web_page_preview: true }
    );
  }

  // 5. Opção 4: Prendas e Prêmios
  if (body === '4') {
    return ctx.reply(
      `🎁 *Prendas e Prêmios para as Brincadeiras e Bingo* 🎉\n\n` +
      `O que seria de um Arraiá sem as brincadeiras e aquele bingo arretado que todo mundo espera o ano inteiro, não é mesmo? 🤠\n\n` +
      `Você pode nos ajudar doando:\n` +
      `• *Prendas:* Brinquedinhos e mimos para as barracas de brincadeiras (pescaria, boca do palhaço, etc.).\n` +
      `• *Prêmios:* Itens bem bacanas ou até *vouchers de serviços* dos irmãos que têm negócio próprio (manicure, barbearia, consultoria, doces, etc.). É uma ótima chance de ajudar a festa e divulgar o seu trabalho!\n\n` +
      `Se ocê puder conseguir ou doar algum prêmio, por favor, combine tudo com a nossa irmã responsável:\n\n` +
      `👩‍🌾 *Fabiana:* [Clique aqui para falar com a Fabiana](https://wa.me/5511952687126)\n\n` +
      `Sua ajuda vai fazer a alegria de muita gente! Muito obrigado! 🙌✨`, 
      { parse_mode: 'Markdown', disable_web_page_preview: true }
    );
  }

  // 6. Opção 5: Servir na Festa
  if (body === '5') {
    return ctx.reply(
      `🙋‍♂️🙋‍♀️ *Servir na Nossa Festança!* 🤠🎉\n\n` +
      `Ah, mas trabalhar na obra é bom demais da conta! Pra nossa festa acontecer de um jeito lindo, nóis precisa de voluntários para ajudar nas barracas de comida, nas brincadeiras, no apoio e na arrumação.\n\n` +
      `Quer colocar a mão na massa e servir junto com a gente? Venha fazer parte da nossa equipe! Chame a nossa irmã responsável para ver onde tem uma vaga para o seu talento:\n\n` +
      `👩‍🌾 *Vanessa Zanini:* [Clique aqui para falar com a Vanessa](https://wa.me/5511945773372)\n\n` +
      `Vem servir com alegria! Contamos com ocê! 🌾💛`, 
      { parse_mode: 'Markdown', disable_web_page_preview: true }
    );
  }

  // 7. Mensagem de erro personalizada para o tema
  if (body.length < 15) {
    return ctx.reply(
      `Eita, ${name}! Não entendi o que ocê digitou não. 🤔\n\n` +
      `Para ver as opções da nossa festa, digite *MENU* ou escolha um número de 1 a 5.`, 
      { parse_mode: 'Markdown' }
    );
  }
});


// --- CONFIGURAÇÃO DE AMBIENTE HÍBRIDA (LOCAL vs RAILWAY vs RENDER) ---

if (process.env.RAILWAY_STATIC_URL || process.env.RENDER_EXTERNAL_URL || process.env.WEBHOOK_URL) {
  // Configuração para Produção (Webhooks usando Express)
  const app = express();
  
  // Captura de forma inteligente a URL automática do Render, Railway ou uma manual
  const domain = process.env.WEBHOOK_URL || process.env.RENDER_EXTERNAL_URL || `https://${process.env.RAILWAY_STATIC_URL}`;
  
  app.use(bot.webhookCallback('/telegram-updates'));
  
  bot.telegram.setWebhook(`${domain}/telegram-updates`)
    .then(() => console.log(`✨ Webhook ativo com sucesso em: ${domain}/telegram-updates`))
    .catch((err) => console.error('Erro ao configurar webhook do Telegram:', err));

  app.listen(port, () => {
    console.log(`Servidor de produção HTTP ouvindo na porta ${port}`);
  });
} else {
  // Configuração Local: Executa via Polling (Ideal para desenvolvimento e sua validação de hoje)
  console.log("🤖 Iniciando bot da Festa Caipira localmente...");
  
  bot.telegram.deleteWebhook()
    .then(() => {
      bot.launch();
      console.log("🚀 Bot online localmente via Polling! Pode testar no Telegram, sô!");
    })
    .catch((err) => console.error('Erro ao limpar webhook local:', err));
}

// Encerramento controlado e seguro do bot
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));