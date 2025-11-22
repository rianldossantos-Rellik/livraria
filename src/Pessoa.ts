/**
 * Classe base que representa uma pessoa no sistema de biblioteca.
 * Fornece funcionalidades básicas de identificação (nome e matrícula).
 * 
 * @class Pessoa
 * @example
 * const pessoa = new Pessoa("João Silva", "12345");
 * console.log(pessoa.getDescricao()); // "João Silva (Matrícula: 12345)"
 */
export class Pessoa {
    private _nome: string;
    private _matricula: string;

    /**
     * Cria uma instância de Pessoa.
     * 
     * @param {string} nome - Nome da pessoa (padrão: string vazia)
     * @param {string} matricula - Matrícula da pessoa (padrão: string vazia)
     */
    constructor(nome: string = "", matricula: string = "") {
        this._nome = nome;
        this._matricula = matricula;
    }

    /**
     * Obtém o nome da pessoa.
     * 
     * @returns {string} O nome da pessoa
     */
    get nome(): string {
        return this._nome;
    }

    /**
     * Obtém a matrícula da pessoa.
     * 
     * @returns {string} A matrícula da pessoa
     */
    get matricula(): string {
        return this._matricula;
    }

    /**
     * Define o nome da pessoa.
     * 
     * @param {string} value - Novo nome da pessoa
     */
    set nome(value: string) {
        this._nome = value;
    }

    /**
     * Define a matrícula da pessoa.
     * 
     * @param {string} value - Nova matrícula da pessoa
     */
    set matricula(value: string) {
        this._matricula = value;
    }

    /**
     * Retorna uma descrição formatada da pessoa.
     * 
     * @returns {string} Descrição no formato "Nome (Matrícula: XXX)"
     * @example
     * const pessoa = new Pessoa("Maria", "M001");
     * pessoa.getDescricao(); // "Maria (Matrícula: M001)"
     */
    getDescricao(): string {
        return `${this._nome} (Matrícula: ${this._matricula})`;
    }
}
