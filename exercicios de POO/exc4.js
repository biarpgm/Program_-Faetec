class Funcionario {
  static quantidadeFuncionarios = 0;

  #nome;
  #salario;
  #cargo;

  constructor(nome, salario, cargo) {
    this.nome = nome;
    this.salario = salario;
    this.cargo = cargo;

    Funcionario.quantidadeFuncionarios++;
  }

  get nome() {
    return this.#nome;
  }

  set nome(valor) {
    if (typeof valor !== "string" || valor.trim() === "") {
      throw new Error("O nome do funcionário é obrigatório.");
    }
    this.#nome = valor.trim();
  }

  get salario() {
    return this.#salario;
  }

  set salario(valor) {
    if (typeof valor !== "number" || Number.isNaN(valor) || valor <= 0) {
      throw new Error("O salário deve ser um número maior que zero.");
    }
    this.#salario = valor;
  }

  get cargo() {
    return this.#cargo;
  }

  set cargo(valor) {
    if (typeof valor !== "string" || valor.trim() === "") {
      throw new Error("O cargo do funcionário é obrigatório.");
    }
    this.#cargo = valor.trim();
  }

  static mostrarQuantidade() {
    return Funcionario.quantidadeFuncionarios;
  }

  aumentarSalario(percentual) {
    if (
      typeof percentual !== "number" ||
      Number.isNaN(percentual) ||
      percentual <= 0
    ) {
      throw new Error("O percentual de aumento deve ser maior que zero.");
    }

    this.#salario += (this.#salario * percentual) / 100;
  }
}

try {
  const funcionario1 = new Funcionario("Ana Souza", 3000, "Desenvolvedora");
  const funcionario2 = new Funcionario("Bruno Lima", 2500, "Suporte Técnico");
  const funcionario3 = new Funcionario("Carla Dias", 4500, "Analista de Sistemas");

  funcionario2.aumentarSalario(15);

  const funcionarios = [funcionario1, funcionario2, funcionario3];
  for (const f of funcionarios) {
    console.log(
      `Nome: ${f.nome} | Cargo: ${f.cargo} | Salário: R$ ${f.salario.toFixed(2)}`
    );
  }

  console.log(
    `Quantidade de funcionários cadastrados: ${Funcionario.mostrarQuantidade()}`
  );
} catch (erro) {
  console.log(`Erro: ${erro.message}`);
}