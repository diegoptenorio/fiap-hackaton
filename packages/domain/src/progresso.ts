import { dataLocal, somarDias } from './datas';
import type { Execucao } from './execucao';
import {
  HABILIDADE_DA_CATEGORIA,
  progressoDaHabilidade,
  type Habilidade,
  type ProgressoHabilidade,
} from './habilidade';
import { turnoDaTarefa, type Tarefa } from './tarefa';
import type { DiaDaSemana, Id } from './tipos';

/**
 * "Meu progresso" (RN-14): habilidades (RN-33), conquistas (RN-34) e a semana.
 * Tudo calculado a partir das execuções, sem guardar estado extra. Nada aqui tira pontos (RN-35).
 */

const ORDEM_DAS_HABILIDADES: Habilidade[] = ['autocuidado', 'organizacao', 'estudos', 'colaboracao'];

const feita = (e: Execucao) => e.status !== 'pendente';

/** Cada tarefa confirmada vale 1 de experiência na habilidade da sua categoria (RN-33). */
export function experienciaPorHabilidade(execucoes: Execucao[], tarefas: Map<Id, Tarefa>): Record<Habilidade, number> {
  const xp: Record<Habilidade, number> = { autocuidado: 0, organizacao: 0, estudos: 0, colaboracao: 0 };
  for (const e of execucoes) {
    const t = tarefas.get(e.tarefaId);
    if (t && e.status === 'confirmada') xp[HABILIDADE_DA_CATEGORIA[t.categoria]] += 1;
  }
  return xp;
}

export function progressoDasHabilidades(
  execucoes: Execucao[],
  tarefas: Map<Id, Tarefa>,
): { habilidade: Habilidade; progresso: ProgressoHabilidade }[] {
  const xp = experienciaPorHabilidade(execucoes, tarefas);
  return ORDEM_DAS_HABILIDADES.map((h) => ({ habilidade: h, progresso: progressoDaHabilidade(xp[h]) }));
}

function porDia(execucoes: Execucao[]): Map<string, Execucao[]> {
  const m = new Map<string, Execucao[]>();
  for (const e of execucoes) m.set(e.data, [...(m.get(e.data) ?? []), e]);
  return m;
}

/** Dias (AAAA-MM-DD) em que todas as atividades registradas foram feitas (enviadas ou confirmadas). */
function diasCompletos(execucoes: Execucao[]): Set<string> {
  const s = new Set<string>();
  for (const [dia, lista] of porDia(execucoes)) if (lista.length > 0 && lista.every(feita)) s.add(dia);
  return s;
}

/** Maior sequência de dias seguidos em `dias`. */
function maiorSequencia(dias: Set<string>): number {
  let maior = 0;
  for (const d of dias) {
    const [a, m, dd] = d.split('-').map(Number) as [number, number, number];
    if (dias.has(dataLocal(somarDias(new Date(a, m - 1, dd), -1)))) continue; // não é início de sequência
    let n = 1;
    while (dias.has(dataLocal(somarDias(new Date(a, m - 1, dd), n)))) n++;
    maior = Math.max(maior, n);
  }
  return maior;
}

export type IdDaConquista = 'manhas' | 'sequencia' | 'estudos' | 'parceria';

export interface Conquista {
  id: IdDaConquista;
  titulo: string;
  descricao: string;
  icone: string;
  atual: number;
  meta: number;
  alcancada: boolean;
}

/**
 * Conquistas reconhecem constância e domínio, não volume (RN-34):
 * manhãs completas, dias seguidos completos, nível em Estudos e em Colaboração.
 */
export function conquistas(execucoes: Execucao[], tarefas: Map<Id, Tarefa>): Conquista[] {
  const manhas = [...porDia(execucoes)].filter(([, lista]) => {
    const daManha = lista.filter((e) => {
      const t = tarefas.get(e.tarefaId);
      return t && turnoDaTarefa(t) === 'manha';
    });
    return daManha.length > 0 && daManha.every(feita);
  }).length;
  const sequencia = maiorSequencia(diasCompletos(execucoes));
  const xp = experienciaPorHabilidade(execucoes, tarefas);
  const nivel = (h: Habilidade) => progressoDaHabilidade(xp[h]).nivel;

  const c = (
    id: IdDaConquista,
    titulo: string,
    descricao: string,
    icone: string,
    atual: number,
    meta: number,
  ): Conquista => ({
    id,
    titulo,
    descricao,
    icone,
    atual: Math.min(atual, meta),
    meta,
    alcancada: atual >= meta,
  });
  return [
    c('manhas', 'Manhãs em dia', '5 manhãs com tudo feito', '🌅', manhas, 5),
    c('sequencia', 'Constância', '3 dias seguidos com tudo feito', '🔥', sequencia, 3),
    c('estudos', 'Estudo firme', 'Chegar ao nível 3 em Estudos', '📚', nivel('estudos'), 3),
    c('parceria', 'Parceria', 'Chegar ao nível 2 em Colaboração em casa', '🤝', nivel('colaboracao'), 2),
  ];
}

export type SituacaoDoDia = 'completo' | 'parcial' | 'nada' | 'futuro';

export interface DiaDaSemanaNoProgresso {
  data: string;
  diaDaSemana: DiaDaSemana;
  situacao: SituacaoDoDia;
  hoje: boolean;
}

/** Semana atual, de segunda a domingo: dias completos, parciais, sem nada feito e futuros. */
export function semanaDoProgresso(execucoes: Execucao[], hoje: Date): DiaDaSemanaNoProgresso[] {
  const dias = porDia(execucoes);
  const deSegunda = (hoje.getDay() + 6) % 7;
  const segunda = somarDias(hoje, -deSegunda);
  const hojeStr = dataLocal(hoje);
  return Array.from({ length: 7 }, (_, i) => {
    const d = somarDias(segunda, i);
    const data = dataLocal(d);
    const lista = dias.get(data) ?? [];
    const situacao: SituacaoDoDia =
      data > hojeStr
        ? 'futuro'
        : lista.length > 0 && lista.every(feita)
          ? 'completo'
          : lista.some(feita)
            ? 'parcial'
            : 'nada';
    return { data, diaDaSemana: d.getDay() as DiaDaSemana, situacao, hoje: data === hojeStr };
  });
}
