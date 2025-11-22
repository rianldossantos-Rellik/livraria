import { Membro } from "../Membro";
import { salvarJson, carregarJson, obterDataDir } from "../utils/Persistencia";
import * as path from "path";

const membrosFile = path.join(obterDataDir(), "membros.json");

/**
 * Serviço para gerenciar operações relacionadas a membros.
 * Responsável por todas as operações CRUD (Create, Read, Update, Delete) de membros,
 * incluindo persistência automática em arquivo JSON.
 * 
 * @class MembrosService
 * @example
 * const service = new MembrosService();
 * const membro = new Membro("João Silva", "M001", "Rua A, 123", "(11) 98765-4321");
 * service.adicionar(membro);
 */
export class MembrosService {
    private membros: Membro[] = [];

    constructor() {
        this.carregarMembros();
    }

    /**
     * Carrega membros do arquivo JSON
     */
    private carregarMembros(): void {
        this.membros = carregarJson<Membro>(membrosFile).map(m =>
            new Membro(m.nome, m.matricula, m.endereco, m.telefone)
        );
    }

    /**
     * Salva os membros no arquivo JSON
     */
    private salvarMembros(): void {
        salvarJson(membrosFile, this.membros);
    }

    /**
     * Retorna todos os membros cadastrados.
     * 
     * @returns {Membro[]} Array com todos os membros cadastrados
     */
    obterTodos(): Membro[] {
        return this.membros;
    }

    /**
     * Adiciona um novo membro ao sistema.
     * O membro é automaticamente salvo no arquivo JSON após a adição.
     * 
     * @param {Membro} membro - Instância do membro a ser adicionado
     * @returns {void}
     */
    adicionar(membro: Membro): void {
        this.membros.push(membro);
        this.salvarMembros();
    }

    /**
     * Atualiza um membro existente no índice especificado.
     * 
     * @param {number} indice - Índice do membro a ser atualizado (baseado em 0)
     * @param {Membro} membro - Instância do membro com os dados atualizados
     * @returns {boolean} true se a atualização foi bem-sucedida, false se o índice for inválido
     */
    atualizar(indice: number, membro: Membro): boolean {
        if (indice < 0 || indice >= this.membros.length) {
            return false;
        }
        this.membros[indice] = membro;
        this.salvarMembros();
        return true;
    }

    /**
     * Remove um membro do sistema pelo índice.
     * 
     * @param {number} indice - Índice do membro a ser removido (baseado em 0)
     * @returns {boolean} true se a remoção foi bem-sucedida, false se o índice for inválido
     */
    remover(indice: number): boolean {
        if (indice < 0 || indice >= this.membros.length) {
            return false;
        }
        this.membros.splice(indice, 1);
        this.salvarMembros();
        return true;
    }

    /**
     * Obtém um membro específico pelo seu índice.
     * 
     * @param {number} indice - Índice do membro desejado (baseado em 0)
     * @returns {Membro | null} O membro encontrado ou null se o índice for inválido
     */
    obterPorIndice(indice: number): Membro | null {
        if (indice < 0 || indice >= this.membros.length) {
            return null;
        }
        return this.membros[indice];
    }

    /**
     * Retorna a quantidade total de membros cadastrados.
     * 
     * @returns {number} Número total de membros
     */
    contar(): number {
        return this.membros.length;
    }
}

