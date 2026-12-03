import Veiculo from "./Veiculo.js";

export default class Moto extends Veiculo {
    #cilindradas;

    constructor(marca, modelo, placa, valorDiaria, cilindradas) {
        super(marca, modelo, placa, valorDiaria);
        this.setCilindradas(cilindradas);
    }

    getCilindradas() {
        return this.#cilindradas;
    }

    setCilindradas(cilindradas) {
        if (typeof cilindradas !== "number" || cilindradas <= 0) {
            throw new Error("As cilindradas devem ser maiores que zero.");
        }
        this.#cilindradas = cilindradas;
    }

    calcularAluguel(dias) {
        const valorTotal = super.calcularAluguel(dias);
        return valorTotal * 0.90;
    }

    exibirInformacoes() {
        super.exibirInformacoes();
        console.log(`Cilindradas: ${this.#cilindradas}cc`);
    }
}