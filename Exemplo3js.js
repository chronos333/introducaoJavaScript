//Estrutura de Dados

//Condicionais (If Else // Switch Case)

//IF - ELSE

var precoProduto = 150;
// se preço do produto > 100 - desconto de 10%
if (precoProduto >=100){
    console.log("Valor a pagar: "+ (precoProduto *0.9));
}else {
    console.log("Valor a pagar: "+ precoProduto);
}

//condicional intermediario (else if)
 //if preco > 200 15%desc// preço >100 10% desc

 if (precoProduto >= 200){
    console.log("Valor do produto: "+ (precoProduto *0.85));
 }

 if (precoProduto >= 100){
    console.log("Valor do produto: "+ (precoProduto *0.9));
 }
  else{
    console.log("Valor do produto: "+ precoProduto);
 }

//Switch Case
var mes = 4;
switch(mes){
    case 1:
        console.log ("Janeiro");
        break;
    case 2:
        console.log("Fevereiro");
        break;
    case 3:
        console.log("Março");
        break;
    case 4:
        console.log("Abril");
        break;
    default:
        console.log("outro mes");
    break;

}

//estrutura de dados de repetiçao (for while)

//for (contaveis)
for (let i=0; i<=100000000; i++){
    console.log(i);
}

//while (incontavel)
var continuar = true;
var numEscolhido = 3;
var contador = 0;
while(continuar){ //eeuqnato continuar for verdadeiro continua o loop
    contador++; //incremento do contador
    let numeroSorteado = Math.round(Math.random()*10);
    if(numeroSorteado == numEscolhido){
        continuar = false;
        console.log("Acertou Miseravi");
        console.log("Tentativas = "+contador);
    }
}

//funçoes (function)
//açoes especificas - podem ser chamadas a qualquer momento dentro do codigo

function ola (nome){
    return "ola mundo "+ nome;
}

function hello (nome){
    console.log("hello, "+ nome);
}

//chamando as funçoes
console.log(ola("diogo"));

hello("diogo");

//explicandp o math
//random ( sortear um numero entre 0 e 1)
//exemplo: 0.954321 / 0.23456 / 0.65432