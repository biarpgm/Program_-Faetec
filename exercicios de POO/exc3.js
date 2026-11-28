const readlineSync = require("readline-sync");

class ContaBancaria {
  #titular;
  #saldo = 0;

  constructor(titular, saldoInicial = 0) {
    if (typeof titular !== "string" || titular.trim() === "") {
      throw new Error("O titular é obrigatório.");
    }

    if (
      typeof saldoInicial !== "number" ||
      Number.isNaN(saldoInicial) ||
      saldoInicial < 0
    ) {
      throw new Error("O saldo inicial não pode ser negativo.");
    }

    this.#titular = titular.trim();
    this.#saldo = saldoInicial;
  }

  depositar(valor) {
    if (typeof valor !== "number" || Number.isNaN(valor) || valor <= 0) {
      throw new Error("O valor do depósito deve ser maior que zero.");
    }

    this.#saldo += valor;
  }

  getSaldo() {
    return this.#saldo;
  }

  get titular() {
    return this.#titular;
  }
}

function lerNumero(mensagem) {
  const entrada = readlineSync.question(mensagem);
  return Number(entrada.replace(",", "."));
}

try {
  const titular = readlineSync.question("Digite o nome do titular: ");
  const saldoInicial = lerNumero("Digite o saldo inicial: ");
  const conta = new ContaBancaria(titular, saldoInicial);

  const valorDeposito = lerNumero("Digite o valor do depósito: ");
  conta.depositar(valorDeposito);

  console.log("");
  console.log(`Titular: ${conta.titular}`);
  console.log(`Saldo atualizado: R$ ${conta.getSaldo().toFixed(2)}`);
} catch (erro) {
  console.log(`Erro: ${erro.message}`);
}



