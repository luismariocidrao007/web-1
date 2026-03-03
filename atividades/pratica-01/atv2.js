//2
// Entrada de Dados
 let tamanho = Number(prompt("Informe quantas polegadas tem a tv: "));
 let qualidade = Number(prompt("Informe a qualidade da tv \n 1. 4k/UHD \n 2. HD/FHD"));

 //processamento
 let comprimento = tamanho * 2.54;
 console.log("O tamanho da tv em cm é: " + comprimento);

 //Saída de dados
 if (qualidade == 1) {
    let distancia = (comprimento * 3.5) / 100;
    console.log("A distância ideal é: " + distancia);
 }
 else if (qualidade == 2) {
    let distancia = (comprimento * 2.5) / 100;
    console.log("A distância ideal é: " + distancia);
 } else {
    console.log("Opção invalida.")
 }

