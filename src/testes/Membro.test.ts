import { Membro } from '../Membro';
import { Pessoa } from '../Pessoa';

describe('Classe Membro', () => {
    let membro: Membro;

    beforeEach(() => {
        membro = new Membro();
    });

    test('deve criar um membro com valores padrão', () => {
        expect(membro.nome).toBe('');
        expect(membro.matricula).toBe('');
        expect(membro.endereco).toBe('');
        expect(membro.telefone).toBe('');
    });

    test('deve criar um membro com valores específicos', () => {
        const membroCompleto = new Membro(
            'Ana Silva',
            'M001',
            'Rua das Flores, 123',
            '(11) 98765-4321'
        );
        expect(membroCompleto.nome).toBe('Ana Silva');
        expect(membroCompleto.matricula).toBe('M001');
        expect(membroCompleto.endereco).toBe('Rua das Flores, 123');
        expect(membroCompleto.telefone).toBe('(11) 98765-4321');
    });

    test('deve herdar de Pessoa', () => {
        expect(membro).toBeInstanceOf(Pessoa);
        expect(membro).toBeInstanceOf(Membro);
    });

    test('deve permitir alterar endereço através do setter', () => {
        membro.endereco = 'Nova Rua, 456';
        expect(membro.endereco).toBe('Nova Rua, 456');
    });

    test('deve permitir alterar telefone através do setter', () => {
        membro.telefone = '(11) 12345-6789';
        expect(membro.telefone).toBe('(11) 12345-6789');
    });

    test('deve sobrescrever o método getDescricao (polimorfismo)', () => {
        membro.nome = 'Carlos Santos';
        membro.matricula = 'M002';
        membro.telefone = '(11) 99999-8888';
        
        const descricao = membro.getDescricao();
        expect(descricao).toBe('Carlos Santos - Matrícula: M002 - Tel: (11) 99999-8888');
        expect(descricao).not.toBe('Carlos Santos (Matrícula: M002)'); // Verifica que foi sobrescrito
    });

    test('deve criar um membro usando o método criarMembro', () => {
        const novoMembro = membro.criarMembro(
            'Paula Costa',
            'M003',
            'Av. Principal, 789',
            '(11) 88888-7777'
        );
        expect(novoMembro).toBeInstanceOf(Membro);
        expect(novoMembro).toBeInstanceOf(Pessoa);
        expect(novoMembro.nome).toBe('Paula Costa');
        expect(novoMembro.matricula).toBe('M003');
        expect(novoMembro.endereco).toBe('Av. Principal, 789');
        expect(novoMembro.telefone).toBe('(11) 88888-7777');
    });

    test('deve manter encapsulamento - getters e setters funcionam corretamente', () => {
        membro.endereco = 'Teste';
        expect(membro.endereco).toBe('Teste');
        // Verifica que o setter funciona
        membro.endereco = 'Novo Teste';
        expect(membro.endereco).toBe('Novo Teste');
    });
});

