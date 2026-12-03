export default class Veiculo {
    marca;
    modelo;
    #placa;
    #valorDiaria;

    static totalVeiculos = 0;

    constructor(marca, modelo, placa, valorDiaria) {
        this.setMarca(marca);
        this.setModelo(modelo);
        this.setPlaca(placa);
        this.setValorDiaria(valorDiaria);

        Veiculo.totalVeiculos++;
    
    }
    getMarca() {
        return this.marca;
    }
    setMarca(novaMarca) {
        if (typeof novaMarca !== "string" || novaMarca.trim() === "") {
            throw new Error("A marca do veículo é obrigatória.");
        }
        this.marca = novaMarca.trim();

    }
    getModelo() {
        return this.modelo;
    }

    setModelo(novoModelo) {
        if (typeof novoModelo !== "string" || novoModelo.trim() === "") {
            throw new Error("O modelo do veículo é obrigatório.");
        }
        this.modelo = novoModelo.trim();
    }

    getPlaca() {
        return this.#placa;
    }

    setPlaca(novaPlaca) {
        if (typeof novaPlaca !== "string" || novaPlaca.trim() === "") {
            throw new Error("A placa do veículo é obrigatória.");
        }
        this.#placa = novaPlaca.trim().toUpperCase();
    }

    getValorDiaria() {
        return this.#valorDiaria;
    }

    setValorDiaria(novoValor) {
        if (typeof novoValor !== "number" || Number.isNaN(novoValor) || novoValor <= 0) {
            throw new Error("O valor da diária deve ser maior que zero.");
        }
        this.#valorDiaria = novoValor;
    }

    calcularAluguel(dias) {
        return this.#valorDiaria * dias;
    }

    exibirInformacoes() {
        console.log(`Marca: ${this.marca}`);
        console.log(`Modelo: ${this.modelo}`);
        console.log(`Placa: ${this.#placa}`);
        console.log(`Valor da Diária: R$ ${this.#valorDiaria.toFixed(2)}`);
    }
}