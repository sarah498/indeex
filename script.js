// 1. Lista de frases e curiosidades sobre o Michael Jackson
const frasesMJ = [
    "\"I'm starting with the man in the mirror.\" - Man in the Mirror (1987)",
    "Fact: 'Thriller' is the best-selling album of all time.",
    "\"If you enter this world knowing you are loved and you leave this world knowing the same, then everything that happens in between can be dealt with.\"",
    "Fact: Michael Jackson debuted the Moonwalk on March 25, 1983, during Motown 25.",
    "\"The greatest education in the world is watching the masters at work.\""
];

// 2. Pegando os elementos do HTML pelos seus IDs
const btnFrase = document.getElementById('btn-frase');
const caixaFrase = document.getElementById('caixa-frase');

const btnTema = document.getElementById('btn-tema');
const btnNome = document.getElementById('btn-nome');
const msgBoasVindas = document.getElementById('mensagem-boas-vindas');
const fotoMJ = document.getElementById('foto-mj');

// 3. Evento de clique para mostrar uma frase aleatória
btnFrase.addEventListener('click', function() {
    // Sorteia um número baseado no tamanho da lista de frases
    const indiceAleatorio = Math.floor(Math.random() * frasesMJ.length);
    caixaFrase.textContent = frasesMJ[indiceAleatorio];
    caixaFrase.style.fontWeight = 'bold';
    caixaFrase.style.marginTop = '15px';
});

// 4. Evento para alternar entre fundo escuro e claro
let modoEscuro = false;
btnTema.addEventListener('click', function() {
    modoEscuro = !modoEscuro; // Inverte o valor (true/false)

    if (modoEscuro) {
        document.body.style.backgroundColor = '#121212';
        document.body.style.color = '#ffffff';
    } else {
        document.body.style.backgroundColor = '#ffffff';
        document.body.style.color = '#000000';
    }
});

// 5. Evento para perguntar o nome do usuário e mudar o texto na tela
btnNome.addEventListener('click', function() {
    const nomeVisitante = prompt("What is your name, MJ fan?");
    if (nomeVisitante && nomeVisitante.trim() !== "") {
        msgBoasVindas.textContent = "Welcome to the Moonwalk World, " + nomeVisitante + "!";
    }
});

// 6. Efeito extra ao clicar na imagem
fotoMJ.addEventListener('click', function() {
    alert("Hee-hee! You clicked on the King of Pop!");
});