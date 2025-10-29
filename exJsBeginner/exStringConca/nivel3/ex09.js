function formatarTelefone(telefone) {
    return telefone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
}

const numero = "11987654321";
const formatado = formatarTelefone(numero);

console.log(`Número original: ${numero}`);
console.log(`Número formatado: ${formatado}`);