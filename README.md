# 🔐 Cofre Secreto

## 📌 Sobre o Projeto

O **Cofre Secreto** é um pequeno jogo desenvolvido utilizando três tecnologias principais: HTML, CSS e JavaScript.

O objetivo é fazer com que o usuário descubra uma senha numérica de três dígitos para abrir um cofre.

A senha correta está configurada no JavaScript 
---

## 1. HTML – Estrutura do Projeto

O HTML é responsável por criar a estrutura da página, ou seja, os elementos que aparecem na tela.

### O que foi criado:
- Um título chamado Cofre Secreto.
- Uma descrição explicando o objetivo do jogo.
- Três campos numéricos para digitar a senha.
- Um botão para tentar abrir o cofre.
- Um botão para visualizar uma dica.
- Um botão para limpar os campos.
- Uma área para exibir as mensagens do jogo.

### Como foi feito:
- `<h1>`: utilizado para criar o título.
- `<p>`: utilizado para escrever a descrição.
- `<input>`: utilizado para criar os campos numéricos.
- `<button>`: utilizado para criar os botões.
- `<div>`: utilizado para organizar os elementos.
- `id`: utilizado para identificar os elementos e permitir que o JavaScript os encontre.

**Exemplo:**

```html
<input type="number" id="num0" min="0" max="9">
```

Esse código cria um campo onde o usuário pode digitar um número.

---

## 2. CSS – Estilização do Projeto

O CSS é responsável pela aparência visual da página. Ele define as cores, tamanhos, espaços, posicionamento e formatos dos elementos.

### O que foi feito:
- Fundo azul-escuro na página.
- Conteúdo centralizado na tela.
- Cartão principal representando o cofre.
- Campos numéricos com bordas arredondadas.
- Botões com cores diferentes.
- Visor escuro para mostrar as mensagens.
- Sombras para melhorar a aparência.

### Como foi feito:

Foi utilizado o `body` para configurar o fundo e centralizar os elementos.

```css
body {
    background-color: #1e1e2f;
    color: white;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
}
```

**Nesse trecho:**
- `background-color`: define a cor de fundo.
- `color`: define a cor dos textos.
- `display: flex`: permite organizar os elementos com Flexbox.
- `justify-content: center`: centraliza horizontalmente.
- `align-items: center`: centraliza verticalmente.
- `height: 100vh`: faz o corpo ocupar toda a altura da tela.

Também foi criado o estilo da caixa do cofre:

```css
.caixa-cofre {
    background-color: #2c2c3e;
    padding: 30px;
    border-radius: 12px;
    text-align: center;
    width: 320px;
}
```

Esse código cria um cartão com fundo escuro, espaçamento interno, bordas arredondadas e textos centralizados.

---

## 3. JavaScript – Funcionamento do Jogo

O JavaScript é responsável pela lógica e pelo funcionamento do jogo. Ele verifica a senha, mostra as dicas, identifica os erros e controla a abertura do cofre.

### O que foi feito:
- Criação de uma senha secreta de três números.
- Criação de uma variável para verificar se o cofre está aberto.
- Criação da função principal `executarAcao()`.
- Utilização da estrutura `switch/case` para identificar qual botão foi clicado.
- Verificação para saber se os três campos foram preenchidos.
- Comparação entre a senha digitada e a senha correta.
- Sistema de dicas que informa se o primeiro número é par ou ímpar.
- Comando para limpar os campos.

 Definição da senha

```javascript

let cofreAberto = false;
```

Foi criado um vetor chamado `senhaCofre`, que guarda os três números da senha.

A variável `cofreAberto` começa como `false`, indicando que o cofre está fechado.

 Função principal

```javascript
function executarAcao(acao) {
```

Foi criada uma função chamada `executarAcao`, que recebe uma informação chamada `acao`.

Essa informação indica qual botão foi clicado e qual ação deverá ser executada.

 Estrutura switch/case

```javascript
switch (acao) {
    case "jogar":
        // Tentar abrir o cofre
        break;

    case "dica":
        // Mostrar uma dica
        break;

    case "limpar":
        // Limpar os campos
        break;
}
```

O `switch/case` serve para escolher qual ação será executada.

- `case "jogar"`: verifica a senha digitada.
- `case "dica"`: apresenta uma dica.
- `case "limpar"`: apaga os números digitados.
- `break`: encerra a execução daquele caso.

 Captura dos números digitados

```javascript
let num0 = document.getElementById("num0").value;
let num1 = document.getElementById("num1").value;
let num2 = document.getElementById("num2").value;
```

O JavaScript busca os três campos do HTML e pega os valores que o usuário digitou.

- `document.getElementById()`: procura um elemento pelo seu ID.
- `.value`: pega o valor que está dentro do campo.

 Verificação da senha

```javascript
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
```

O programa compara os três números digitados com os três números da senha correta.

- Se todos estiverem corretos, o cofre será aberto.
- Se algum número estiver errado, aparecerá uma mensagem de senha incorreta.

O operador `&&` significa **E**, ou seja, todas as condições precisam ser verdadeiras.

 Sistema de dicas

```javascript
if (senhaCofre[0] % 2 === 0) {
    tela.innerHTML = "💡 Dica: O primeiro número é PAR!";
} else {
    tela.innerHTML = "💡 Dica: O primeiro número é ÍMPAR!";
}
```

Foi utilizado o operador `%`, chamado de módulo, que verifica o resto de uma divisão.

- Se o resto da divisão por 2 for zero, o número é par.
- Caso contrário, o número é ímpar.

Como o primeiro número da senha é 4, o jogo apresenta a dica de que ele é par.

 Botão limpar

```javascript
for (let i = 0; i < 3; i++) {
    document.getElementById("num" + i).value = "";
}

cofreAberto = false;
```

Foi utilizado um laço de repetição `for`, que percorre os três campos, apagando os números digitados.

Depois, a variável `cofreAberto` volta para `false`, deixando o cofre fechado novamente.

---

## 4. Como HTML, CSS e JavaScript trabalham juntos?

As três tecnologias possuem funções diferentes, mas trabalham em conjunto.

| Tecnologia | Função |
|---|---|
| **HTML** | Cria a estrutura da página, com campos, textos e botões. |
| **CSS** | Define cores, tamanhos e posicionamento dos elementos. |
| **JavaScript** | Executa as ações e verifica a senha. |

### Exemplo de funcionamento:

Quando o usuário clica no botão **Tentar Abrir**:

1. O botão chama a função `executarAcao('jogar')`.
2. O JavaScript pega os números digitados.
3. Se a senha estiver correta, o cofre será aberto.
4. O resultado aparece na tela por meio do `innerHTML`.

---

## 5. Conclusão  
integrantes: Mateus e Ana Clara

Foi desenvolvido um jogo interativo de adivinhação de senha, utilizando conceitos básicos de programação.

### Principais conteúdos utilizados:

| Tecnologia | Conteúdos aprendidos |
|---|---|
| HTML | Tags, div, input, button e id. |
| CSS | Cores, margens, padding, bordas e Flexbox. |
| JavaScript | Variáveis, vetores, funções, switch/case, if/else e for. |
| JavaScript | DOM, operadores lógicos e módulo. |

**Em resumo:** o HTML construiu o cofre, o CSS deixou o cofre bonito e o JavaScript fez o cofre funcionar, tornando o projeto interativo e divertido! 🔐






