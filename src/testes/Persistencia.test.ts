import * as fs from 'fs';
import * as path from 'path';
import { Livro } from '../Livro';
import { Membro } from '../Membro';
import { Emprestimo } from '../Emprestimo';

describe('Persistência de Dados', () => {
    const testDataDir = path.join(__dirname, '..', '..', 'test-data');
    const testLivrosFile = path.join(testDataDir, 'test-livros.json');
    const testMembrosFile = path.join(testDataDir, 'test-membros.json');
    const testEmprestimosFile = path.join(testDataDir, 'test-emprestimos.json');

    // Funções auxiliares para testes (simulando as do Main.ts)
    function garantirPastaData(): void {
        if (!fs.existsSync(testDataDir)) {
            fs.mkdirSync(testDataDir, { recursive: true });
        }
    }

    function salvarJson(caminho: string, dados: any): void {
        garantirPastaData();
        fs.writeFileSync(caminho, JSON.stringify(dados, null, 2), { encoding: 'utf-8' });
    }

    function carregarJson<T>(caminho: string): T[] {
        if (!fs.existsSync(caminho)) {
            return [];
        }
        const conteudo = fs.readFileSync(caminho, { encoding: 'utf-8' });
        if (!conteudo) return [];
        return JSON.parse(conteudo) as T[];
    }

    function limparArquivosTeste(): void {
        if (fs.existsSync(testLivrosFile)) fs.unlinkSync(testLivrosFile);
        if (fs.existsSync(testMembrosFile)) fs.unlinkSync(testMembrosFile);
        if (fs.existsSync(testEmprestimosFile)) fs.unlinkSync(testEmprestimosFile);
        if (fs.existsSync(testDataDir) && fs.readdirSync(testDataDir).length === 0) {
            fs.rmdirSync(testDataDir);
        }
    }

    beforeEach(() => {
        limparArquivosTeste();
    });

    afterAll(() => {
        limparArquivosTeste();
    });

    test('deve salvar e carregar livros corretamente', () => {
        const livros: Livro[] = [
            new Livro('Livro 1', 'Autor 1', 'ISBN1', 2020),
            new Livro('Livro 2', 'Autor 2', 'ISBN2', 2021)
        ];

        const dadosParaSalvar = livros.map(l => ({
            titulo: l.titulo,
            autor: l.autor,
            isbn: l.isbn,
            anoPublicacao: l.anoPublicacao
        }));

        salvarJson(testLivrosFile, dadosParaSalvar);

        expect(fs.existsSync(testLivrosFile)).toBe(true);

        const dadosCarregados = carregarJson<any>(testLivrosFile);
        expect(dadosCarregados.length).toBe(2);
        expect(dadosCarregados[0].titulo).toBe('Livro 1');
        expect(dadosCarregados[1].titulo).toBe('Livro 2');
    });

    test('deve salvar e carregar membros corretamente', () => {
        const membros: Membro[] = [
            new Membro('Membro 1', 'M001', 'Endereço 1', '11111-1111'),
            new Membro('Membro 2', 'M002', 'Endereço 2', '22222-2222')
        ];

        const dadosParaSalvar = membros.map(m => ({
            nome: m.nome,
            matricula: m.matricula,
            endereco: m.endereco,
            telefone: m.telefone
        }));

        salvarJson(testMembrosFile, dadosParaSalvar);

        expect(fs.existsSync(testMembrosFile)).toBe(true);

        const dadosCarregados = carregarJson<any>(testMembrosFile);
        expect(dadosCarregados.length).toBe(2);
        expect(dadosCarregados[0].nome).toBe('Membro 1');
        expect(dadosCarregados[1].nome).toBe('Membro 2');
    });

    test('deve salvar e carregar empréstimos corretamente', () => {
        const livro = new Livro('Livro Teste', 'Autor Teste', 'ISBN123', 2020);
        const membro = new Membro('Membro Teste', 'M001', 'Endereço', '11111-1111');
        
        const emprestimos: Emprestimo[] = [
            new Emprestimo(livro, membro, '01/01/2024', '15/01/2024', false),
            new Emprestimo(livro, membro, '02/01/2024', '16/01/2024', true)
        ];

        const dadosParaSalvar = emprestimos.map(e => ({
            livro: {
                titulo: e.livro.titulo,
                autor: e.livro.autor,
                isbn: e.livro.isbn,
                anoPublicacao: e.livro.anoPublicacao
            },
            membro: {
                nome: e.membro.nome,
                matricula: e.membro.matricula,
                endereco: e.membro.endereco,
                telefone: e.membro.telefone
            },
            dataEmprestimo: e.dataEmprestimo,
            dataDevolucao: e.dataDevolucao,
            devolvido: e.devolvido
        }));

        salvarJson(testEmprestimosFile, dadosParaSalvar);

        expect(fs.existsSync(testEmprestimosFile)).toBe(true);

        const dadosCarregados = carregarJson<any>(testEmprestimosFile);
        expect(dadosCarregados.length).toBe(2);
        expect(dadosCarregados[0].devolvido).toBe(false);
        expect(dadosCarregados[1].devolvido).toBe(true);
    });

    test('deve retornar array vazio quando arquivo não existe', () => {
        const dados = carregarJson<any>(testLivrosFile);
        expect(dados).toEqual([]);
    });

    test('deve criar pasta de dados se não existir', () => {
        if (fs.existsSync(testDataDir)) {
            fs.rmdirSync(testDataDir);
        }
        
        salvarJson(testLivrosFile, []);
        
        expect(fs.existsSync(testDataDir)).toBe(true);
    });

    test('deve atualizar arquivo quando dados são modificados', () => {
        const livros: Livro[] = [new Livro('Livro 1', 'Autor 1', 'ISBN1', 2020)];
        
        const dadosParaSalvar = livros.map(l => ({
            titulo: l.titulo,
            autor: l.autor,
            isbn: l.isbn,
            anoPublicacao: l.anoPublicacao
        }));

        salvarJson(testLivrosFile, dadosParaSalvar);
        
        let dadosCarregados = carregarJson<any>(testLivrosFile);
        expect(dadosCarregados.length).toBe(1);

        // Adiciona mais um livro
        livros.push(new Livro('Livro 2', 'Autor 2', 'ISBN2', 2021));
        const novosDados = livros.map(l => ({
            titulo: l.titulo,
            autor: l.autor,
            isbn: l.isbn,
            anoPublicacao: l.anoPublicacao
        }));
        
        salvarJson(testLivrosFile, novosDados);
        
        dadosCarregados = carregarJson<any>(testLivrosFile);
        expect(dadosCarregados.length).toBe(2);
    });
});

