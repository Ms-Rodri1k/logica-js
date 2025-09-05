// declaração do tipo + nome da varável + informação
// TIPO LET
/*
let mensagem = 'Olá, Turma';
console.log (mensagem);

// Declaração do tipo let
let cor = 'vermnelho';
console.log(cor);
*/

//redeclaração não é permitida - let cor = "Azul";

/*
cor = 'azul'; // reatribuição correta
console.log(cor);

mensagem = 'Olá, Mundo!';
console.log (mensagem);

//declaração de variável do tipo const
const segundaMensagem = "Bem- vindo ao curso Front-end";
console.log(segundaMensagem);

*/

//tipo const não pode ser redeclarada
//não podemos reatribuir o valor

/*
segundaMensagem = "Quero trocar a mensagem da minha varável";
console.log(segundaMensagem); 
*/

// PI = 3.1415926...

// Declaração do tipo Var
/*

var nome = 'Murilo';
console.log (nome);

var nome = 'Santos';
console.log(nome);
*/

//Hoisting
/*console.log (frutas);
const frutas = "bananas";
console.log (frutas);
*/

//Visibilidade
// (instruções) // LET e CONST são variáveis dentro de um bloco de intruções
// function () {instruções - tarefas específicas}
/*

{
console.log("Isso é um bloco");
let idade = 60;
const real = 50;
console.log(idade);
console.log(real);
}

*/

// erro pq não há declarações dessas variáveis
/*
console.log("Isso é um bloco");
console.log(idade);
console.log(real);
*/

function executar() {
  console.log('dentro de uma função');
  var numero = 10;
  console.log(numero);
}
executar();

function executar() {
    let nome = "Murilo";
    console.log(`Eu me chamo: ${nome}`)
}
