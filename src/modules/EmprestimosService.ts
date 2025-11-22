import { Emprestimo } from "../Emprestimo";
import { Livro } from "../Livro";
import { Membro } from "../Membro";
import { salvarJson, carregarJson, obterDataDir } from "../utils/Persistencia";
import * as path from "path";

const emprestimosFile = path.join(obterDataDir(), "emprestimos.json");

/**
 * Serviço para gerenciar operações relacionadas a empréstimos.
 * Responsável por todas as operações de empréstimos, incluindo criação,
 * listagem, registro de devolução e persistência automática em arquivo JSON.
 * 
 * @class EmprestimosService
 * @example
 * const service = new EmprestimosService();
 * const emprestimo = new Emprestimo(livro, membro, "01/01/2024", "15/01/2024");
 * service.adicionar(emprestimo);
 */
export class EmprestimosService {
    private emprestimos: Emprestimo[] = [];

    constructor() {
        this.carregarEmprestimos();
    }

    /**
     * Carrega empréstimos do arquivo JSON
     */
    private carregarEmprestimos(): void {
        this.emprestimos = carregarJson<any>(emprestimosFile).map(e => {
            const livroData = (e.livro ?? e._livro) || {};
            const membroData = (e.membro ?? e._membro) || {};
            const dataEmprestimo = e.dataEmprestimo ?? e._dataEmprestimo ?? "";
            const dataDevolucao = e.dataDevolucao ?? e._dataDevolucao ?? "";
            const devolvido = e.devolvido ?? e._devolvido ?? false;

            const titulo = livroData.titulo ?? livroData._titulo ?? "";
            const autor = livroData.autor ?? livroData._autor ?? "";
            const isbn = livroData.isbn ?? livroData._isbn ?? "";
            const anoPublicacao = livroData.anoPublicacao ?? livroData._anoPublicacao ?? 0;

            const nome = membroData.nome ?? membroData._nome ?? "";
            const matricula = membroData.matricula ?? membroData._matricula ?? "";
            const endereco = membroData.endereco ?? membroData._endereco ?? "";
            const telefone = membroData.telefone ?? membroData._telefone ?? "";

            return new Emprestimo(
                new Livro(titulo, autor, isbn, anoPublicacao),
                new Membro(nome, matricula, endereco, telefone),
                dataEmprestimo,
                dataDevolucao,
                devolvido
            );
        });
    }

    /**
     * Salva os empréstimos no arquivo JSON
     */
    private salvarEmprestimos(): void {
        salvarJson(emprestimosFile, this.emprestimos);
    }

    /**
     * Retorna todos os empréstimos cadastrados (ativos e devolvidos).
     * 
     * @returns {Emprestimo[]} Array com todos os empréstimos
     */
    obterTodos(): Emprestimo[] {
        return this.emprestimos;
    }

    /**
     * Retorna apenas os empréstimos ativos (não devolvidos).
     * 
     * @returns {Emprestimo[]} Array com os empréstimos ativos
     */
    obterAtivos(): Emprestimo[] {
        return this.emprestimos.filter(e => !e.devolvido);
    }

    /**
     * Adiciona um novo empréstimo ao sistema.
     * O empréstimo é automaticamente salvo no arquivo JSON após a adição.
     * 
     * @param {Emprestimo} emprestimo - Instância do empréstimo a ser adicionado
     * @returns {void}
     */
    adicionar(emprestimo: Emprestimo): void {
        this.emprestimos.push(emprestimo);
        this.salvarEmprestimos();
    }

    /**
     * Registra a devolução de um empréstimo ativo.
     * O empréstimo é marcado como devolvido e salvo automaticamente.
     * 
     * @param {number} indice - Índice do empréstimo na lista de ativos (baseado em 0)
     * @returns {boolean} true se a devolução foi registrada com sucesso, false se o índice for inválido
     * @example
     * const ativos = service.obterAtivos();
     * service.registrarDevolucao(0); // Registra devolução do primeiro empréstimo ativo
     */
    registrarDevolucao(indice: number): boolean {
        const ativos = this.obterAtivos();
        if (indice < 0 || indice >= ativos.length) {
            return false;
        }
        ativos[indice].registrarDevolucao();
        this.salvarEmprestimos();
        return true;
    }

    /**
     * Obtém um empréstimo ativo específico pelo seu índice na lista de ativos.
     * 
     * @param {number} indice - Índice do empréstimo na lista de ativos (baseado em 0)
     * @returns {Emprestimo | null} O empréstimo encontrado ou null se o índice for inválido
     */
    obterAtivoPorIndice(indice: number): Emprestimo | null {
        const ativos = this.obterAtivos();
        if (indice < 0 || indice >= ativos.length) {
            return null;
        }
        return ativos[indice];
    }

    /**
     * Retorna a quantidade de empréstimos ativos (não devolvidos).
     * 
     * @returns {number} Número de empréstimos ativos
     */
    contarAtivos(): number {
        return this.obterAtivos().length;
    }

    /**
     * Retorna a quantidade total de empréstimos cadastrados.
     * 
     * @returns {number} Número total de empréstimos (ativos + devolvidos)
     */
    contar(): number {
        return this.emprestimos.length;
    }
}

