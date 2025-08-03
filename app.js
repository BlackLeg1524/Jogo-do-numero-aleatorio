let listaDeNumerosSorteados = [];
let limite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;
console.log(numeroSecreto);
console.log(listaDeNumerosSorteados);

function exibirTexto(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
     if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function exibirMensagemInicial() {
    exibirTexto('h1', 'Jogo do número secreto');
    exibirTexto('p', 'Escolha um número de 1 a 10');
}

exibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;
    if (chute == numeroSecreto) {
        let singplu = tentativas == 1? 'tentativa' : 'tentativas';
        let mensagem = (`Parabéns, você descobriu o número secreto com ${tentativas} ${singplu}! `);
        
        exibirTexto('h1', 'Acertou!');
        exibirTexto('p', mensagem);

        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto) {
            exibirTexto('p', 'O número secreto é menor');
        } else {
            exibirTexto('p', 'O número secreto é maior');
        }
        tentativas++;        
        limparCampo()

    }
}

function gerarNumeroAleatorio() {
   let numeroSorteado = parseInt(Math.random() * limite + 1);
    if (listaDeNumerosSorteados.length == limite) {
        listaDeNumerosSorteados = [];
    }
   
   if (listaDeNumerosSorteados.includes(numeroSorteado)) {
        return gerarNumeroAleatorio();
    } else {
        (listaDeNumerosSorteados.push(numeroSorteado));
        return numeroSorteado;
    } 
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    exibirMensagemInicial();
    limparCampo();
    tentativas = 1;
    document.getElementById('reiniciar').setAttribute('disabled', true);
    console.log(numeroSecreto);
    console.log(listaDeNumerosSorteados);
}