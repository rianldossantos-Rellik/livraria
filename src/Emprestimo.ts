import { Livro } from "./Livro";
import { Membro } from "./Membro";

/**
 * Classe que representa um empréstimo de livro na biblioteca.
 * Relaciona um livro com um membro, registrando as datas de empréstimo e devolução,
 * além do status de devolução.
 * 
 * @class Emprestimo
 * @example
 * const livro = new Livro("Dom Quixote", "Miguel de Cervantes", "9786580210626", 1605);
 * const membro = new Membro("João", "M001", "Rua A", "(11) 98765-4321");
 * const emprestimo = new Emprestimo(livro, membro, "01/01/2024", "15/01/2024");
 */
export class Emprestimo {
    private _livro: Livro;
    private _membro: Membro;
    private _dataEmprestimo: string;
    private _dataDevolucao: string;
    private _devolvido: boolean;

    /**
     * Cria uma instância de Emprestimo.
     * 
     * @param {Livro} livro - Livro que está sendo emprestado
     * @param {Membro} membro - Membro que está realizando o empréstimo
     * @param {string} dataEmprestimo - Data do empréstimo (formato: DD/MM/AAAA)
     * @param {string} dataDevolucao - Data prevista para devolução (formato: DD/MM/AAAA)
     * @param {boolean} devolvido - Indica se o livro já foi devolvido (padrão: false)
     */
    constructor(
        livro: Livro,
        membro: Membro,
        dataEmprestimo: string,
        dataDevolucao: string,
        devolvido: boolean = false
    ) {
        this._livro = livro;
        this._membro = membro;
        this._dataEmprestimo = dataEmprestimo;
        this._dataDevolucao = dataDevolucao;
        this._devolvido = devolvido;
    }

    /**
     * Obtém o livro do empréstimo.
     * 
     * @returns {Livro} O livro emprestado
     */
    get livro(): Livro {
        return this._livro;
    }

    /**
     * Obtém o membro do empréstimo.
     * 
     * @returns {Membro} O membro que realizou o empréstimo
     */
    get membro(): Membro {
        return this._membro;
    }

    /**
     * Obtém a data do empréstimo.
     * 
     * @returns {string} A data do empréstimo
     */
    get dataEmprestimo(): string {
        return this._dataEmprestimo;
    }

    /**
     * Obtém a data prevista para devolução.
     * 
     * @returns {string} A data prevista para devolução
     */
    get dataDevolucao(): string {
        return this._dataDevolucao;
    }

    /**
     * Verifica se o livro foi devolvido.
     * 
     * @returns {boolean} true se o livro foi devolvido, false caso contrário
     */
    get devolvido(): boolean {
        return this._devolvido;
    }

    /**
     * Define o livro do empréstimo.
     * 
     * @param {Livro} value - Novo livro do empréstimo
     */
    set livro(value: Livro) {
        this._livro = value;
    }

    /**
     * Define o membro do empréstimo.
     * 
     * @param {Membro} value - Novo membro do empréstimo
     */
    set membro(value: Membro) {
        this._membro = value;
    }

    /**
     * Define a data do empréstimo.
     * 
     * @param {string} value - Nova data do empréstimo
     */
    set dataEmprestimo(value: string) {
        this._dataEmprestimo = value;
    }

    /**
     * Define a data prevista para devolução.
     * 
     * @param {string} value - Nova data prevista para devolução
     */
    set dataDevolucao(value: string) {
        this._dataDevolucao = value;
    }

    /**
     * Define o status de devolução do livro.
     * 
     * @param {boolean} value - Novo status de devolução
     */
    set devolvido(value: boolean) {
        this._devolvido = value;
    }

    /**
     * Registra a devolução do livro.
     * Marca o empréstimo como devolvido (devolvido = true).
     * 
     * @returns {void}
     * @example
     * const emprestimo = new Emprestimo(livro, membro, "01/01/2024", "15/01/2024");
     * emprestimo.registrarDevolucao();
     * console.log(emprestimo.devolvido); // true
     */
    registrarDevolucao(): void {
        this._devolvido = true;
    }
}
