// switch é uma estrutura de controle de fluxo que permite executar diferentes blocos de código com base no valor de uma expressão. É útil quando você tem várias condições possíveis e deseja executar diferentes ações dependendo do valor de uma variável.

let option = 1; 

switch (option) { // switch é usado para comparar o valor da variável option com os casos definidos dentro do bloco switch. Cada case representa uma opção possível, e o código dentro do case correspondente será executado se a opção selecionada corresponder ao valor da variável option.
  case 1:
    console.log("consultar pedido"); 
    console.log("Aguarde...")
    break; // break é usado para sair do switch após a execução do bloco de código correspondente à opção selecionada. Se não houver um break, o código continuará a ser executado nos próximos casos, mesmo que eles não correspondam à opção selecionada.
  case 2:
    console.log("falar com atendente"); 
    break;
  case 3:
    console.log("cancelar pedido");
    break;
  default: // default é usado para definir um bloco de código que será executado se nenhuma das opções correspondentes for encontrada. É uma forma de lidar com casos em que a opção selecionada não corresponde a nenhum dos casos definidos.
    console.log("Opção inválida!");
}
