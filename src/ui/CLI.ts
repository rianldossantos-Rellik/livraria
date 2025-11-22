import promptSync from "prompt-sync";
import { LivrosService } from "../modulos/LivrosService";
import { MembrosService } from "../modulos/MembrosService";
import { EmprestimosService } from "../modulos/EmprestimosService";
import { Livro } from "../Livro";
import { Membro } from "../Membro";
import { Emprestimo } from "../Emprestimo";

const prompt = promptSync();

/**
 * Interface de linha de comando para o sistema de biblioteca.
 * Gerencia toda a interação com o usuário através de menus e prompts,
 * delegando as operações de negócio para os serviços apropriados.
 * 
 * @class CLI
 * @example
 * const cli = new CLI();
 * cli.menuPrincipal(); // Inicia o sistema
 */
export class CLI {
    private livrosService: LivrosService;
    private membrosService: MembrosService;
    private emprestimosService: EmprestimosService;

    constructor() {
        this.livrosService = new LivrosService();
        this.membrosService = new MembrosService();
        this.emprestimosService = new EmprestimosService();
    }

    /**
     * Pausa a execução aguardando o usuário pressionar ENTER.
     * Útil para permitir que o usuário leia mensagens antes de continuar.
     * 
     * @private
     * @returns {void}
     */
    private pausar(): void {
        prompt("\nPressione ENTER para continuar...");
    }

    /**
     * Lê um número do usuário através do prompt.
     * Valida se o valor digitado é um número válido.
     * 
     * @private
     * @param {string} mensagem - Mensagem a ser exibida ao usuário
     * @returns {number} O número digitado ou -1 se o valor for inválido
     */
    private lerNumero(mensagem: string): number {
        const texto = prompt(mensagem);
        const numero = Number(texto);

        if (isNaN(numero)) {
            console.log("Valor inválido. Digite um número.");
            return -1;
        }

        return numero;
    }

    /**
     * Menu principal do sistema.
     * Exibe as opções principais e gerencia a navegação entre os módulos.
     * 
     * @returns {void}
     */
    menuPrincipal(): void {
        let opcao = "";

        do {
            console.clear();
            console.log("=== SISTEMA DE BIBLIOTECA ===");
            console.log("1 - Livros");
            console.log("2 - Membros");
            console.log("3 - Empréstimos");
            console.log("0 - Sair");
            opcao = prompt("Escolha uma opção: ");

            switch (opcao) {
                case "1":
                    this.menuLivros();
                    break;
                case "2":
                    this.menuMembros();
                    break;
                case "3":
                    this.menuEmprestimos();
                    break;
                case "0":
                    console.log("Saindo do sistema...");
                    break;
                default:
                    console.log("Opção inválida!");
                    this.pausar();
            }
        } while (opcao !== "0");
    }

    /**
     * Menu de livros
     */
    private menuLivros(): void {
        let opcao = "";

        do {
            console.clear();
            console.log("=== MENU LIVROS ===");
            console.log("1 - Cadastrar livro");
            console.log("2 - Listar livros");
            console.log("3 - Atualizar livro");
            console.log("4 - Remover livro");
            console.log("0 - Voltar");
            opcao = prompt("Escolha uma opção: ");

            switch (opcao) {
                case "1":
                    this.cadastrarLivro();
                    break;
                case "2":
                    this.listarLivros();
                    break;
                case "3":
                    this.atualizarLivro();
                    break;
                case "4":
                    this.removerLivro();
                    break;
                case "0":
                    break;
                default:
                    console.log("Opção inválida!");
                    this.pausar();
            }
        } while (opcao !== "0");
    }

    /**
     * Menu de membros
     */
    private menuMembros(): void {
        let opcao = "";

        do {
            console.clear();
            console.log("=== MENU MEMBROS ===");
            console.log("1 - Cadastrar membro");
            console.log("2 - Listar membros");
            console.log("3 - Atualizar membro");
            console.log("4 - Remover membro");
            console.log("0 - Voltar");
            opcao = prompt("Escolha uma opção: ");

            switch (opcao) {
                case "1":
                    this.cadastrarMembro();
                    break;
                case "2":
                    this.listarMembros();
                    break;
                case "3":
                    this.atualizarMembro();
                    break;
                case "4":
                    this.removerMembro();
                    break;
                case "0":
                    break;
                default:
                    console.log("Opção inválida!");
                    this.pausar();
            }
        } while (opcao !== "0");
    }

    /**
     * Menu de empréstimos
     */
    private menuEmprestimos(): void {
        let opcao = "";

        do {
            console.clear();
            console.log("=== MENU EMPRÉSTIMOS ===");
            console.log("1 - Realizar empréstimo");
            console.log("2 - Listar empréstimos ativos");
            console.log("3 - Registrar devolução");
            console.log("4 - Listar histórico de empréstimos");
            console.log("0 - Voltar");
            opcao = prompt("Escolha uma opção: ");

            switch (opcao) {
                case "1":
                    this.realizarEmprestimo();
                    break;
                case "2":
                    this.listarEmprestimosAtivos();
                    break;
                case "3":
                    this.registrarDevolucao();
                    break;
                case "4":
                    this.listarHistoricoEmprestimos();
                    break;
                case "0":
                    break;
                default:
                    console.log("Opção inválida!");
                    this.pausar();
            }
        } while (opcao !== "0");
    }

