const temas = {
  esporte: ["FUTEBOL", "BASQUETE", "TENIS", "NATAÇÃO", "VOLEI"],
  comida: ["PIZZA", "HAMBURGUER", "SORVETE", "CHOCOLATE", "MASSA"],
  animais: ["CACHORRO", "GATO", "ELEFANTE", "TIGRE", "LEAO"],
  objetos: ["CADEIRA", "MESA", "COMPUTADOR", "CELULAR", "LIVRO"]
};

let palavraSecreta = "";
let palavraAtual = [];
let erros = 0;
const maxErros = 6;
let letrasErradas = [];

const palavraDiv = document.getElementById("palavra");
const letrasDiv = document.getElementById("letras");
const mensagem = document.getElementById("mensagem");
const restartBtn = document.getElementById("restart");
const canvas = document.getElementById("forca");
const ctx = canvas.getContext("2d");
const temaSelect = document.getElementById("tema");
const errosLetrasDiv = document.getElementById("erros-letras");

function desenharBase() {
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#333";
  ctx.beginPath();
  ctx.moveTo(10, 190);
  ctx.lineTo(190, 190); 
  ctx.moveTo(50, 190);
  ctx.lineTo(50, 20);  
  ctx.lineTo(120, 20); 
  ctx.lineTo(120, 40); 
  ctx.stroke();
}

function desenharBoneco() {
  if (erros >= 1) { ctx.beginPath(); ctx.arc(120, 55, 15, 0, Math.PI*2); ctx.stroke(); }
  if (erros >= 2) { ctx.moveTo(120, 70); ctx.lineTo(120, 120); ctx.stroke(); }
  if (erros >= 3) { ctx.moveTo(120, 80); ctx.lineTo(100, 100); ctx.stroke(); }
  if (erros >= 4) { ctx.moveTo(120, 80); ctx.lineTo(140, 100); ctx.stroke(); }
  if (erros >= 5) { ctx.moveTo(120, 120); ctx.lineTo(100, 150); ctx.stroke(); }
  if (erros >= 6) { ctx.moveTo(120, 120); ctx.lineTo(140, 150); ctx.stroke(); }
}

function iniciarJogo() {
  const tema = temaSelect.value;
  const lista = temas[tema];
  palavraSecreta = lista[Math.floor(Math.random() * lista.length)];
  palavraAtual = Array(palavraSecreta.length).fill("_");
  erros = 0;
  letrasErradas = [];
  mensagem.textContent = "";
  errosLetrasDiv.textContent = ""; // não mostra nada no início
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  desenharBase();
  atualizarPalavra();
  criarTeclado();
}

function atualizarPalavra() {
  palavraDiv.textContent = palavraAtual.join(" ");
}

function criarTeclado() {
  letrasDiv.innerHTML = "";
  for (let i = 65; i <= 90; i++) {
    const letra = String.fromCharCode(i);
    const btn = document.createElement("button");
    btn.textContent = letra;
    btn.onclick = () => verificarLetra(letra, btn);
    letrasDiv.appendChild(btn);
  }
}

function verificarLetra(letra, btn) {
  btn.disabled = true;
  if (palavraSecreta.includes(letra)) {
    for (let i = 0; i < palavraSecreta.length; i++) {
      if (palavraSecreta[i] === letra) {
        palavraAtual[i] = letra;
      }
    }
    atualizarPalavra();
    if (!palavraAtual.includes("_")) {
      mensagem.textContent = "🎉 Você venceu!";
      desativarTeclado();
    }
  } else {
    erros++;
    letrasErradas.push(letra);
    errosLetrasDiv.textContent = "Letras erradas: " + letrasErradas.join(" - ");
    desenharBoneco();
    if (erros === maxErros) {
      mensagem.textContent = `💀 Você perdeu! A palavra era: ${palavraSecreta}`;
      desativarTeclado();
    }
  }
}

function desativarTeclado() {
  const botoes = letrasDiv.querySelectorAll("button");
  botoes.forEach(b => b.disabled = true);
}

restartBtn.addEventListener("click", iniciarJogo);
temaSelect.addEventListener("change", iniciarJogo);

iniciarJogo();
