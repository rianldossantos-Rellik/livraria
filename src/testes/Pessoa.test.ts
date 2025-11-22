import { Pessoa } from '../Pessoa';

describe('Classe Pessoa', () => {
    let pessoa: Pessoa;

    beforeEach(() => {
        pessoa = new Pessoa();
    });

    test('deve criar uma pessoa com valores padrão', () => {
        expect(pessoa.nome).toBe('');
        expect(pessoa.matricula).toBe('');
    });

    test('deve criar uma pessoa com valores específicos', () => {
        const pessoaCompleta = new Pessoa('João Silva', '12345');
        expect(pessoaCompleta.nome).toBe('João Silva');
        expect(pessoaCompleta.matricula).toBe('12345');
    });

    test('deve permitir alterar o nome através do setter', () => {
        pessoa.nome = 'Maria Santos';
        expect(pessoa.nome).toBe('Maria Santos');
    });

    test('deve permitir alterar a matrícula através do setter', () => {
        pessoa.matricula = '67890';
        expect(pessoa.matricula).toBe('67890');
    });

    test('deve retornar descrição formatada corretamente', () => {
        pessoa.nome = 'Pedro Costa';
        pessoa.matricula = '11111';
        const descricao = pessoa.getDescricao();
        expect(descricao).toBe('Pedro Costa (Matrícula: 11111)');
    });

    test('deve manter encapsulamento - getters e setters funcionam corretamente', () => {
        pessoa.nome = 'Teste';
        // Verifica que o getter funciona
        expect(pessoa.nome).toBe('Teste');
        // Verifica que o setter funciona
        pessoa.nome = 'Novo Teste';
        expect(pessoa.nome).toBe('Novo Teste');
    });
});

