import { ErroDeDominio } from './erros';
import type { Id } from './tipos';

/**
 * Saldo de pontos da criança.
 * - `disponivel`: pode ser trocado na loja.
 * - `reservado`: separado por um pedido de troca aguardando o responsável (RN-36).
 * Não existe operação de "tirar pontos" como punição (RN-35): pontos só saem por troca.
 */
export interface Carteira {
  criancaId: Id;
  disponivel: number;
  reservado: number;
}

export function carteiraVazia(criancaId: Id): Carteira {
  return { criancaId, disponivel: 0, reservado: 0 };
}

function validarValor(valor: number): void {
  if (!Number.isInteger(valor) || valor <= 0) {
    throw new ErroDeDominio('VALOR_INVALIDO', 'O valor precisa ser um inteiro positivo.');
  }
}

/** Credita pontos de uma tarefa confirmada (RN-31). */
export function creditar(c: Carteira, valor: number): Carteira {
  if (valor === 0) return c;
  validarValor(valor);
  return { ...c, disponivel: c.disponivel + valor };
}

/** Reserva pontos para um pedido de troca. O saldo nunca fica negativo (RN-32). */
export function reservar(c: Carteira, valor: number): Carteira {
  validarValor(valor);
  if (valor > c.disponivel) {
    throw new ErroDeDominio('SALDO_INSUFICIENTE', `Faltam ${valor - c.disponivel} pontos.`);
  }
  return { ...c, disponivel: c.disponivel - valor, reservado: c.reservado + valor };
}

/** Troca aprovada: os pontos reservados são consumidos. */
export function consumirReserva(c: Carteira, valor: number): Carteira {
  validarValor(valor);
  if (valor > c.reservado) throw new ErroDeDominio('VALOR_INVALIDO', 'Reserva menor que o valor.');
  return { ...c, reservado: c.reservado - valor };
}

/** Troca recusada: os pontos voltam para o saldo disponível (RN-36). */
export function liberarReserva(c: Carteira, valor: number): Carteira {
  validarValor(valor);
  if (valor > c.reservado) throw new ErroDeDominio('VALOR_INVALIDO', 'Reserva menor que o valor.');
  return { ...c, disponivel: c.disponivel + valor, reservado: c.reservado - valor };
}

/** Quanto falta para conseguir trocar algo que custa `custo`. */
export function faltaPara(c: Carteira, custo: number): number {
  return Math.max(0, custo - c.disponivel);
}

/**
 * Estorno ao desfazer uma aprovação feita por engano (RN-21).
 * Não é punição: só desfaz um crédito recente e nunca deixa o saldo negativo.
 */
export function estornar(c: Carteira, valor: number): Carteira {
  validarValor(valor);
  if (valor > c.disponivel) {
    throw new ErroDeDominio('SALDO_INSUFICIENTE', 'Os pontos já foram usados; não dá para desfazer.');
  }
  return { ...c, disponivel: c.disponivel - valor };
}
