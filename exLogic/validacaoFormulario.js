/**
 * EXERCÍCIO 1 - Validador de Cadastro de Usuário
 * 
 * Crie uma função que valide um objeto usuário com:
 * - nome: string (mínimo 2 caracteres)
 * - email: string (deve conter @ e .)
 * - idade: number (entre 0 e 150)
 * - senha: string (mínimo 6 caracteres)
 * 
 * Retorne { valido: boolean, erros: string[] }
 */

const usuario1 = {
    nome: "J",
    email: "emailinvalido",
    idade: 200,
    senha: "123"
};


function validarUsuario(usuario) {
    // Sua lógica aqui
    const erros = []

    if (!usuario.nome || usuario.nome.length < 2) {
        erros.push("Nome deve ter pelo menos 2 caracteres")
    }

    if (!usuario.email || !usuario.email.includes('@') || !usuario.email.includes('.')) {
        erros.push("email deve conter '@' e '.' ")
    }

    if (typeof usuario.idade !== 'number' || usuario.idade < 0 || usuario.idade > 150) {
        erros.push("idade tem que ser entre 0 e 150")
    }

    if (!usuario.nome || usuario.nome.length < 6) {
        erros.push("Nome deve ter pelo menos 6 caracteres")
    }

    return {
        valido:erros.length === 0,
        erros: erros
    };

    }

console.log(validarUsuario(usuario1));
// Deve retornar: { valido: false, erros: ["Nome muito curto", "Email inválido", "Idade inválida", "Senha muito curta"] }