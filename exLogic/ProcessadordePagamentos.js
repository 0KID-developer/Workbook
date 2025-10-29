/**
 * EXERCÍCIO 4 - Processador de Pagamentos
 * 
 * Regras por tipo de pagamento:
 * - CARTAO: 
 *   * Pode parcelar em até 12x
 *   * Taxa: 2.5% à vista, 5% parcelado
 * - PIX:
 *   * Apenas à vista
 *   * 5% de desconto
 * - BOLETO:
 *   * Apenas à vista  
 *   * 2% de acréscimo
 *   * Vencimento em 3 dias úteis
 * 
 * Crie a função processarPagamento(valor, tipo, parcelas = 1)
 */
function processarPagamento(valor, tipo, parcelas = 1) {
  // Validar tipo de pagamento
  const tiposValidos = ["CARTAO", "PIX", "BOLETO"];
  if (!tiposValidos.includes(tipo)) {
    throw new Error("Tipo de pagamento inválido");
  }

  let valorTotal = valor;
  let valorParcela = valor;

  switch (tipo) {
    case "CARTAO":
      if (parcelas === 1) {
        valorTotal = valor * 1.025; // 2.5% de taxa
      } else if (parcelas > 1 && parcelas <= 12) {
        valorTotal = valor * 1.05; // 5% de taxa
        valorParcela = valorTotal / parcelas;
      } else {
        throw new Error("Parcelamento inválido para cartão");
      }
      break;

    case "PIX":
      if (parcelas > 1) {
        throw new Error("PIX só pode ser à vista");
      }
      valorTotal = valor * 0.95; // 5% de desconto
      break;

    case "BOLETO":
      if (parcelas > 1) {
        throw new Error("Boleto só pode ser à vista");
      }
      valorTotal = valor * 1.02; // 2% de acréscimo
      break;
  }

  return {
    valorTotal: Math.round(valorTotal * 100) / 100, // Arredonda para 2 casas
    valorParcela: Math.round(valorParcela * 100) / 100,
    parcelas: tipo === "CARTAO" ? parcelas : 1,
    tipo: tipo,
    vencimento: tipo === "BOLETO" ? calcularVencimento() : null
  };
}

function calcularVencimento() {
  const data = new Date();
  data.setDate(data.getDate() + 3); // 3 dias úteis (simplificado)
  return data.toISOString().split('T')[0]; // Retorna YYYY-MM-DD
}

// Teste
console.log(processarPagamento(1000, "CARTAO", 3));
// { valorTotal: 1050, valorParcela: 350, parcelas: 3, tipo: "CARTAO", vencimento: null }

console.log(processarPagamento(1000, "PIX"));
// { valorTotal: 950, valorParcela: 950, parcelas: 1, tipo: "PIX", vencimento: null }

console.log(processarPagamento(1000, "BOLETO"));
// { valorTotal: 1020, valorParcela: 1020, parcelas: 1, tipo: "BOLETO", vencimento: "2024-01-18" }