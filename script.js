document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const sceneBallet = document.getElementById('sceneBallet');
  const scenePhysio = document.getElementById('scenePhysio');
  const btnBallet = document.getElementById('btnBallet');
  const btnPhysio = document.getElementById('btnPhysio');
  const btnReplay = document.getElementById('btnReplay');
  const actBadge = document.getElementById('actBadge');

  // Elementos de edição
  const editToggle = document.getElementById('editToggle');
  const editorModal = document.getElementById('editorModal');
  const closeEditor = document.getElementById('closeEditor');
  const editorForm = document.getElementById('editorForm');
  const resetDefault = document.getElementById('resetDefault');

  const displayRecipient = document.getElementById('displayRecipient');
  const displaySubtitle = document.getElementById('displaySubtitle');
  const displayMessage = document.getElementById('displayMessage');
  const displaySignature = document.getElementById('displaySignature');

  const inputRecipient = document.getElementById('inputRecipient');
  const inputSubtitle = document.getElementById('inputSubtitle');
  const inputMessage = document.getElementById('inputMessage');
  const inputSignature = document.getElementById('inputSignature');

  const DEFAULT_DATA = {
    recipient: 'Para Lari Fonseca',
    subtitle: 'Da disciplina do palco à arte de transformar vidas',
    message:
      'Quem conhece a arte do ballet sabe que cada movimento leve exige força, disciplina, dedicação e muito treino. Hoje, você leva essa mesma sensibilidade para a fisioterapia ajudando outras pessoas a reencontrarem o próprio equilíbrio, o movimento e a liberdade, fazendo o que você mais gosta. Sei que às vezes podem aparecer dias difíceis tanto no ballet quanto na sua faculdade, mas saiba que você vai sempre passar de cabeça erguida por eles, pois tem amor e brilho no olhar pelos caminhos que escolheu trilhar. Também não posso esquecer do seu serviço, onde entrou sem experiência e nervosa, e hoje já sabe bastante coisa e tem uma admiração gigante lá dentro. Que nunca falte brilho nos seus passos nem propósito nas suas mãos! Te amo e tenho muito orgulho de você por ter finalizado mais um ano de faculdade, ballet e serviço.',
    signature: 'Com admiração e carinho João Victor✨'
  };

  let currentScene = 'ballet';
  let autoTransitionTimer = null;

  // Alternância entre Bailarina e Fisioterapeuta
  function setScene(scene) {
    currentScene = scene;

    if (scene === 'ballet') {
      body.classList.remove('scene-physio');
      body.classList.add('scene-ballet');
      sceneBallet.classList.add('active');
      scenePhysio.classList.remove('active');
      btnBallet.classList.add('active');
      btnPhysio.classList.remove('active');
      actBadge.textContent = 'Ato I • A Leveza da Dança';
    } else {
      body.classList.remove('scene-ballet');
      body.classList.add('scene-physio');
      scenePhysio.classList.add('active');
      sceneBallet.classList.remove('active');
      btnPhysio.classList.add('active');
      btnBallet.classList.remove('active');
      actBadge.textContent = 'Ato II • A Arte de Cuidar';
    }
  }

  function startAutoStory() {
    clearTimeout(autoTransitionTimer);
    setScene('ballet');
    autoTransitionTimer = setTimeout(() => {
      setScene('physio');
    }, 5500);
  }

  btnBallet.addEventListener('click', () => {
    clearTimeout(autoTransitionTimer);
    setScene('ballet');
  });

  btnPhysio.addEventListener('click', () => {
    clearTimeout(autoTransitionTimer);
    setScene('physio');
  });

  btnReplay.addEventListener('click', () => {
    startAutoStory();
  });

  // Persistência e Edição
  function loadSavedData() {
    const saved = localStorage.getItem('lari_motivation_v1');
    const data = saved ? JSON.parse(saved) : DEFAULT_DATA;

    displayRecipient.textContent = data.recipient;
    displaySubtitle.textContent = data.subtitle;
    displayMessage.textContent = data.message;
    displaySignature.textContent = data.signature;

    inputRecipient.value = data.recipient;
    inputSubtitle.value = data.subtitle;
    inputMessage.value = data.message;
    inputSignature.value = data.signature;
  }

  editToggle.addEventListener('click', () => {
    editorModal.classList.add('open');
    editorModal.setAttribute('aria-hidden', 'false');
  });

  closeEditor.addEventListener('click', () => {
    editorModal.classList.remove('open');
    editorModal.setAttribute('aria-hidden', 'true');
  });

  editorModal.addEventListener('click', (e) => {
    if (e.target === editorModal) {
      editorModal.classList.remove('open');
      editorModal.setAttribute('aria-hidden', 'true');
    }
  });

  editorForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const updated = {
      recipient: inputRecipient.value.trim() || DEFAULT_DATA.recipient,
      subtitle: inputSubtitle.value.trim() || DEFAULT_DATA.subtitle,
      message: inputMessage.value.trim() || DEFAULT_DATA.message,
      signature: inputSignature.value.trim() || DEFAULT_DATA.signature
    };
    localStorage.setItem('lari_motivation_v1', JSON.stringify(updated));
    loadSavedData();
    editorModal.classList.remove('open');
    editorModal.setAttribute('aria-hidden', 'true');
  });

  resetDefault.addEventListener('click', () => {
    localStorage.removeItem('lari_motivation_v1');
    loadSavedData();
  });

  // Partículas sutis no fundo
  const canvas = document.getElementById('particlesCanvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.8,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -Math.random() * 0.45 - 0.15,
      alpha: Math.random() * 0.55 + 0.2
    }));
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const color = currentScene === 'ballet' ? '244, 114, 182' : '34, 211, 238';

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.y < -10) {
        p.y = canvas.height + 10;
        p.x = Math.random() * canvas.width;
      }
      if (p.x < -10) p.x = canvas.width + 10;
      if (p.x > canvas.width + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${color}, ${p.alpha})`;
      ctx.fill();
    });

    requestAnimationFrame(animateParticles);
  }

  window.addEventListener('resize', () => {
    resizeCanvas();
    createParticles();
  });

  // Inicialização
  loadSavedData();
  resizeCanvas();
  createParticles();
  animateParticles();
  startAutoStory();
});