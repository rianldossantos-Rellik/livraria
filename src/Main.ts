import { CLI } from "./ui/CLI";

/**
 * Ponto de entrada principal do sistema de biblioteca.
 * Cria uma instância da interface CLI e inicia o menu principal.
 * 
 * @file Main.ts
 * @author Sistema de Biblioteca
 * @version 1.0.0
 */

// ----------------- Início do programa -----------------

const cli = new CLI();
cli.menuPrincipal();
