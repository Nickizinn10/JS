// 1. Problema "terreno"

let largura = parseFloat(prompt("Digite a largura do terreno:"));
let comprimento = parseFloat(prompt("Digite o comprimento do terreno:"));
let valorMetro = parseFloat(prompt("Digite o valor do metro quadrado:"));

let area = largura * comprimento;
let preco = area * valorMetro;

console.log("AREA = " + area.toFixed(2));
console.log("PRECO = " + preco.toFixed(2));