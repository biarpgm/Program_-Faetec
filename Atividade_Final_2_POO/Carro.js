import Veiculo from "./Veiculo.js";

export default class Carro extends Veiculo {
    #quantidadePortas;
    #arCondicionado;

    constructor(marca, modelo, placa, valorDiaria, quantidadePortas, arCondicionado) {
        super(marca, modelo, placa, valorDiaria);
        this.setQuantidadePortas(quantidadePortas);
        this.setArCondicionado(arCondicionado);
    }

    getQuantidadePortas() {
        return this.#quantidadePortas;
    }

    setQuantidadePortas(portas) {
        if (typeof portas !== "number" || portas <= 0) {
            throw new Error("A quantidade de portas deve ser maior que zero.");
        }
        this.#quantidadePortas = portas;
    }

    getArCondicionado() {
        return this.#arCondicionado;
    }

    setArCondicionado(possuiAr) {
        if (typeof possuiAr !== "boolean") {
            throw new Error("O campo ar-condicionado deve ser verdadeiro ou falso (true/false).");
        }
        this.#arCondicionado = possuiAr;
    }

    calcularAluguel(dias) {
        return (this.getValorDiaria() + 50) * dias;
    }

    exibirInformacoes() {
        super.exibirInformacoes();
        console.log(`Portas: ${this.#quantidadePortas}`);
        console.log(`Ar-condicionado: ${this.#arCondicionado ? "Sim" : "Não"}`);
    }
}