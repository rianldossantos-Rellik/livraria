import * as fs from "fs";
import * as path from "path";

const dataDir = path.join(__dirname, "..", "..", "data");

/**
 * Garante que a pasta de dados existe, criando-a se necessário.
 * A pasta é criada recursivamente caso não exista.
 * 
 * @returns {void}
 * @example
 * garantirPastaData(); // Cria a pasta data/ se não existir
 */
export function garantirPastaData(): void {
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }
}

/**
 * Salva dados em formato JSON em um arquivo.
 * Garante que a pasta de dados existe antes de salvar.
 * Os dados são formatados com indentação de 2 espaços para melhor legibilidade.
 * 
 * @param {string} caminho - Caminho completo do arquivo onde salvar os dados
 * @param {any} dados - Dados a serem salvos (serão convertidos para JSON)
 * @returns {void}
 * @example
 * const livros = [new Livro("Dom Quixote", "Miguel de Cervantes", "9786580210626", 1605)];
 * salvarJson("data/livros.json", livros);
 */
export function salvarJson(caminho: string, dados: any): void {
    garantirPastaData();
    fs.writeFileSync(caminho, JSON.stringify(dados, null, 2), { encoding: "utf-8" });
}

/**
 * Carrega dados de um arquivo JSON.
 * Retorna um array vazio se o arquivo não existir ou estiver vazio.
 * 
 * @template T - Tipo dos dados a serem carregados
 * @param {string} caminho - Caminho completo do arquivo a ser carregado
 * @returns {T[]} Array de dados carregados ou array vazio se o arquivo não existir
 * @example
 * const livros = carregarJson<Livro>("data/livros.json");
 * // Retorna array de Livro ou [] se o arquivo não existir
 */
export function carregarJson<T>(caminho: string): T[] {
    if (!fs.existsSync(caminho)) {
        return [];
    }

    const conteudo = fs.readFileSync(caminho, { encoding: "utf-8" });
    if (!conteudo) return [];

    return JSON.parse(conteudo) as T[];
}

/**
 * Retorna o caminho completo do diretório de dados.
 * O diretório é usado para armazenar todos os arquivos JSON do sistema.
 * 
 * @returns {string} Caminho completo do diretório de dados
 * @example
 * const dir = obterDataDir();
 * // Retorna algo como: "C:/projeto/data"
 */
export function obterDataDir(): string {
    return dataDir;
}

