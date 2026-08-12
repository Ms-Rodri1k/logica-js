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

function sum (a, b) {
    let result = a + b // variável local que armazena o resultado da soma de a e b

  //  return result //  // a palavra-chave return é utilizada para retornar um valor de uma função. Quando a função é chamada, o valor retornado será armazenado na variável que chamou a função.
  //  // retorna o valor da variável result para a função que chamou a função sum
}

let response = sum(7, 7) // chamada da função sum com argumentos 7 e 7 que serão recebidos pelos parâmetros a e b. O valor retornado pela função sum será armazenado na variável response.
console.log(response) // undefined, pois a função sum não retorna nenhum valor. Se a função sum tivesse um return, o valor retornado seria armazenado na variável response.
console.log(sum(5, 6)) // chamada da função sum com argumentos 5 e 6 que serão recebidos pelos parâmetros a e b. O valor retornado pela função sum será exibido no console. Se a função sum tivesse um return, o valor retornado seria exibido no console.





// ESCOPO da função: é o local onde a variável foi declarada. Variáveis declaradas dentro de uma função só podem ser acessadas dentro dessa função. Variáveis declaradas fora de uma função podem ser acessadas dentro da função, mas não podem ser modificadas.


showMessage("Olá, Murilo!") // chamada da função showMessage com argumento "Olá, Murilo!" que será recebido pelo parâmetro message.
function showMessage(message){ 
    console.log(message) // a variável message é um parâmetro da função showMessage, que recebe o valor passado como argumento quando a função é chamada.
    function endLine(){
        console.log("----------") // a função endLine é uma função aninhada dentro da função showMessage, que só pode ser chamada dentro da função showMessage.
    }
}

showMessage("seja bem-vindo!") // chamada da função showMessage com argumento "seja bem-vindo!" que será recebido pelo parâmetro message.

// endLine() // Erro: endLine não está definida no escopo global, apenas dentro da função showMessage. A função endLine só pode ser chamada dentro da função showMessage.