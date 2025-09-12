// Array 
/*

let lista = ["Banana", 23, true, "Maçã"]; // Indice 0
lista = ["banana", "maçã", "pera"];

console.log(lista);

lista[0] = "laranja";
console.log(lista[0]);
console.log(lista);

let nome = "João";
nome[0] = "M";
console.log(nome);
*/

// Array
/*

let lista = ["Monitor", "Teclado", "Mouse"];

console.log(lista[0]);
console.log(lista[1]);
console.log(lista[2]);

lista[0] = "WebCam";
console.log(lista);

lista[4] = "Monitor";
console.log(lista);

lista[lista.length] = "lápis";
console.log(lista);

*/

let matrizVendas = [
    [100, 200, 300],
    [400, 500, 50],          // LOJA B
    [700, 400, 450],   
];

console.log(matrizVendas);
console.log(matrizVendas[1]);
matrizVendas[1][2] = 500; //trocar a venda de 50 para 500 na loja B
console.log(matrizVendas[1]);

let resultadoLojaB = 
matrizVendas[1][0] + matrizVendas[1][1] + matrizVendas[1][2];
console.log(resultadoLojaB);

// objetos

let carro = {
    marca: "Toyota",
    modelo: "Corolla",
    ano: 2024,
    airbag: true,
    itens: ["abs", "4 portas", "step"], 
};

//Acessar os valores das propriedades (chaves)

console.log(carro.marca);
console.log(carro.modelo);
console.log(carro.ano);
console.log(carro.airbag);
console.log(carro.itens);

console.log(carro["modelo"]);

carro.KmRodados = 15000;
console.log(carro);

let livro = {
    titulo: "Javascript para iniciantes",
    autor: "João Silva",
    ano: 2023,
    genero: "Programação",
};


console.log(livro.titulo);


livro.paginas = 300;
console.log(livro);

livro["idioma"] = "Português";
console.log(livro);

//delete livro.idioma;
//console.log(livro);

console.log("autor" in livro); //true
console.log("idioma" in livro);// false


let listaA = [1, 2, 3];

let listaB = listaA; //lista recebe o local de memoria
listaB[0] = 99;

console.log(listaA);
console.log(listaB);

/*

let string = "Olá";
let mensagem = string;
mensagem = "Olá Bem vindo";

console.log(mensagem);
*/