    // ========== OPERAÇÕES DE LIVROS ==========

    private cadastrarLivro(): void {
        console.clear();
        console.log("=== CADASTRAR LIVRO ===");

        const titulo = prompt("Título: ");
        const autor = prompt("Autor: ");
        const isbn = prompt("ISBN: ");
        const anoStr = prompt("Ano de publicação: ");
        const ano = Number(anoStr);

        if (isNaN(ano)) {
            console.log("Ano inválido!");
            this.pausar();
            return;
        }

        const livro = new Livro(titulo, autor, isbn, ano);
        this.livrosService.adicionar(livro);

        console.log("Livro cadastrado com sucesso!");
        this.pausar();
    }

    private listarLivros(): void {
        console.clear();
        console.log("=== LISTA DE LIVROS ===");

        const livros = this.livrosService.obterTodos();

        if (livros.length === 0) {
            console.log("Nenhum livro cadastrado.");
        } else {
            const tabela = livros.map(l => ({
                titulo: l.titulo,
                autor: l.autor,
                isbn: l.isbn,
                anoPublicacao: l.anoPublicacao
            }));
            console.table(tabela);
        }

        this.pausar();
    }

    private atualizarLivro(): void {
        this.listarLivros();
        const livros = this.livrosService.obterTodos();
        if (livros.length === 0) return;

        const indice = this.lerNumero("Digite o índice (linha da tabela) do livro que deseja atualizar: ");

        const livro = this.livrosService.obterPorIndice(indice);
        if (!livro) {
            console.log("Índice inválido!");
            this.pausar();
            return;
        }

        console.log("\nDeixe em branco para manter o valor atual.");
        const novoTitulo = prompt(`Título (${livro.titulo}): `);
        const novoAutor = prompt(`Autor (${livro.autor}): `);
        const novoIsbn = prompt(`ISBN (${livro.isbn}): `);
        const novoAnoStr = prompt(`Ano (${livro.anoPublicacao}): `);

        if (novoTitulo) livro.titulo = novoTitulo;
        if (novoAutor) livro.autor = novoAutor;
        if (novoIsbn) livro.isbn = novoIsbn;
        if (novoAnoStr) {
            const novoAno = Number(novoAnoStr);
            if (!isNaN(novoAno)) {
                livro.anoPublicacao = novoAno;
            }
        }

        this.livrosService.atualizar(indice, livro);
        console.log("Livro atualizado com sucesso!");
        this.pausar();
    }

    private removerLivro(): void {
        this.listarLivros();
        const livros = this.livrosService.obterTodos();
        if (livros.length === 0) return;

        const indice = this.lerNumero("Digite o índice (linha da tabela) do livro que deseja remover: ");

        if (this.livrosService.remover(indice)) {
            console.log("Livro removido com sucesso!");
        } else {
            console.log("Índice inválido!");
        }
        this.pausar();
    }

    // ========== OPERAÇÕES DE MEMBROS ==========

    private cadastrarMembro(): void {
        console.clear();
        console.log("=== CADASTRAR MEMBRO ===");

        const nome = prompt("Nome: ");
        const matricula = prompt("Matrícula: ");
        const endereco = prompt("Endereço: ");
        const telefone = prompt("Telefone: ");

        const membro = new Membro(nome, matricula, endereco, telefone);
        this.membrosService.adicionar(membro);

        console.log("Membro cadastrado com sucesso!");
        this.pausar();
    }

    private listarMembros(): void {
        console.clear();
        console.log("=== LISTA DE MEMBROS ===");

        const membros = this.membrosService.obterTodos();

        if (membros.length === 0) {
            console.log("Nenhum membro cadastrado.");
        } else {
            const tabela = membros.map(m => ({
                nome: m.nome,
                matricula: m.matricula,
                endereco: m.endereco,
                telefone: m.telefone
            }));
            console.table(tabela);
        }

        this.pausar();
    }

