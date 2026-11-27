/* =========================================================
   QUIZ – Qual o País?
   Controla a troca de telas, as perguntas e a pontuação.
   ========================================================= */

// Perguntas do quiz (bandeira, opções e índice da resposta certa)
const perguntas = [
  {
    bandeira: "images/bandeira-coreia-do-sul.svg",
    nome: "Coreia do Sul",
    opcoes: ["Coreia Do Sul", "Rússia", "Colômbia"],
    correta: 0,
  },
  {
    bandeira: "images/bandeira-bahamas.svg",
    nome: "Bahamas",
    opcoes: ["Zâmbia", "Bahamas", "Peru"],
    correta: 1,
  },
  {
    bandeira: "images/bandeira-libano.svg",
    nome: "Líbano",
    opcoes: ["Líbano", "Hungria", "Angola"],
    correta: 0,
  },
];

const PONTOS_POR_ACERTO = 25;
const PONTOS_INICIAIS_ANNA = 120;

// Estado do jogo
let perguntaAtual = 0;
let acertos = 0;
let respondeu = false;

// Elementos da página
const elTitulo = document.getElementById("quiz-titulo");
const elProgresso = document.getElementById("quiz-progresso");
const elBandeira = document.getElementById("quiz-bandeira");
const elOpcoes = document.getElementById("quiz-opcoes");
const elPontos = document.getElementById("quiz-pontos");
const elProximo = document.getElementById("quiz-proximo");
const elEstrelas = document.querySelectorAll("#resultado-estrelas .estrela");
const elResultadoPontos = document.getElementById("resultado-pontos");
const elPontosAnna = document.getElementById("placar-pontos-anna");
const elAviso = document.getElementById("aviso-rapido");

/* ---------- Troca de telas ---------- */
function irParaTela(id) {
  document.querySelectorAll(".tela").forEach((tela) => {
    tela.classList.toggle("ativa", tela.id === id);
  });
}

/* ---------- Quiz ---------- */
function comecarQuiz() {
  perguntaAtual = 0;
  acertos = 0;
  mostrarPergunta();
  irParaTela("tela-quiz");
}

function mostrarPergunta() {
  const pergunta = perguntas[perguntaAtual];
  const numero = perguntaAtual + 1;
  respondeu = false;

  elTitulo.textContent = `Questão ${numero}`;
  elProgresso.style.width = `${(numero / perguntas.length) * 100}%`;
  elBandeira.src = pergunta.bandeira;
  elBandeira.alt = `Bandeira de ${pergunta.nome}`;
  atualizarPontos();

  // Cria os botões de resposta
  elOpcoes.innerHTML = "";
  pergunta.opcoes.forEach((texto, indice) => {
    const botao = document.createElement("button");
    botao.className = "opcao";
    botao.textContent = texto;
    botao.addEventListener("click", () => responder(indice, botao));
    elOpcoes.appendChild(botao);
  });

  // Último botão vira "Finalizar"
  elProximo.textContent = numero === perguntas.length ? "Finalizar" : "Próximo";
  elProximo.classList.remove("visivel");
}

function responder(indiceEscolhido, botaoEscolhido) {
  if (respondeu) return;
  respondeu = true;

  const pergunta = perguntas[perguntaAtual];
  const botoes = elOpcoes.querySelectorAll(".opcao");
  botoes.forEach((b) => (b.disabled = true));

  // 1º passo: marca a opção escolhida em laranja
  botaoEscolhido.classList.add("opcao--selecionada");
  elProximo.classList.add("visivel");

  // 2º passo: mostra a certa (verde) e a errada (vermelho)
  setTimeout(() => {
    botaoEscolhido.classList.remove("opcao--selecionada");
    botoes[pergunta.correta].classList.add("opcao--certa");

    if (indiceEscolhido === pergunta.correta) {
      acertos++;
    } else {
      botaoEscolhido.classList.add("opcao--errada");
    }
    atualizarPontos();
  }, 600);
}

function atualizarPontos() {
  elPontos.textContent = `Pontos: ${acertos} / ${perguntaAtual + 1}`;
}

function proximaPergunta() {
  if (!respondeu) return;

  if (perguntaAtual < perguntas.length - 1) {
    perguntaAtual++;
    mostrarPergunta();
  } else {
    mostrarResultado();
  }
}

/* ---------- Resultado ---------- */
function mostrarResultado() {
  const pontosGanhos = acertos * PONTOS_POR_ACERTO;

  elEstrelas.forEach((estrela) => estrela.classList.remove("cheia"));
  irParaTela("tela-resultado");

  // Acende uma estrela por acerto, uma de cada vez
  for (let i = 0; i < acertos; i++) {
    setTimeout(() => elEstrelas[i].classList.add("cheia"), 500 + i * 250);
  }

  elResultadoPontos.textContent = `Você ganhou ${pontosGanhos} pts`;
  elPontosAnna.textContent = `${PONTOS_INICIAIS_ANNA + pontosGanhos} pontos`;
}

/* ---------- Aviso "Em breve" ---------- */
let temporizadorAviso;
function mostrarAviso(texto) {
  elAviso.textContent = texto;
  elAviso.classList.add("visivel");
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(() => elAviso.classList.remove("visivel"), 1800);
}

/* ---------- Cliques ---------- */
document.addEventListener("click", (evento) => {
  const alvo = evento.target.closest("[data-ir], [data-comecar-quiz], [data-em-breve]");
  if (!alvo) return;
  evento.preventDefault();

  if (alvo.hasAttribute("data-comecar-quiz")) comecarQuiz();
  else if (alvo.hasAttribute("data-em-breve")) mostrarAviso("Em breve! 🚀");
  else irParaTela(alvo.dataset.ir);
});

elProximo.addEventListener("click", proximaPergunta);
