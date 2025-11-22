import { Livro } from "../Livro";
import { salvarJson, carregarJson, obterDataDir } from "../utils/Persistencia";
import * as path from "path";

const livrosFile = path.join(obterDataDir(), "livros.json");

/**
 * Serviço para gerenciar operações relacionadas a livros.
 * Responsável por todas as operações CRUD (Create, Read, Update, Delete) de livros,
 * incluindo persistência automática em arquivo JSON.
 * 
 * @class LivrosService
 * @example
 * const service = new LivrosService();
 * const livro = new Livro("Dom Quixote", "Miguel de Cervantes", "9786580210626", 1605);
 * service.adicionar(livro);
 * const todosLivros = service.obterTodos();
 */
export class LivrosService {
    private livros: Livro[] = [];

    constructor() {
        this.carregarLivros();
    }

    /**
     * Carrega livros do arquivo JSON
     */
    private carregarLivros(): void {
        this.livros = carregarJson<Livro>(livrosFile).map(l =>
            new Livro(l.titulo, l.autor, l.isbn, l.anoPublicacao)
        );
    }

    /**
     * Salva os livros no arquivo JSON
     */
    private salvarLivros(): void {
        salvarJson(livrosFile, this.livros);
    }

    /**
     * Retorna todos os livros cadastrados.
     * 
     * @returns {Livro[]} Array com todos os livros cadastrados
     */
    obterTodos(): Livro[] {
        return this.livros;
    }

    /**
     * Adiciona um novo livro ao sistema.
     * O livro é automaticamente salvo no arquivo JSON após a adição.
     * 
     * @param {Livro} livro - Instância do livro a ser adicionado
     * @returns {void}
     * @example
     * const livro = new Livro("O Pequeno Príncipe", "Antoine de Saint-Exupéry", "9788535910119", 1943);
     * service.adicionar(livro);
     */
    adicionar(livro: Livro): void {
        this.livros.push(livro);
        this.salvarLivros();
    }

    /**
     * Atualiza um livro existente no índice especificado.
     * 
     * @param {number} indice - Índice do livro a ser atualizado (baseado em 0)
     * @param {Livro} livro - Instância do livro com os dados atualizados
     * @returns {boolean} true se a atualização foi bem-sucedida, false se o índice for inválido
     * @example
     * const livroAtualizado = new Livro("Novo Título", "Novo Autor", "123", 2020);
     * service.atualizar(0, livroAtualizado);
     */
    atualizar(indice: number, livro: Livro): boolean {
        if (indice < 0 || indice >= this.livros.length) {
            return false;
        }
        this.livros[indice] = livro;
        this.salvarLivros();
        return true;
    }

    /**
     * Remove um livro do sistema pelo índice.
     * 
     * @param {number} indice - Índice do livro a ser removido (baseado em 0)
     * @returns {boolean} true se a remoção foi bem-sucedida, false se o índice for inválido
     * @example
     * service.remover(0); // Remove o primeiro livro
     */
    remover(indice: number): boolean {
        if (indice < 0 || indice >= this.livros.length) {
            return false;
        }
        this.livros.splice(indice, 1);
        this.salvarLivros();
        return true;
    }

    /**
     * Obtém um livro específico pelo seu índice.
     * 
     * @param {number} indice - Índice do livro desejado (baseado em 0)
     * @returns {Livro | null} O livro encontrado ou null se o índice for inválido
     * @example
     * const livro = service.obterPorIndice(0);
     * if (livro) {
     *   console.log(livro.titulo);
     * }
     */
    obterPorIndice(indice: number): Livro | null {
        if (indice < 0 || indice >= this.livros.length) {
            return null;
        }
        return this.livros[indice];
    }

    /**
     * Retorna a quantidade total de livros cadastrados.
     * 
     * @returns {number} Número total de livros
     */
    contar(): number {
        return this.livros.length;
    }
}

