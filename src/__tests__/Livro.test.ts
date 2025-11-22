import { Livro } from '../Livro';

describe('Classe Livro', () => {
    let livro: Livro;

    beforeEach(() => {
        livro = new Livro();
    });

    test('deve criar um livro com valores padrão', () => {
        expect(livro.titulo).toBe('');
        expect(livro.autor).toBe('');
        expect(livro.isbn).toBe('');
        expect(livro.anoPublicacao).toBe(0);
    });

    test('deve criar um livro com valores específicos', () => {
        const livroCompleto = new Livro(
            'Dom Quixote',
            'Miguel de Cervantes',
            '9786580210626',
            1605
        );
        expect(livroCompleto.titulo).toBe('Dom Quixote');
        expect(livroCompleto.autor).toBe('Miguel de Cervantes');
        expect(livroCompleto.isbn).toBe('9786580210626');
        expect(livroCompleto.anoPublicacao).toBe(1605);
    });

    test('deve permitir alterar título através do setter', () => {
        livro.titulo = 'Novo Título';
        expect(livro.titulo).toBe('Novo Título');
    });

    test('deve permitir alterar autor através do setter', () => {
        livro.autor = 'Novo Autor';
        expect(livro.autor).toBe('Novo Autor');
    });

    test('deve permitir alterar ISBN através do setter', () => {
        livro.isbn = '1234567890';
        expect(livro.isbn).toBe('1234567890');
    });

    test('deve permitir alterar ano de publicação através do setter', () => {
        livro.anoPublicacao = 2020;
        expect(livro.anoPublicacao).toBe(2020);
    });

    test('deve criar um livro usando o método criarLivro', () => {
        const novoLivro = livro.criarLivro(
            'O Pequeno Príncipe',
            'Antoine de Saint-Exupéry',
            '9788535910119',
            1943
        );
        expect(novoLivro).toBeInstanceOf(Livro);
        expect(novoLivro.titulo).toBe('O Pequeno Príncipe');
        expect(novoLivro.autor).toBe('Antoine de Saint-Exupéry');
        expect(novoLivro.isbn).toBe('9788535910119');
        expect(novoLivro.anoPublicacao).toBe(1943);
    });

    test('deve manter encapsulamento - getters e setters funcionam corretamente', () => {
        livro.titulo = 'Teste';
        expect(livro.titulo).toBe('Teste');
        // Verifica que o setter funciona
        livro.titulo = 'Novo Teste';
        expect(livro.titulo).toBe('Novo Teste');
    });
});

