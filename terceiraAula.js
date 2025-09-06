//Igualdade e Estrita igualdade
/*
console.log(5 == "5");
console.log(5 === "5"); //Boa prática

console.log(5 != "5");
console.log(5 !== "5"); //Boa prática
*/

//Maior e Menor

/*
console.log(10 > 20); // false
console.log(10 > 10); // false
console.log(10 >= 10); // true
console.log(10 < 20); // true
console.log(10 < 10); //false
console.log(10 <= 10); // true
*/

/*
let senha = 1234;
let senhaDigitada = 1234;
let comparacao = senha === senhaDigitada;
console.log("Aqui é a minha senha: " + comparacao);
*/
/*

console.log(5 == "5"); // igualdade - coerção implícita
console.log("5" == 5 );
console.log("5" + 5); //número é convertido para string
console.log("15" - 5); // string é convertida para number
console.log("3" * "2");// strings são convertidas para number

console.log(null === undefined);

*/

/*
let numero = 123;
console.log(typeof numero); //tipo de dado (typeof)
numero = String(numero); // numero recebe string
console.log(typeof numero);


let numero2 = 45;
console.log(numero2); // tipo de dado number
console.log(numero2.toString()); // tipo de dado string

let string = "Meu texto";
let num = 0;
console.log(Boolean(string));// tipo de dado booleano true
console.log(Boolean(num));// tipo de dado booleano false

let stringNumber = "12345";
console.log(Number(stringNumber));
console.log(Number(string)); // tipo de dado number

let booleano = true;
console.log(String(booleano));
*/

// exercicios
/*
let produto = 200;
let desconto = 40;
let imposto = 12;
const resultado = (200 - 40) + 12;
console.log(`O preço do produto foi de: ${resultado}`);

const precoDesconto = produto - desconto;
const precoFinal = precoDesconto + imposto;

console.log('Preço fnal do produto foi de R$: ', precoFinal);
*/

//EXERCICIO 2
let custoProduto = 100;
let lucroAdicional = 30;
let venda = custoProduto + lucroAdicional;
console.log('lucro total foi de R$: ', venda );

const produtoPreco = 300;
const desconto_produto = 50;
const orcamento = 250;

// EXERCICIO 3
const precoComDesconto = produtoPreco - desconto_produto;
const precoDoOrcamento = precoComDesconto <= orcamento;
console.log('O produto está dentro do oraçamento?: ', precoDoOrcamento);












