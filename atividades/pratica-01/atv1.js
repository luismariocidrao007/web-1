//1
//Entrada de dados
let distancia = Number (prompt ("Informe a Distancia percorrida(em km): "));
let consumoMedio = Number (prompt("Informe o consumo medio do veiculo(em km/l): "))
let valorCombustivel = Number (prompt ("Informe o valor atual do combustivel: "))

//processamento 
let valorGasto = distancia / consumoMedio * valorCombustivel;

//saida de dados
console.log("O Gasto estimado é: " + valorGasto);
alert("O Gasto estimado é: " + valorGasto);