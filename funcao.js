// Função que exibe uma mensagem de boas-vindas no console

function message () { 
    console.log("Olá. É bom ter você aqui!")

}

message() // Chamada da função para exibir a mensagem

/*
 - Parâmetros: é a variável (escopo da função) que irá receber um valor em uma função.
 - Argumentos: é o valor que é passado para a função quando ela é chamada.
*/

let username = "João" // variável global que armazena o nome do usuário

function message (username) { // Se eu tirar o parâmetro "username" da função, a variável global "username" será utilizada dentro da função.
    console.log("Olá", username)
}

message("Murilo") // chamada da função com argumento "Murilo" que será recebido pelo parâmetro "username".
message("Maria") // chamada da função com argumento "Maria" que será recebido pelo parâmetro "username".

console.log(username) // Erro: username não está definido no escopo global, apenas dentro da função message.

function sum (a, b) {
    console.log(a + b)
}

sum (10, 20) // chamada da função com argumentos 10 e 20 que serão recebidos pelos parâmetros a e b. que dá o resultado de 30.
sum (7, 3) // chamada da função com argumentos 7 e 3 que serão recebidos pelos parâmetros a e b. que dá o resultado de 10.

function joinText (text1, text2, text3) {
    console.log(text1, text2, text3)
}

joinText("Murilo", "Santos", "Rodrigues") // chamada da função com argumentos "Murilo", "Santos" e "Rodrigues" que serão recebidos pelos parâmetros text1, text2 e text3.
joinText("Santos", "Murilo", "Rodrigues") // a ordem dos argumentos é importante, pois eles serão recebidos pelos parâmetros na mesma ordem em que foram passados.
joinText("Murilo") // chamada da função com apenas um argumento "Murilo", os outros parâmetros text2 e text3 serão undefined, pois não foram passados argumentos para eles.