const readlineSync = require("readline-sync");

class Biblioteca {
  #nomeBiblioteca;
  #livrosDisponiveis;

  constructor(nomeBiblioteca, livrosDisponiveis = 0) {
    if (typeof nomeBiblioteca !== "string" || nomeBiblioteca.trim() === "") {
      throw new Error("O nome da biblioteca é obrigatório.");
    }

    if (
      typeof livrosDisponiveis !== "number" ||
      Number.isNaN(livrosDisponiveis) ||
      !Number.isInteger(livrosDisponiveis) ||
      livrosDisponiveis < 0
    ) {
      throw new Error(
        "A quantidade inicial de livros deve ser um número inteiro maior ou igual a zero."
      );
    }

    this.#nomeBiblioteca = nomeBiblioteca.trim();
    this.#livrosDisponiveis = livrosDisponiveis;
  }

  emprestarLivro() {
    if (this.#livrosDisponiveis <= 0) {
      throw new Error("Não há livros disponíveis para empréstimo.");
    }

    this.#livrosDisponiveis--;
  }

  devolverLivro() {
    this.#livrosDisponiveis++;
  }

  getLivrosDisponiveis() {
    return this.#livrosDisponiveis;
  }

  get nomeBiblioteca() {
    return this.#nomeBiblioteca;
  }
}

function lerInteiro(mensagem) {
  const entrada = readlineSync.question(mensagem);
  return Number(entrada);
}

try {
  const nome = readlineSync.question("Digite o nome da biblioteca: ");
  const quantidadeInicial = lerInteiro(
    "Digite a quantidade inicial de livros disponíveis: "
  );

  const biblioteca = new Biblioteca(nome, quantidadeInicial);

  const operacao = readlineSync
    .question("Escolha a operação (emprestar ou devolver): ")
    .trim()
    .toLowerCase();

  if (operacao === "emprestar") {
    biblioteca.emprestarLivro();
  } else if (operacao === "devolver") {
    biblioteca.devolverLivro();
  } else {
    throw new Error("Operação inválida. Escolha 'emprestar' ou 'devolver'.");
  }

  console.log("");
  console.log(`Biblioteca: ${biblioteca.nomeBiblioteca}`);
  console.log(
    `Quantidade de livros disponíveis após a operação: ${biblioteca.getLivrosDisponiveis()}`
  );
} catch (erro) {
  console.log(`Erro: ${erro.message}`);
}