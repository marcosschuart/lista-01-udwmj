let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativas = 0;

const inputChute = document.getElementById('chute');
const btnChutar = document.getElementById('btnChutar');
const btnReiniciar = document.getElementById('btnReiniciar');
const elementoMensagem = document.getElementById('mensagem');
const elementoTentativas = document.getElementById('tentativas');

function verificarChute() {
    const palpite = Number(inputChute.value);

    if (!palpite || palpite < 1 || palpite > 100) {
        elementoMensagem.textContent = 'Por favor, insira um número válido entre 1 e 100.';
        elementoMensagem.style.color = '#d93025';
        return;
    }

    tentativas++;
    elementoTentativas.textContent = `Tentativas: ${tentativas}`;

    if (palpite === numeroSecreto) {
        elementoMensagem.textContent = `Parabéns! Você acertou o número ${numeroSecreto} em ${tentativas} tentativas!`;
        elementoMensagem.style.color = '#188038';
        finalizarJogo();
    } else if (palpite < numeroSecreto) {
        elementoMensagem.textContent = 'O número secreto é MAIOR!';
        elementoMensagem.style.color = '#e37400';
    } else {
        elementoMensagem.textContent = 'O número secreto é MENOR!';
        elementoMensagem.style.color = '#e37400';
    }

    inputChute.value = '';
    inputChute.focus();
}

function finalizarJogo() {
    inputChute.disabled = true;
    btnChutar.disabled = true;
    btnReiniciar.classList.remove('oculto');
}

function reiniciarJogo() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativas = 0;
    elementoTentativas.textContent = 'Tentativas: 0';
    elementoMensagem.textContent = '';
    inputChute.disabled = false;
    btnChutar.disabled = false;
    inputChute.value = '';
    btnReiniciar.classList.add('oculto');
    inputChute.focus();
}

btnChutar.addEventListener('click', verificarChute);
btnReiniciar.addEventListener('click', reiniciarJogo);
inputChute.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        verificarChute();
    }
});
