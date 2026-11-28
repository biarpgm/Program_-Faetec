class Livro {  
    #titulo;  
    #autor;
    #anoPublicacao;
    #quantidadePaginas;     

    constructor(titulo, autor, anoPublicacao, quantidadePaginas) {
        this.setTitulo(titulo);
        this.setAutor(autor);
        this.setAnoPublicacao(anoPublicacao);
        this.setQuantidadePaginas(quantidadePaginas);
    }
    getTitulo() {
        return this.#titulo;
    }       

    getAutor() {
        return this.#autor;
    }

    getAnoPublicacao() {
        return this.#anoPublicacao;
    }
     
    getQuantidadePaginas() {
        return this.#quantidadePaginas;
    }

    setTitulo(titulo) {
        if (typeof titulo !== "string" || titulo.trim() === "") {
            throw new Error("Valor inválido para o título do livro.");
        }
        this.#titulo = titulo;
    }

    setAutor(autor) {
        if (typeof autor !== "string" || autor.trim() === "") {
            throw new Error("Valor inválido para o autor do livro.");
        }
        this.#autor = autor;
    }

    setAnoPublicacao(anoPublicacao) {
        if (typeof anoPublicacao !== "number" || anoPublicacao <= 0) {
            throw new Error("Valor inválido para o ano de publicação do livro.");
        }
        this.#anoPublicacao = anoPublicacao;
    }

    setQuantidadePaginas(quantidadePaginas) {
        if (typeof quantidadePaginas !== "number" || quantidadePaginas <= 0) {
            throw new Error("Valor inválido para a quantidade de páginas do livro.");
        }
        this.#quantidadePaginas = quantidadePaginas;
    }

    exibirInformacoes() {
        console.log(`Título: ${this.getTitulo()}`);
        console.log(`Autor: ${this.getAutor()}`);
        console.log(`Ano de Publicação: ${this.getAnoPublicacao()}`);
        console.log(`Quantidade de Páginas: ${this.getQuantidadePaginas()}`);
    }
}
   class Biblioteca {
    #nome;
    #endereco;
    #livros = [];

    constructor(nome, endereco) {
        this.setNome(nome);
        this.setEndereco(endereco);
    }

    getNome() {
        return this.#nome;
    }           

    getEndereco() {
        return this.#endereco;
    }   

    getLivros() {
        return this.#livros;
    }

    adicionarLivro(livro) {
        if (!(livro instanceof Livro)) {
            throw new Error("O item adicionado precisa ser um Livro");
        }
        this.#livros.push(livro);
    }

    setNome(nome) {
        if (typeof nome !== "string" || nome.trim() === "") {
            throw new Error("Valor inválido para o nome da biblioteca.");
        }
        this.#nome = nome;
    }

    setEndereco(endereco) {
        if (typeof endereco !== "string" || endereco.trim() === "") {
            throw new Error("Valor inválido para o endereço da biblioteca.");
        }
        this.#endereco = endereco;
    }

    listarLivros() {
        if (this.#livros.length === 0) {
        console.log("Nenhum livro cadastrado na biblioteca.");
        return;
    }
        console.log("Lista de Livros:");
        for (const livro of this.getLivros()) {
            livro.exibirInformacoes();
        }
    }
}

const livro1 = new Livro("O Senhor dos Anéis", "J.R.R. Tolkien", 1954, 1178);
const livro2 = new Livro("1984", "George Orwell", 1949, 328);
const biblioteca = new Biblioteca("Biblioteca Central", "Av. Paulista, 1000 - São Paulo/SP");

biblioteca.adicionarLivro(livro1);
biblioteca.adicionarLivro(livro2);
biblioteca.listarLivros();


