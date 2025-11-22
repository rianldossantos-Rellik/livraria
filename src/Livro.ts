/**
 * Classe que representa um livro no sistema de biblioteca.
 * Armazena informações básicas sobre o livro: título, autor, ISBN e ano de publicação.
 * 
 * @class Livro
 * @example
 * const livro = new Livro("Dom Quixote", "Miguel de Cervantes", "9786580210626", 1605);
 * console.log(livro.titulo); // "Dom Quixote"
 */
export class Livro {
    private _titulo: string;
    private _autor: string;
    private _isbn: string;
    private _anoPublicacao: number;

    /**
     * Cria uma instância de Livro.
     * 
     * @param {string} titulo - Título do livro (padrão: string vazia)
     * @param {string} autor - Autor do livro (padrão: string vazia)
     * @param {string} isbn - ISBN do livro (padrão: string vazia)
     * @param {number} anoPublicacao - Ano de publicação do livro (padrão: 0)
     */
    constructor(
        titulo: string = "",
        autor: string = "",
        isbn: string = "",
        anoPublicacao: number = 0
    ) {
        this._titulo = titulo;
        this._autor = autor;
        this._isbn = isbn;
        this._anoPublicacao = anoPublicacao;
    }

    /**
     * Obtém o título do livro.
     * 
     * @returns {string} O título do livro
     */
    get titulo(): string {
        return this._titulo;
    }

    /**
     * Obtém o autor do livro.
     * 
     * @returns {string} O autor do livro
     */
    get autor(): string {
        return this._autor;
    }

    /**
     * Obtém o ISBN do livro.
     * 
     * @returns {string} O ISBN do livro
     */
    get isbn(): string {
        return this._isbn;
    }

    /**
     * Obtém o ano de publicação do livro.
     * 
     * @returns {number} O ano de publicação do livro
     */
    get anoPublicacao(): number {
        return this._anoPublicacao;
    }

    /**
     * Define o título do livro.
     * 
     * @param {string} value - Novo título do livro
     */
    set titulo(value: string) {
        this._titulo = value;
    }

    /**
     * Define o autor do livro.
     * 
     * @param {string} value - Novo autor do livro
     */
    set autor(value: string) {
        this._autor = value;
    }

    /**
     * Define o ISBN do livro.
     * 
     * @param {string} value - Novo ISBN do livro
     */
    set isbn(value: string) {
        this._isbn = value;
    }

    /**
     * Define o ano de publicação do livro.
     * 
     * @param {number} value - Novo ano de publicação do livro
     */
    set anoPublicacao(value: number) {
        this._anoPublicacao = value;
    }

    /**
     * Cria e retorna uma nova instância de Livro.
     * Método auxiliar para criação de livros.
     * 
     * @param {string} titulo - Título do livro
     * @param {string} autor - Autor do livro
     * @param {string} isbn - ISBN do livro
     * @param {number} anoPublicacao - Ano de publicação do livro
     * @returns {Livro} Nova instância de Livro
     * @example
     * const livro = Livro.criarLivro("O Pequeno Príncipe", "Antoine de Saint-Exupéry", "9788535910119", 1943);
     */
    criarLivro(
        titulo: string,
        autor: string,
        isbn: string,
        anoPublicacao: number
    ): Livro {
        const livro: Livro = new Livro(titulo, autor, isbn, anoPublicacao);
        return livro;
    }
}
