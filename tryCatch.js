/*

try {
  // O bloco try é usado para envolver o código que pode gerar um erro. Se ocorrer um erro dentro do bloco try, a execução será interrompida e o controle será passado para o bloco catch.
  console.log(result);
} catch (error) {
  console.log("ocorreu um erro: " + error.message); // catch é usado para capturar e tratar erros que possam ocorrer durante a execução do código dentro do bloco try. Se ocorrer um erro, o código dentro do bloco catch será executado, permitindo que você lide com o erro de forma apropriada.
} finally {
    console.log("Fim")
    // finally é um bloco opcional que será executado independentemente de ocorrer um erro ou não. Ele é útil para realizar ações de limpeza ou finalização, garantindo que certas operações sejam concluídas, mesmo que um erro tenha ocorrido.
}

*/

let result = 1

try {
    if(result === 0) { // Se o valor de result for igual a zero, será lançada uma exceção com a mensagem "O valor é igual a zero."
        throw new Error("O valor é igual a zero.") // throw é usado para lançar uma exceção, interrompendo a execução do código e passando o controle para o bloco catch. Ele permite que você crie erros personalizados e forneça mensagens de erro específicas.
    }
} catch (error){

} finally {
    console.log("Fim")
}

