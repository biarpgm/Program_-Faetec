class Livro {
    #titulo;
    #autor;
    static quantidadeLivros = 0;

    constructor(titulo, autor) {
        this.settitulo(titulo);
        this.setautor(autor);
        Livro.quantidadeLivros++;
    }

    static mostrarQuantidade() {
        return Livro.quantidadeLivros;
    }

    gettitulo() {
        return this.#titulo;
    }

    getautor() {
        return this.#autor;
    }

    settitulo(titulo) {
        if (typeof titulo !== "string" || titulo.trim() === "") {
            throw new Error("Valor inválido para o título do livro.");
        }
        this.#titulo = titulo;
    }

    setautor(autor) {
        if (typeof autor !== "string" || autor.trim() === "") {
            throw new Error("Valor inválido para o autor do livro.");
        }
        this.#autor = autor;
    }
}

const livro1 = new Livro("As Crônicas de Nárnia", "C. S. Lewis");
const livro2 = new Livro("Harry Potter", "J. K. Rowling");
const livro3 = new Livro("Divergente", "Veronica Roth");

try {
    livro1.settitulo("As Crônicas de Nárnia - Edição Especial");
} catch (erro) {
    console.log(`Erro: ${erro.message}`);
}

try {
    livro1.setautor("C. S. Lewis");
} catch (erro) {
    console.log(`Erro: ${erro.message}`);
}

console.log(Livro.mostrarQuantidade()); 