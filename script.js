// 1. Configuração do cofre (vetor)
let senhaCofre = [4, 7, 2];

// Variável para verificar se o cofre está aberto
let cofreAberto = false;

// 2. Função principal do jogo
function executarAcao(acao) {

let tela = document.getElementById("mensagem");

// 3. Estrutura switch/case
switch (acao) {

// Tentar abrir o cofre
case "jogar":

if (cofreAberto === true) {
tela.innerHTML = "O cofre já está aberto!";
break;
}

let num0 = document.getElementById("num0").value;
let num1 = document.getElementById("num1").value;
let num2 = document.getElementById("num2").value;

// Verifica se todos os campos foram preenchidos
if (num0 === "" || num1 === "" || num2 === "") {
tela.innerHTML = "Digite os 3 números!";
break;
}

// Cria um vetor com os números digitados
let tentativa = [
Number(num0),
Number(num1),
Number(num2)
];

// Verifica se a senha está correta
if (
tentativa[0] === senhaCofre[0] &&
tentativa[1] === senhaCofre[1] &&
tentativa[2] === senhaCofre[2]
) {
cofreAberto = true;
tela.innerHTML = "🔓 Parabéns! Cofre aberto!";
} else {
tela.innerHTML = "❌ Senha incorreta! Tente novamente.";
}

break;

// Mostrar dica da senha
case "dica":

if (senhaCofre[0] % 2 === 0) {
tela.innerHTML = "💡 Dica: O primeiro número é PAR!";
} else {
tela.innerHTML = "💡 Dica: O primeiro número é ÍMPAR!";
}

break;

// Limpar os campos
case "limpar":

for (let i = 0; i < 3; i++) {
document.getElementById("num" + i).value = "";
}

cofreAberto = false;
tela.innerHTML = "Campos limpos! Tente novamente.";

break;

default:
tela.innerHTML = "Ação inválida!";
}
}