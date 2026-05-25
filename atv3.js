let nome1 = prompt("Nome da primeira pessoa:");
let idade1 = parseInt(prompt("Idade da primeira pessoa:"));

let nome2 = prompt("Nome da segunda pessoa:");
let idade2 = parseInt(prompt("Idade da segunda pessoa:"));

let media = (idade1 + idade2) / 2;

console.log("A idade média de " + nome1 + " e " + nome2 + " é de " + media.toFixed(1) + " anos");