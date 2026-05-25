// 2. Problema "retângulo"

let base = parseFloat(prompt("Digite a base do retângulo:"));
let altura = parseFloat(prompt("Digite a altura do retângulo:"));

let area = base * altura;
let perimetro = 2 * (base + altura);
let diagonal = Math.sqrt((base ** 2) + (altura ** 2));

console.log("AREA = " + area.toFixed(4));
console.log("PERIMETRO = " + perimetro.toFixed(4));
console.log("DIAGONAL = " + diagonal.toFixed(4));