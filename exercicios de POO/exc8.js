class Funcionario {
    #nome;
    #salario;

    constructor (nome, salario) {
        this.#nome = nome;
        this.#salario = salario;
    }
    get nome() {
        return this.#nome;
    }

    get salario() {
        return this.#salario;
    }   
    apresentar(){
        console.log(`Funcionário: ${this.#nome}, Salário: R$${this.#salario.toFixed(2)}`);
    }
    trabalhar() {
        console.log(`${this.#nome} está trabalhando.`);
    } 
}

class Vendedor extends Funcionario {
    #comissao;

    constructor(nome, salario, comissao) {
        super(nome, salario);
        this.#comissao = comissao;
    }
        get comissao() {
            return this.#comissao;
        }
    
    vender() {
        console.log(`${this.nome} está realizando uma venda.`);
    }
    trabalhar() {
        console.log(`${this.nome} está atendendo um cliente.`);
    }
    comissao() {
        console.log(`O vendedor ${this.nome} recebe uma comissão de R$${this.#comissao.toFixed(2)} por venda.`);
    }
}

class gerente extends Funcionario {
    #departamento;
    
    constructor(nome, salario, departamento) {
        super(nome, salario);
        this.#departamento = departamento;
    }
    get departamento() {
        return this.#departamento;
    }
    realizarReuniao() {
        console.log(`${this.nome} está realizando uma reunião no departamento de ${this.#departamento}.`);
    }
    
}

const vendedor1 = new Vendedor("Styvis", 7000, 500);
const gerente1 = new gerente("André", 8000, "Departamento: TI");  

vendedor1.apresentar();
vendedor1.trabalhar();
vendedor1.vender();
vendedor1.comissao();
console.log("-------------------------------");
gerente1.apresentar();
gerente1.trabalhar();
gerente1.realizarReuniao();
