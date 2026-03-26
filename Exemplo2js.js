// Tipos de operadores

//Operadores aritimedicos (+, -, *, /, %)
var a = 10;
var b = 3;
var c;
//soma
c = a+b;
console.log("Soma: " + c);

//subtração
c = a - b;
console.log("Subtração: " + c);

//multiplicação
c = a * b;

//divisao 
c = a / b;
console.log("Divisão: " + c);

//resto de divisão
c = a % b;
console.log("Resto da Divisão: " + c);

//operadores relacionais (>, <, >=, <=, ==, !=)
var a =10;
var b = 20;
var c = "20";

console.log("relacionais: "+ (a > b)); //false
// o que importa
console.log("Igualdade Simples: "+ (a == c)); //true
console.log("Igualdade Rigorosa: "+ (b === c)); //false

//oepradores LOgicos (&&, ||, !)
 var nota1 = 5;
 var nota2 = 8;

 console.log("Aprovação: "+(nota1>7 && nota2>7)); //false
 console.log("Aprovação: "+(nota1>7 || nota2>7)); //true
 console.log("Negação: "+ !(nota1>7)); //true