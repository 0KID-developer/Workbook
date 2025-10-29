/**
 * EXERCÍCIO 5 - Otimizador de Rotas de Entrega
 * 
 * Dado um array de entregas com:
 * - id: string
 * - endereco: string
 * - tempoPreparo: number (minutos)
 * - distanciaRestaurante: number (km)
 * 
 * E um motorista com:
 * - velocidadeMedia: number (km/h)
 * - capacidadeMaxima: number (entregas simultâneas)
 * 
 * Calcule a melhor rota que minimize o tempo total
 * considerando:
 * - Ordem de preparo dos pedidos
 * - Distância entre entregas
 * - Capacidade do motorista
 */

function calcularMelhorRota(entregas, motorista) {
  if (entregas.length === 0) {
    return { rota: [], tempoTotal: 0, distanciaTotal: 0 };
  }

  // Ordenar entregas por tempo de preparo + distância
  const entregasOrdenadas = [...entregas].sort((a, b) => {
    // Prioriza pedidos que ficam prontos primeiro
    if (a.tempoPreparo !== b.tempoPreparo) {
      return a.tempoPreparo - b.tempoPreparo;
    }
    // Se tempo igual, prioriza os mais próximos
    return a.distanciaRestaurante - b.distanciaRestaurante;
  });

  // Algoritmo simples: pegar pedidos na ordem até capacidade
  const rota = [];
  let tempoTotal = 0;
  let distanciaTotal = 0;
  let tempoAtual = 0;

  for (let i = 0; i < entregasOrdenadas.length; i += motorista.capacidadeMaxima) {
    const lote = entregasOrdenadas.slice(i, i + motorista.capacidadeMaxima);
    
    // Tempo do lote = maior tempo de preparo + tempo de entrega
    const maiorTempoPreparo = Math.max(...lote.map(e => e.tempoPreparo));
    const maiorDistancia = Math.max(...lote.map(e => e.distanciaRestaurante));
    
    // Tempo de entrega = distância / velocidade (convertido para minutos)
    const tempoEntrega = (maiorDistancia / motorista.velocidadeMedia) * 60;
    
    tempoTotal += maiorTempoPreparo + tempoEntrega;
    distanciaTotal += maiorDistancia;
    
    // Adicionar IDs à rota
    rota.push(...lote.map(e => e.id));
  }

  return {
    rota: rota,
    tempoTotal: Math.round(tempoTotal),
    distanciaTotal: Math.round(distanciaTotal * 100) / 100
  };
}

// Dados de exemplo
const entregas = [
  { id: "A", endereco: "Rua A, 123", tempoPreparo: 10, distanciaRestaurante: 2 },
  { id: "B", endereco: "Rua B, 456", tempoPreparo: 5, distanciaRestaurante: 5 },
  { id: "C", endereco: "Rua C, 789", tempoPreparo: 15, distanciaRestaurante: 3 },
  { id: "D", endereco: "Rua D, 101", tempoPreparo: 8, distanciaRestaurante: 4 }
];

const motorista = {
  velocidadeMedia: 30, // km/h
  capacidadeMaxima: 2
};

console.log(calcularMelhorRota(entregas, motorista));
// Exemplo de resultado:
// {
//   rota: ['B', 'D', 'A', 'C'],
//   tempoTotal: 45,
//   distanciaTotal: 9
// }