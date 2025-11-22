import { Emprestimo } from '../Emprestimo';
import { Livro } from '../Livro';
import { Membro } from '../Membro';

describe('Classe Emprestimo', () => {
    let livro: Livro;
    let membro: Membro;
    let emprestimo: Emprestimo;

    beforeEach(() => {
        livro = new Livro('Dom Quixote', 'Miguel de Cervantes', '9786580210626', 1605);
        membro = new Membro('João Silva', 'M001', 'Rua A, 123', '(11) 98765-4321');
        emprestimo = new Emprestimo(
            livro,
            membro,
            '01/01/2024',
            '15/01/2024',
            false
        );
    });

    test('deve criar um empréstimo com valores específicos', () => {
        expect(emprestimo.livro).toBe(livro);
        expect(emprestimo.membro).toBe(membro);
        expect(emprestimo.dataEmprestimo).toBe('01/01/2024');
        expect(emprestimo.dataDevolucao).toBe('15/01/2024');
        expect(emprestimo.devolvido).toBe(false);
    });

    test('deve criar um empréstimo com devolvido padrão como false', () => {
        const novoEmprestimo = new Emprestimo(
            livro,
            membro,
            '01/01/2024',
            '15/01/2024'
        );
        expect(novoEmprestimo.devolvido).toBe(false);
    });

    test('deve permitir alterar data de empréstimo através do setter', () => {
        emprestimo.dataEmprestimo = '02/01/2024';
        expect(emprestimo.dataEmprestimo).toBe('02/01/2024');
    });

    test('deve permitir alterar data de devolução através do setter', () => {
        emprestimo.dataDevolucao = '20/01/2024';
        expect(emprestimo.dataDevolucao).toBe('20/01/2024');
    });

    test('deve permitir alterar livro através do setter', () => {
        const novoLivro = new Livro('Novo Livro', 'Novo Autor', '123', 2020);
        emprestimo.livro = novoLivro;
        expect(emprestimo.livro).toBe(novoLivro);
        expect(emprestimo.livro.titulo).toBe('Novo Livro');
    });

    test('deve permitir alterar membro através do setter', () => {
        const novoMembro = new Membro('Maria', 'M002', 'Rua B', '(11) 11111-2222');
        emprestimo.membro = novoMembro;
        expect(emprestimo.membro).toBe(novoMembro);
        expect(emprestimo.membro.nome).toBe('Maria');
    });

    test('deve registrar devolução corretamente', () => {
        expect(emprestimo.devolvido).toBe(false);
        emprestimo.registrarDevolucao();
        expect(emprestimo.devolvido).toBe(true);
    });

    test('deve manter encapsulamento - getters e setters funcionam corretamente', () => {
        expect(emprestimo.devolvido).toBe(false);
        // Verifica que o setter funciona
        emprestimo.devolvido = true;
        expect(emprestimo.devolvido).toBe(true);
    });

    test('deve permitir múltiplas operações de empréstimo', () => {
        const livro2 = new Livro('Livro 2', 'Autor 2', '456', 2021);
        const membro2 = new Membro('Pedro', 'M003', 'Rua C', '(11) 33333-4444');
        
        const emprestimo2 = new Emprestimo(livro2, membro2, '10/01/2024', '25/01/2024');
        
        expect(emprestimo2.livro.titulo).toBe('Livro 2');
        expect(emprestimo2.membro.nome).toBe('Pedro');
        expect(emprestimo2.devolvido).toBe(false);
        
        emprestimo2.registrarDevolucao();
        expect(emprestimo2.devolvido).toBe(true);
    });
});

