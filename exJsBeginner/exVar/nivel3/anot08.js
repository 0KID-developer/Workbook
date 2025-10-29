// O Math é um objeto embutido em JavaScript que fornece propriedades e métodos para constantes e funções matemáticas.


/*
 * 1. Math.random() - Número aleatório

// Gera número entre 0 (inclusive) e 1 (exclusive)
console.log(Math.random()); // Ex: 0.123456789

// Número entre 0 e 9
console.log(Math.floor(Math.random() * 10));

// Número entre 1 e 100 (como usamos no jogo)
console.log(Math.floor(Math.random() * 100) + 1);

// Número entre min e max (fórmula geral)
function randomRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(randomRange(5, 15)); // Número entre 5 e 15

 * 2. Math.floor() - Arredonda para baixo

console.log(Math.floor(4.7));  // 4
console.log(Math.floor(4.2));  // 4
console.log(Math.floor(-4.7)); // -5

 * 3. Math.ceil() - Arredonda para cima

console.log(Math.ceil(4.7));   // 5
console.log(Math.ceil(4.2));   // 5
console.log(Math.ceil(-4.7));  // -4

 * 4. Math.round() - Arredonda para o mais próximo

console.log(Math.round(4.7));  // 5
console.log(Math.round(4.2));  // 4
console.log(Math.round(4.5));  // 5

 * 5. Math.max() e Math.min() - Maior e menor valor

console.log(Math.max(10, 20, 5, 30)); // 30
console.log(Math.min(10, 20, 5, 30)); // 5

// Com array (usando spread operator)
const numeros = [10, 20, 5, 30];
console.log(Math.max(...numeros)); // 30

 * 6. Math.pow() e ** - Potência

console.log(Math.pow(2, 3));    // 8 (2³)
console.log(2 ** 3);           // 8 (sintaxe moderna)
console.log(Math.pow(5, 2));    // 25 (5²)

 * 7. Math.sqrt() - Raiz quadrada

console.log(Math.sqrt(25));     // 5
console.log(Math.sqrt(16));     // 4
console.log(Math.sqrt(2));      // 1.4142135623730951

 * 8. Math.abs() - Valor absoluto

console.log(Math.abs(-5));      // 5
console.log(Math.abs(5));       // 5
console.log(Math.abs(-3.14));   // 3.14


*/