/**
 * EXERCÍCIO 2 - Calculadora de Frete
 * 
 * Regras:
 * - Frete base: R$ 5.00
 * - + R$ 2.00 por kg acima de 1kg
 * - + R$ 10.00 para entregas urgentes
 * - Distância > 100km: + R$ 15.00 ok 
 * - Promoção: Frete grátis para compras acima de R$ 200.00
 * 
 * Crie a função calcularFrete(peso, distancia, ehUrgente, valorCompra)
 */

// Sua função aqui
function calcularFrete(peso, distancia, ehUrgente, valorCompra) {
    if (valorCompra > 200) {
        return 0;
    }

    let frete = 5
    
    if (peso > 1) {
        const kgExtra = Math.ceil(peso - 1)
        frete += kgExtra * 2.00;
    }

    if (distancia>100){
        frete += 15.00;
    }

    if (ehUrgente){
        frete += 10.00
    }
    
    return frete;

}

console.log(calcularFrete(2.5, 50, true, 150));
// Peso: 2.5kg, Distância: 50km, Urgente: true, Compra: R$ 150
// Resultado esperado: R$ 14.00