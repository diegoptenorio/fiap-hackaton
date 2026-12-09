import {
  criarTarefa,
  dataLocal,
  novaExecucao,
  ocorreNoDia,
  somarDias,
  type Crianca,
  type DadosNovaTarefa,
  type Recompensa,
  type Responsavel,
  type Tarefa,
} from '@rumo/domain';
import { eventosSimuladosDaFiapSchool } from '@rumo/application';
import { estadoVazio, type EstadoEmMemoria } from './dependencias';

/** Família Souza do protótipo: Ana e Carlos, Bia (9) e Theo (14). Mesmos dados do seed do Supabase. */
export const FAMILIA_EXEMPLO = {
  id: '00000000-0000-4000-8000-000000000001',
  nome: 'Família Souza',
  criancas: [
    {
      id: '00000000-0000-4000-8000-0000000000b1',
      nome: 'Bia',
      cor: '#3456D9',
      nascimento: '2017-03-10',
      escola: 'FIAP School',
      turma: '5º ano B',
    },
    {
      id: '00000000-0000-4000-8000-0000000000b2',
      nome: 'Theo',
      cor: '#12805F',
      nascimento: '2012-08-22',
      escola: 'FIAP School',
      turma: '9º ano A',
    },
  ],
  responsaveis: [
    { id: '00000000-0000-4000-8000-0000000000a1', nome: 'Ana Souza', email: 'ana.souza@email.com' },
    { id: '00000000-0000-4000-8000-0000000000a2', nome: 'Carlos Souza', email: 'carlos.souza@email.com' },
  ],
} as const;

const F = FAMILIA_EXEMPLO.id;
const BIA = FAMILIA_EXEMPLO.criancas[0].id;
const THEO = FAMILIA_EXEMPLO.criancas[1].id;
const TODO_DIA = [0, 1, 2, 3, 4, 5, 6] as const;
const SEG_A_SEX = [1, 2, 3, 4, 5] as const;

const tarefasDaBia: DadosNovaTarefa[] = [
  {
    id: 'a0000000-0000-4000-8000-000000000001',
    familiaId: F,
    criancaId: BIA,
    titulo: 'Arrumar a cama',
    icone: '🛏️',
    categoria: 'organizacao',
    local: 'quarto',
    etapas: [],
    recorrencia: [...TODO_DIA],
    horario: { tipo: 'turno', turno: 'manha' },
    nivelConfirmacao: 'automatica',
    pontos: 5,
    duracaoMinutos: 5,
  },
  {
    id: 'a0000000-0000-4000-8000-000000000002',
    familiaId: F,
    criancaId: BIA,
    titulo: 'Escovar os dentes',
    icone: '🪥',
    categoria: 'autocuidado',
    local: 'banheiro',
    etapas: ['Pegar escova e pasta', 'Escovar os dentes de cima', 'Escovar os dentes de baixo', 'Enxaguar'],
    recorrencia: [...TODO_DIA],
    horario: { tipo: 'turno', turno: 'manha' },
    nivelConfirmacao: 'responsavel',
    pontos: 10,
    duracaoMinutos: 3,
  },
  {
    id: 'a0000000-0000-4000-8000-000000000003',
    familiaId: F,
    criancaId: BIA,
    titulo: 'Lição de casa',
    icone: '📚',
    categoria: 'estudos',
    local: 'sala',
    etapas: ['Separar o material', 'Fazer os exercícios'],
    recorrencia: [...SEG_A_SEX],
    horario: { tipo: 'hora', hora: '16:00' },
    nivelConfirmacao: 'foto',
    pontos: 20,
    duracaoMinutos: 30,
  },
  {
    id: 'a0000000-0000-4000-8000-000000000004',
    familiaId: F,
    criancaId: BIA,
    titulo: 'Leitura',
    icone: '📖',
    categoria: 'estudos',
    local: 'sala',
    etapas: [],
    recorrencia: [1, 3, 5],
    horario: { tipo: 'hora', hora: '17:30' },
    nivelConfirmacao: 'responsavel',
    pontos: 15,
    duracaoMinutos: 15,
    euEscolho: { modo: 'opcoes', opcoes: ['Contos de dinossauros', 'Revista de ciências', 'Aventura na floresta'] },
  },
  {
    id: 'a0000000-0000-4000-8000-000000000005',
    familiaId: F,
    criancaId: BIA,
    titulo: 'Lavar a louça do lanche',
    icone: '🍽️',
    categoria: 'casa',
    local: 'cozinha',
    etapas: [],
    recorrencia: [...SEG_A_SEX],
    horario: { tipo: 'turno', turno: 'tarde' },
    nivelConfirmacao: 'responsavel',
    pontos: 10,
    duracaoMinutos: 10,
  },
  {
    id: 'a0000000-0000-4000-8000-000000000006',
    familiaId: F,
    criancaId: BIA,
    titulo: 'Guardar as compras',
    icone: '🛒',
    categoria: 'casa',
    local: 'cozinha',
    etapas: [],
    recorrencia: [3],
    horario: { tipo: 'turno', turno: 'tarde' },
    nivelConfirmacao: 'responsavel',
    pontos: 10,
    duracaoMinutos: 10,
  },
  {
    id: 'a0000000-0000-4000-8000-000000000007',
    familiaId: F,
    criancaId: BIA,
    titulo: 'Ajudar no jantar',
    icone: '🥕',
    categoria: 'casa',
    local: 'cozinha',
    etapas: [],
    recorrencia: [...TODO_DIA],
    horario: { tipo: 'hora', hora: '17:45' },
    nivelConfirmacao: 'responsavel',
    pontos: 15,
    duracaoMinutos: 20,
  },
  {
    id: 'a0000000-0000-4000-8000-000000000008',
    familiaId: F,
    criancaId: BIA,
    titulo: 'Regar as plantas',
    icone: '🪴',
    categoria: 'casa',
    local: 'fora',
    etapas: [],
    recorrencia: [2, 4],
    horario: { tipo: 'hora', hora: '17:00' },
    nivelConfirmacao: 'automatica',
    pontos: 5,
    duracaoMinutos: 5,
  },
  {
    id: 'a0000000-0000-4000-8000-000000000009',
    familiaId: F,
    criancaId: BIA,
    titulo: 'Tomar banho',
    icone: '🚿',
    categoria: 'autocuidado',
    local: 'banheiro',
    etapas: [],
    recorrencia: [...TODO_DIA],
    horario: { tipo: 'turno', turno: 'noite' },
    nivelConfirmacao: 'responsavel',
    pontos: 10,
    duracaoMinutos: 15,
  },
];

