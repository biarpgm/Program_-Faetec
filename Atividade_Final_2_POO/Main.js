import Veiculo from "./Veiculo.js";
import Carro from "./Carro.js";
import Moto from "./Moto.js";

const carro1 = new Carro("BMW", "M2 CS", "BRA-2026", 420, 2, true);
const carro2 = new Carro("Toyota", "GR Supra", "SPT-2026", 380, 2, true);

const moto1 = new Moto("Yamaha", "YZF-R3", "R3B-2026", 140, 321);
const moto2 = new Moto("Honda", "CB 1000 Hornet", "HNT-2026", 260, 1000);

const frota = [carro1, carro2, moto1, moto2];

const diasAluguel = 5;

console.log("=== RELATÓRIO DA FROTA ===");

for (let veiculo of frota) {
    console.log("----------------------------");
    veiculo.exibirInformacoes();

    const valorAluguel = veiculo.calcularAluguel(diasAluguel);
    console.log(`Valor do aluguel (${diasAluguel} dias): R$ ${valorAluguel.toFixed(2)}`);
}

console.log("----------------------------");

console.log(`Total de veículos cadastrados: ${Veiculo.totalVeiculos}`);