    private atualizarMembro(): void {
        this.listarMembros();
        const membros = this.membrosService.obterTodos();
        if (membros.length === 0) return;

        const indice = this.lerNumero("Digite o índice (linha da tabela) do membro que deseja atualizar: ");

        const membro = this.membrosService.obterPorIndice(indice);
        if (!membro) {
            console.log("Índice inválido!");
            this.pausar();
            return;
        }

        console.log("\nDeixe em branco para manter o valor atual.");
        const novoNome = prompt(`Nome (${membro.nome}): `);
        const novaMatricula = prompt(`Matrícula (${membro.matricula}): `);
        const novoEndereco = prompt(`Endereço (${membro.endereco}): `);
        const novoTelefone = prompt(`Telefone (${membro.telefone}): `);

        if (novoNome) membro.nome = novoNome;
        if (novaMatricula) membro.matricula = novaMatricula;
        if (novoEndereco) membro.endereco = novoEndereco;
        if (novoTelefone) membro.telefone = novoTelefone;

        this.membrosService.atualizar(indice, membro);
        console.log("Membro atualizado com sucesso!");
        this.pausar();
    }

    private removerMembro(): void {
        this.listarMembros();
        const membros = this.membrosService.obterTodos();
        if (membros.length === 0) return;

        const indice = this.lerNumero("Digite o índice (linha da tabela) do membro que deseja remover: ");

        if (this.membrosService.remover(indice)) {
            console.log("Membro removido com sucesso!");
        } else {
            console.log("Índice inválido!");
        }
        this.pausar();
    }

    // ========== OPERAÇÕES DE EMPRÉSTIMOS ==========

    private realizarEmprestimo(): void {
        console.clear();
        console.log("=== REALIZAR EMPRÉSTIMO ===");

        const livros = this.livrosService.obterTodos();
        const membros = this.membrosService.obterTodos();

        if (livros.length === 0 || membros.length === 0) {
            console.log("É necessário ter pelo menos 1 livro e 1 membro cadastrados.");
            this.pausar();
            return;
        }

        console.log("\nLivros disponíveis:");
        const tabelaLivros = livros.map(l => ({
            titulo: l.titulo,
            autor: l.autor
        }));
        console.table(tabelaLivros);

        const indiceLivro = this.lerNumero("Informe o índice (linha) do livro: ");
        const livro = this.livrosService.obterPorIndice(indiceLivro);
        if (!livro) {
            console.log("Livro inválido!");
            this.pausar();
            return;
        }

        console.log("\nMembros cadastrados:");
        const tabelaMembros = membros.map(m => ({
            nome: m.nome,
            matricula: m.matricula
        }));
        console.table(tabelaMembros);

        const indiceMembro = this.lerNumero("Informe o índice (linha) do membro: ");
        const membro = this.membrosService.obterPorIndice(indiceMembro);
        if (!membro) {
            console.log("Membro inválido!");
            this.pausar();
            return;
        }

        const dataEmprestimo = prompt("Data do empréstimo (ex: 10/11/2025): ");
        const dataDevolucao = prompt("Data prevista para devolução: ");

        const emprestimo = new Emprestimo(livro, membro, dataEmprestimo, dataDevolucao);
        this.emprestimosService.adicionar(emprestimo);

        console.log("Empréstimo registrado com sucesso!");
        this.pausar();
    }

    private listarEmprestimosAtivos(): void {
        console.clear();
        console.log("=== EMPRÉSTIMOS ATIVOS ===");

        const ativos = this.emprestimosService.obterAtivos();

        if (ativos.length === 0) {
            console.log("Nenhum empréstimo ativo.");
        } else {
            const tabela = ativos.map(e => ({
                livro: e.livro.titulo,
                membro: e.membro.nome,
                dataEmprestimo: e.dataEmprestimo,
                dataDevolucao: e.dataDevolucao
            }));
            console.table(tabela);
        }

        this.pausar();
    }

    private registrarDevolucao(): void {
        console.clear();
        console.log("=== REGISTRAR DEVOLUÇÃO ===");

        const ativos = this.emprestimosService.obterAtivos();

        if (ativos.length === 0) {
            console.log("Nenhum empréstimo ativo.");
            this.pausar();
            return;
        }

        const tabela = ativos.map((e, i) => ({
            index: i,
            livro: e.livro.titulo,
            membro: e.membro.nome,
            dataEmprestimo: e.dataEmprestimo,
            dataDevolucao: e.dataDevolucao
        }));
        console.table(tabela);

        const indice = this.lerNumero("Informe o índice (linha) do empréstimo a devolver: ");

        if (this.emprestimosService.registrarDevolucao(indice)) {
            console.log("Devolução registrada com sucesso!");
        } else {
            console.log("Índice inválido!");
        }
        this.pausar();
    }

    private listarHistoricoEmprestimos(): void {
        console.clear();
        console.log("=== HISTÓRICO DE EMPRÉSTIMOS ===");

        const emprestimos = this.emprestimosService.obterTodos();

        if (emprestimos.length === 0) {
            console.log("Nenhum empréstimo registrado.");
        } else {
            const tabela = emprestimos.map(e => ({
                livro: e.livro.titulo,
                membro: e.membro.nome,
                dataEmprestimo: e.dataEmprestimo,
                dataDevolucao: e.dataDevolucao,
                devolvido: e.devolvido ? "Sim" : "Não"
            }));
            console.table(tabela);
        }

        this.pausar();
    }
}

