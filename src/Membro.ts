import { Pessoa } from "./Pessoa";

/**
 * Classe que representa um membro da biblioteca.
 * Estende a classe Pessoa adicionando informações de contato (endereço e telefone).
 * Demonstra o uso de herança e polimorfismo ao sobrescrever o método getDescricao().
 * 
 * @class Membro
 * @extends Pessoa
 * @example
 * const membro = new Membro("Ana Silva", "M001", "Rua A, 123", "(11) 98765-4321");
 * console.log(membro.getDescricao()); // "Ana Silva - Matrícula: M001 - Tel: (11) 98765-4321"
 */
export class Membro extends Pessoa {
    private _endereco: string;
    private _telefone: string;

    /**
     * Cria uma instância de Membro.
     * 
     * @param {string} nome - Nome do membro (padrão: string vazia)
     * @param {string} matricula - Matrícula do membro (padrão: string vazia)
     * @param {string} endereco - Endereço do membro (padrão: string vazia)
     * @param {string} telefone - Telefone do membro (padrão: string vazia)
     */
    constructor(
        nome: string = "",
        matricula: string = "",
        endereco: string = "",
        telefone: string = ""
    ) {
        super(nome, matricula);
        this._endereco = endereco;
        this._telefone = telefone;
    }

    /**
     * Obtém o endereço do membro.
     * 
     * @returns {string} O endereço do membro
     */
    get endereco(): string {
        return this._endereco;
    }

    /**
     * Obtém o telefone do membro.
     * 
     * @returns {string} O telefone do membro
     */
    get telefone(): string {
        return this._telefone;
    }

    /**
     * Define o endereço do membro.
     * 
     * @param {string} value - Novo endereço do membro
     */
    set endereco(value: string) {
        this._endereco = value;
    }

    /**
     * Define o telefone do membro.
     * 
     * @param {string} value - Novo telefone do membro
     */
    set telefone(value: string) {
        this._telefone = value;
    }

    /**
     * Retorna uma descrição formatada do membro.
     * Sobrescreve o método da classe pai (polimorfismo).
     * 
     * @override
     * @returns {string} Descrição no formato "Nome - Matrícula: XXX - Tel: XXX"
     * @example
     * const membro = new Membro("João", "M002", "Rua B", "(11) 11111-2222");
     * membro.getDescricao(); // "João - Matrícula: M002 - Tel: (11) 11111-2222"
     */
    override getDescricao(): string {
        return `${this.nome} - Matrícula: ${this.matricula} - Tel: ${this._telefone}`;
    }

    /**
     * Cria e retorna uma nova instância de Membro.
     * Método auxiliar para criação de membros.
     * 
     * @param {string} nome - Nome do membro
     * @param {string} matricula - Matrícula do membro
     * @param {string} endereco - Endereço do membro
     * @param {string} telefone - Telefone do membro
     * @returns {Membro} Nova instância de Membro
     * @example
     * const membro = Membro.criarMembro("Maria", "M003", "Rua C", "(11) 33333-4444");
     */
    criarMembro(
        nome: string,
        matricula: string,
        endereco: string,
        telefone: string
    ): Membro {
        const membro: Membro = new Membro(nome, matricula, endereco, telefone);
        return membro;
    }
}
