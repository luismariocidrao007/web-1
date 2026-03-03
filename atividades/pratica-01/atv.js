//1
//Declaração de Variáveis
let valorReal;
let cotação;
let valorDolar;

//Entrada de Dados
valorReal = Number ( prompt("Informe o valor depositado em reais")); //a função prompt solicita uma entrada
cotação = Number (prompt("Informe a cotação atual do dolar:")); //prompt retorna uma string

//Processamento
valorDolar = valorReal / cotação;

//Saida de Dados
console.log("O valor convertido para Dolar é: ") + valorDolar; // console.log Imprime uma saída no console