const tarefasDoTheo: DadosNovaTarefa[] = [
  {
    id: 'a0000000-0000-4000-8000-000000000101',
    familiaId: F,
    criancaId: THEO,
    titulo: 'Arrumar o quarto',
    icone: '🧹',
    categoria: 'organizacao',
    local: 'quarto',
    etapas: [],
    recorrencia: [...TODO_DIA],
    horario: { tipo: 'turno', turno: 'manha' },
    nivelConfirmacao: 'responsavel',
    pontos: 10,
    duracaoMinutos: 15,
  },
  {
    id: 'a0000000-0000-4000-8000-000000000102',
    familiaId: F,
    criancaId: THEO,
    titulo: 'Estudar para a prova',
    icone: '📝',
    categoria: 'estudos',
    local: 'quarto',
    etapas: ['Revisar o caderno', 'Fazer os exercícios do livro', 'Anotar as dúvidas'],
    recorrencia: [...SEG_A_SEX],
    horario: { tipo: 'hora', hora: '15:00' },
    nivelConfirmacao: 'responsavel',
    pontos: 25,
    duracaoMinutos: 40,
  },
  {
    id: 'a0000000-0000-4000-8000-000000000103',
    familiaId: F,
    criancaId: THEO,
    titulo: 'Varrer a varanda',
    icone: '🧹',
    categoria: 'casa',
    local: 'fora',
    etapas: [],
    recorrencia: [1, 3, 5],
    horario: { tipo: 'turno', turno: 'tarde' },
    nivelConfirmacao: 'foto',
    pontos: 15,
    duracaoMinutos: 10,
  },
  {
    id: 'a0000000-0000-4000-8000-000000000104',
    familiaId: F,
    criancaId: THEO,
    titulo: 'Pôr a mesa',
    icone: '🍽️',
    categoria: 'casa',
    local: 'cozinha',
    etapas: [],
    recorrencia: [...TODO_DIA],
    horario: { tipo: 'hora', hora: '19:00' },
    nivelConfirmacao: 'automatica',
    pontos: 5,
    duracaoMinutos: 5,
  },
];

const recompensas: Recompensa[] = [
  {
    id: 'b0000000-0000-4000-8000-000000000001',
    familiaId: F,
    titulo: 'Escolher o filme de sexta',
    icone: '🎬',
    custo: 50,
    ativa: true,
  },
  {
    id: 'b0000000-0000-4000-8000-000000000002',
    familiaId: F,
    titulo: 'Pizza em família',
    icone: '🍕',
    custo: 80,
    ativa: true,
  },
  {
    id: 'b0000000-0000-4000-8000-000000000003',
    familiaId: F,
    titulo: '1h extra de videogame',
    icone: '🎮',
    custo: 120,
    ativa: true,
  },
  {
    id: 'b0000000-0000-4000-8000-000000000004',
    familiaId: F,
    titulo: 'Passeio no parque',
    icone: '🌳',
    custo: 150,
    ativa: true,
  },
  {
    id: 'b0000000-0000-4000-8000-000000000005',
    familiaId: F,
    titulo: 'Acampar na sala',
    icone: '⛺',
    custo: 270,
    ativa: false,
  },
];

