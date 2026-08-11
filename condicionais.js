// Operador condicional ternária 

let age = 18
console.log(
    age >= 18 // condição
    ? "Você pode dirigir."  // se verdadeiro
    :"Você não pode dirigir!"// se falso
)
age = 15
console.log(
    age <18 
    ? "você não pode dirigir!" 
    : "você pode dirigir."
)

/*
FALSY Qquando um valor é considerado falso em uma expressão booleana, ele é chamado de "falsy". Os valores falsy em JavaScript incluem:
false
0 (zero)
"" (string vazia)
null
undefined
NaN (Not a Number)

Truthy: Quando um valor é considerado verdadeiro em uma expressão booleana, ele é chamado de "truthy". Quase todos os valores em JavaScript são truthy, exceto os valores falsy mencionados acima. Alguns exemplos de valores truthy incluem:

true
Qualquer número diferente de zero (positivo ou negativo)
Qualquer string não vazia
Objetos e arrays (mesmo que estejam vazios)
Funções
*/

console.log(Boolean(0)) // false
console.log(Boolean("")) // false
console.log(Boolean(null)) // false
console.log(Boolean(undefined)) // false
console.log(Boolean(NaN)) // false

console.log(Boolean(1)) // true
console.log(Boolean("Hello")) // true
console.log(Boolean([])) // true
console.log(Boolean({})) // true
console.log(Boolean(function() {})) // true]
console.log(Boolean(true)) // true
