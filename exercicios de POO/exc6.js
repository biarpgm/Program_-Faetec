class Proprietario {
    nome;
    cpf;
    telefone;

    constructor(nome, cpf, telefone ) {
        this.nome = nome;
        this.cpf = cpf;
        this.telefone = telefone;
    }

    getNome() {
        return this.nome;
    }
    getCpf() {
        return this.cpf;
    }
    getTelefone() {
        return this.telefone;
    }

    setNome(nome) {
        this.nome = nome;
    }
    setCpf(cpf) {
        this.cpf = cpf;
    }
    setTelefone(telefone) {
        this.telefone = telefone;
    }

}

class Veiculo {
        modelo;
        marca;
        ano;
        proprietario;

        constructor(modelo, marca, ano, proprietario) {
            this.modelo = modelo;
            this.marca = marca;
            this.ano = ano;
            this.proprietario = proprietario;
        }

        getModelo() {
            return this.modelo;
        }
        getMarca() {
            return this.marca;
        }
        getAno() {
            return this.ano;
        }
        getProprietario() {
            return this.proprietario;
        }

        setModelo(modelo) {
            this.modelo = modelo;
        }
        setMarca(marca) {
            this.marca = marca;
        }
        setAno(ano) {
            this.ano = ano;
        }
        setProprietario(proprietario) {
            this.proprietario = proprietario;
        }

        exibirInformacoes() {
            console.log("======== Informações do veículo =========");
            console.log(`Modelo: ${this.modelo}`);
            console.log(`Marca: ${this.marca}`);
            console.log(`Ano: ${this.ano}`);
            console.log("======== Informações do proprietário =========");
            console.log(`Proprietário: ${this.proprietario.getNome()}`);
            console.log(`CPF: ${this.proprietario.getCpf()}`);
            console.log(`Telefone: ${this.proprietario.getTelefone()}`);
        }
}

    const proprietario1 = new Proprietario("João Silva", "123.456.789-00", "(11) 98765-4321");
    const veiculo1 = new Veiculo("Civic", "Honda", 2020, proprietario1);

    veiculo1.exibirInformacoes();
