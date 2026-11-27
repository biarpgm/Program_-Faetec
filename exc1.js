class Aluno {
    #nome;
    #nota;

    constructor(nome, nota) {
        this.setnome(nome);
        this.setnota(nota);
    }
    getnome() {
        return this.#nome;
    }

    getnota() {
        return this.#nota;
    }
    setnome(nome) {
        if (typeof nome !== "string" || nome.trim() === "") {
            throw new Error("Valor inválido para o nome do aluno.");
        }
        this.#nome = nome;
    }

    setnota(nota) {
        if (typeof nota !== "number" || nota < 0 || nota > 10) {
            throw new Error("Valor inválido para a nota do aluno.");
        }
        this.#nota = nota;
    }

}

const aluno1 = new Aluno("João", 8.5);
console.log(aluno1);

try {
    aluno1.setnome("Pedro");
}
catch (erro) {
    console.log(`Erro: ${erro.message}`);
}
try {
    aluno1.setnota(9.0);
}
catch (erro) {
    console.log(`Erro: ${erro.message}`);
}

console.log(`Nome do aluno: ${aluno1.getnome()}`);
console.log(`Nota do aluno: ${aluno1.getnota()}`);
console.log(aluno1);