export const CRIANCAS_EXEMPLO: Crianca[] = FAMILIA_EXEMPLO.criancas.map((c) => ({ ...c, familiaId: F }));
export const RESPONSAVEIS_EXEMPLO: Responsavel[] = FAMILIA_EXEMPLO.responsaveis.map((r) => ({ ...r, familiaId: F }));

/**
 * Histórico dos últimos 13 dias, para o Progresso não começar vazio (RN-14):
 * quase tudo feito e confirmado, com alguns dias incompletos (sem punição, só não conta).
 */
const DIAS_DE_HISTORICO = 13;
const NAO_FEITAS: Record<string, Record<number, string[] | 'tudo'>> = {
  [BIA]: { 6: ['Lição de casa'], 9: ['Tomar banho', 'Regar as plantas'], 11: ['Arrumar a cama'] },
  [THEO]: { 2: ['Varrer a varanda'], 5: ['Estudar para a prova'], 8: 'tudo' },
};

function historico(e: EstadoEmMemoria, tarefas: Tarefa[], hoje: Date): void {
  let n = 0;
  for (let dias = 1; dias <= DIAS_DE_HISTORICO; dias++) {
    const dia = somarDias(hoje, -dias);
    const data = dataLocal(dia);
    for (const t of tarefas.filter((x) => ocorreNoDia(x, dia))) {
      const pular = NAO_FEITAS[t.criancaId]?.[dias];
      const id = `c0000000-0000-4000-8000-${String(++n).padStart(12, '0')}`;
      const ex = novaExecucao(id, t, data);
      if (pular === 'tudo' || pular?.includes(t.titulo)) {
        e.execucoes.set(id, ex);
        continue;
      }
      const quando = new Date(dia);
      quando.setHours(20, 0, 0, 0);
      e.execucoes.set(id, {
        ...ex,
        status: 'confirmada',
        etapasConcluidas: t.etapas.length,
        concluidaEm: quando.toISOString(),
        confirmadaEm: quando.toISOString(),
        confirmadaPor: t.nivelConfirmacao === 'automatica' ? 'automatica' : RESPONSAVEIS_EXEMPLO[0]!.id,
      });
    }
  }
}

/** Estado inicial do app (Fases 1 e 2). `hoje` posiciona o histórico antes do dia atual. */
export function estadoDeExemplo(hoje: Date = new Date()): EstadoEmMemoria {
  const e = estadoVazio();
  for (const c of CRIANCAS_EXEMPLO) e.criancas.set(c.id, c);
  const tarefas = [...tarefasDaBia, ...tarefasDoTheo].map((t) => criarTarefa(t));
  for (const t of tarefas) e.tarefas.set(t.id, t);
  for (const r of recompensas) e.recompensas.set(r.id, r);
  historico(e, tarefas, hoje);
  for (const r of RESPONSAVEIS_EXEMPLO) e.responsaveis.set(r.id, r);
  // Histórico (RN-24): quem confirmou as tarefas dos últimos 2 dias
  const nomes = new Map(tarefas.map((t) => [t.id, t.titulo]));
  [...e.execucoes.values()]
    .filter(
      (x) => x.status === 'confirmada' && x.confirmadaPor !== 'automatica' && x.data >= dataLocal(somarDias(hoje, -2)),
    )
    .forEach((x, i) => {
      const quando = new Date(x.confirmadaEm!);
      quando.setMinutes(quando.getMinutes() - i * 7);
      e.historico.push({
        familiaId: F,
        responsavelId: RESPONSAVEIS_EXEMPLO[i % 2]!.id,
        acao: 'aprovou_tarefa',
        alvoId: x.id,
        descricao: nomes.get(x.tarefaId) ?? 'Tarefa',
        em: quando.toISOString(),
      });
    });
  // Agenda já sincronizada com a FIAP School (simulada, RN-26)
  for (const ev of eventosSimuladosDaFiapSchool(CRIANCAS_EXEMPLO, hoje)) e.eventos.set(ev.id, ev);

  e.carteiras.set(BIA, { criancaId: BIA, disponivel: 240, reservado: 0 });
  // Theo pediu "Pizza em família" ontem: os 80 pontos estão reservados, esperando um responsável (RN-36)
  const pizza = recompensas.find((r) => r.titulo === 'Pizza em família')!;
  const ontem = somarDias(hoje, -1);
  ontem.setHours(19, 30, 0, 0);
  e.trocas.set('d0000000-0000-4000-8000-000000000001', {
    id: 'd0000000-0000-4000-8000-000000000001',
    criancaId: THEO,
    recompensaId: pizza.id,
    custo: pizza.custo,
    status: 'aguardando',
    pedidaEm: ontem.toISOString(),
  });
  e.carteiras.set(THEO, { criancaId: THEO, disponivel: 180 - pizza.custo, reservado: pizza.custo });
  return e;
}
