/**
 * EXERCÍCIO 3 - Gerenciador de Estoque
 * 
 * Crie um sistema que:
 * 1. Adicione produtos (id, nome, quantidade, preço, estoqueMinimo)
 * 2. Remova produtos (venda)
 * 3. Verifique produtos que precisam de reposição (quantidade < estoqueMinimo)
 * 4. Calcule valor total do estoque
 * 5. Busque produtos por nome (case insensitive)
 */

class GerenciadorEstoque {
  constructor() {
    this.produtos = [];
  }

  adicionarProduto(id, nome, quantidade, preco, estoqueMinimo) {
    const produtoExistente = this.produtos.find(p => p.id === id);
    
    if (produtoExistente) {
      console.log(`Produto com ID ${id} já existe!`);
      return false;
    }

    this.produtos.push({
      id,
      nome,
      quantidade,
      preco,
      estoqueMinimo
    });

    console.log(`Produto ${nome} adicionado com sucesso!`);
    return true;
  }

  venderProduto(id, quantidadeVendida) {
    const produto = this.produtos.find(p => p.id === id);
    
    if (!produto) {
      console.log("Produto não encontrado!");
      return false;
    }

    if (produto.quantidade < quantidadeVendida) {
      console.log(`Estoque insuficiente! Disponível: ${produto.quantidade}`);
      return false;
    }

    produto.quantidade -= quantidadeVendida;
    console.log(`Venda realizada: ${quantidadeVendida} unidades de ${produto.nome}`);
    return true;
  }

  produtosParaRepor() {
    return this.produtos
      .filter(p => p.quantidade < p.estoqueMinimo)
      .map(p => p.nome);
  }

  valorTotalEstoque() {
    return this.produtos.reduce((total, produto) => {
      return total + (produto.quantidade * produto.preco);
    }, 0);
  }

  buscarProduto(termo) {
    const termoLower = termo.toLowerCase();
    return this.produtos.filter(p => 
      p.nome.toLowerCase().includes(termoLower)
    );
  }
}

// Teste
const estoque = new GerenciadorEstoque();
estoque.adicionarProduto(1, "Notebook", 5, 2500, 3);
estoque.adicionarProduto(2, "Mouse", 2, 50, 5);
estoque.adicionarProduto(3, "Teclado", 10, 120, 2);

estoque.venderProduto(1, 3); // Vende 3 notebooks
estoque.venderProduto(2, 1); // Vende 1 mouse

console.log("Produtos para repor:", estoque.produtosParaRepor()); // ["Mouse"]
console.log("Valor total estoque:", estoque.valorTotalEstoque());
console.log("Busca 'mouse':", estoque.buscarProduto("mouse"));