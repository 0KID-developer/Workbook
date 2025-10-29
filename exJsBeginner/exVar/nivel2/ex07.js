

//recomendado 
let a = "vermelho";
let b = "azul";

console.log("Antes da troca:");
console.log(`a = ${a}, b = ${b}`);

// Troca usando destructuring
[a, b] = [b, a];

console.log("\nDepois da troca:");
console.log(`a = ${a}, b = ${b}`);