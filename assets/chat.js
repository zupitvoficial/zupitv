(() => {
  'use strict';
  const chat = document.getElementById('zupi-chat');
  const toggle = document.getElementById('zupi-chat-toggle');
  const close = chat?.querySelector('.zupi-chat__close');
  const messages = document.getElementById('zupi-chat-messages');
  const options = document.getElementById('zupi-chat-options');
  if (!chat || !toggle || !close || !messages || !options) return;

  const agentPhoto = 'assets/atendente-zupi.webp';
  const faq = [
    { q: 'A ZUPI TV tem teste grátis?', a: 'Então, vou te explicar direitinho! 😊 A ZUPI TV não trabalha com teste grátis antes da compra. Mas pode ficar tranquilo(a), porque sua compra conta com garantia de 7 dias. Isso significa que você pode conhecer o serviço e, caso não fique satisfeito(a), poderá solicitar o reembolso dentro desse prazo, conforme as condições da garantia. É uma forma de você comprar com mais tranquilidade!' },
    { q: 'Em quais dispositivos a ZUPI TV funciona?', a: 'A ZUPI TV é compatível com diversas categorias de dispositivos! 😍 Você pode aproveitar os conteúdos em Smart TVs, TV Box, celulares, tablets e notebooks. Assim, fica muito mais fácil assistir aos seus conteúdos favoritos na tela que preferir. E a compatibilidade depende do dispositivo e do aplicativo utilizado.' },
    { q: 'Como faço para instalar a ZUPI TV?', a: 'Pode ficar tranquilo(a), porque a instalação é muito simples! ❤️ Depois da compra, nossa equipe de suporte te orienta durante todo o processo. Você recebe ajuda para instalar e configurar tudo no seu aparelho. Normalmente, o procedimento leva menos de 2 minutos. Você não precisa entender de tecnologia para conseguir utilizar!' },
    { q: 'Como funciona a compra e a ativação?', a: 'É bem simples! 😊 Você escolhe o plano que preferir, realiza o pagamento e, depois da confirmação, recebe os dados de acesso diretamente no seu e-mail. A liberação é feita imediatamente após a confirmação da compra. Depois é só seguir as orientações de instalação e aproveitar!' },
    { q: 'Quantos canais e conteúdos a ZUPI TV possui?', a: 'Olha, tem bastante coisa para aproveitar! 😍 A ZUPI TV conta com mais de 50 mil conteúdos e aproximadamente 4 mil canais ao vivo, além de uma grande variedade de opções de entretenimento. É muito conteúdo reunido em um só lugar para você aproveitar com muito mais praticidade!' },
    { q: 'A ZUPI TV funciona em Smart TV?', a: 'Sim! ❤️ A ZUPI TV foi pensada para oferecer praticidade em diferentes categorias de Smart TVs. Você também pode utilizar em outros dispositivos compatíveis, como TV Box, celulares, tablets e notebooks. Assim, consegue assistir diretamente na televisão ou em outros aparelhos.' },
    { q: 'Posso utilizar a ZUPI TV no celular ou tablet?', a: 'Pode sim! 😍 Você também consegue aproveitar a ZUPI TV pelo celular ou tablet, desde que o aparelho seja compatível com o aplicativo utilizado. É ótimo para assistir quando estiver fora de casa ou simplesmente quando quiser aproveitar seus conteúdos em outra tela!' },
    { q: 'A ZUPI TV precisa de atualização?', a: 'Pode ficar tranquilo(a)! 😊 As atualizações e a manutenção do serviço são realizadas pela própria empresa. Assim, você não precisa ficar procurando atualizações de conteúdo por conta própria. Nosso objetivo é manter tudo organizado e proporcionar uma experiência cada vez melhor!' },
    { q: 'Como recebo meu acesso depois da compra?', a: 'Assim que o pagamento for confirmado, seus dados de acesso serão enviados diretamente para o e-mail informado na compra. ❤️ Por isso, é importante conferir também a caixa de spam ou lixo eletrônico caso não encontre a mensagem na caixa de entrada. Depois é só seguir as instruções para começar a utilizar!' },
    { q: 'Quantas telas posso utilizar ao mesmo tempo?', a: 'Isso depende do plano que você escolher! 😊 Temos opções para diferentes necessidades, desde quem deseja utilizar em uma tela até quem precisa de várias telas simultaneamente. Existem planos de 1, 2 e 4 telas, além da opção vitalícia de 6 telas. Assim você escolhe a opção que combina melhor com sua família e seus dispositivos!' },
    { q: 'Qual velocidade de internet preciso ter?', a: 'Uma boa conexão com a internet é importante para aproveitar melhor os conteúdos! ❤️ O ideal é utilizar uma conexão estável, principalmente quando for assistir em alta qualidade. Se possível, prefira uma boa conexão Wi-Fi ou cabo de rede na televisão. Dessa forma, você terá uma experiência mais agradável.' },
    { q: 'Quais são os planos e valores da ZUPI TV?', a: 'Temos opções para diferentes necessidades! 😍 Atualmente, você encontra planos anuais de 1, 2 e 4 telas, além de uma opção vitalícia de 6 telas, com pagamento único. Assim você pode escolher o plano que faz mais sentido para você. Vou deixar aqui o botão para conferir todos os valores e detalhes!', buy: true },
    { q: 'Como funciona a garantia de 7 dias?', a: 'Essa é uma das vantagens de comprar com mais tranquilidade! ❤️ A ZUPI TV oferece garantia de 7 dias. Ou seja, depois da compra, você tem esse prazo para conhecer o serviço. Caso não fique satisfeito(a), poderá solicitar o reembolso dentro do período de garantia, respeitando as condições comerciais aplicáveis. É mais segurança na hora de decidir!', buy: true },
    { q: 'E se eu tiver algum problema ou precisar de ajuda?', a: 'Pode contar com a gente! ❤️ A ZUPI TV possui suporte para ajudar você com a instalação, configuração e eventuais dificuldades de utilização. Nossa equipe está preparada para orientar você durante o processo. A ideia é que você não fique perdido(a) e consiga aproveitar o serviço com tranquilidade!' }
  ];

  let initialized = false;
  let replying = false;
  let typingNode = null;

  function scrollToBottom() { messages.scrollTop = messages.scrollHeight; }
  function addMessage(text, who, buy = false) {
    const row = document.createElement('div');
    row.className = `zupi-chat__message zupi-chat__message--${who}`;
    if (who === 'agent') {
      const avatar = document.createElement('img');
      avatar.className = 'zupi-chat__message-avatar';
      avatar.src = agentPhoto;
      avatar.alt = 'Atendimento ZUPI TV';
      row.appendChild(avatar);
    }
    const bubble = document.createElement('div');
    bubble.className = 'zupi-chat__bubble';
    bubble.textContent = text;
    if (buy) {
      const link = document.createElement('a');
      link.className = 'zupi-chat__buy';
      link.href = '#planos';
      link.textContent = 'VER PLANOS E COMPRAR';
      link.addEventListener('click', () => setTimeout(() => setOpen(false), 180));
      bubble.appendChild(document.createElement('br'));
      bubble.appendChild(link);
    }
    row.appendChild(bubble);
    messages.appendChild(row);
    scrollToBottom();
  }
  function showTyping() {
    const row = document.createElement('div');
    row.className = 'zupi-chat__message zupi-chat__message--agent';
    const avatar = document.createElement('img');
    avatar.className = 'zupi-chat__message-avatar'; avatar.src = agentPhoto; avatar.alt = 'Atendimento ZUPI TV';
    const bubble = document.createElement('div'); bubble.className = 'zupi-chat__bubble zupi-chat__typing';
    for (let i = 0; i < 3; i++) bubble.appendChild(document.createElement('span'));
    row.append(avatar, bubble); messages.appendChild(row); typingNode = row; scrollToBottom();
  }
  function renderOptions() {
    options.replaceChildren();
    const back = document.createElement('button');
    back.type = 'button'; back.className = 'zupi-chat__option';
    back.textContent = '↩ Voltar às perguntas frequentes';
    back.addEventListener('click', () => { options.scrollTop = 0; options.querySelectorAll('button[data-question]').forEach(b => b.focus()); });
    options.appendChild(back);
    faq.forEach((item, index) => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'zupi-chat__option'; button.dataset.question = String(index);
      button.textContent = `${index + 1}. ${item.q}`;
      button.disabled = replying;
      button.addEventListener('click', () => chooseQuestion(index));
      options.appendChild(button);
    });
  }
  function setOptionsDisabled(disabled) { options.querySelectorAll('button').forEach(button => { button.disabled = disabled; }); }
  function chooseQuestion(index) {
    if (replying || !faq[index]) return;
    const item = faq[index]; replying = true;
    addMessage(item.q, 'user'); setOptionsDisabled(true); showTyping();
    const delay = Math.min(6200, Math.max(3000, 3000 + Math.floor(item.a.length / 100) * 350));
    window.setTimeout(() => {
      if (typingNode) typingNode.remove(); typingNode = null;
      addMessage(item.a, 'agent', Boolean(item.buy));
      replying = false; renderOptions();
    }, delay);
  }
  function initialize() {
    if (initialized) return; initialized = true;
    addMessage('Olá! Seja muito bem-vindo(a) à ZUPI TV! 😊 Eu sou do atendimento e estou aqui para ajudar. Escolha uma das opções abaixo e vou te explicar tudinho!', 'agent');
    renderOptions();
  }
  function setOpen(open) {
    chat.classList.toggle('is-open', open);
    chat.setAttribute('aria-hidden', String(!open));
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar atendimento ZUPI TV' : 'Abrir atendimento ZUPI TV');
    if (open) { initialize(); window.setTimeout(() => options.querySelector('button')?.focus(), 100); }
    else toggle.focus();
  }
  toggle.addEventListener('click', () => setOpen(!chat.classList.contains('is-open')));
  close.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && chat.classList.contains('is-open')) setOpen(false); });
})();
