import { criarTarefa, type Crianca, type DadosNovaTarefa, type Recompensa, type Responsavel } from '@rumo/domain';
import { estadoVazio, type EstadoEmMemoria } from './dependencias';

/** Família Souza do protótipo: Ana e Carlos, Bia (9) e Theo (14). Mesmos dados do seed do Supabase. */
export const FAMILIA_EXEMPLO = {
  id: '00000000-0000-4000-8000-000000000001',
  nome: 'Família Souza',
  criancas: [
    { id: '00000000-0000-4000-8000-0000000000b1', nome: 'Bia', cor: '#3456D9' },
    { id: '00000000-0000-4000-8000-0000000000b2', nome: 'Theo', cor: '#12805F' },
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
  { id: 'a0000000-0000-4000-8000-000000000001', familiaId: F, criancaId: BIA, titulo: 'Arrumar a cama', icone: '🛏️', categoria: 'organizacao', local: 'quarto', etapas: [], recorrencia: [...TODO_DIA], horario: { tipo: 'turno', turno: 'manha' }, nivelConfirmacao: 'automatica', pontos: 5, duracaoMinutos: 5 },
  { id: 'a0000000-0000-4000-8000-000000000002', familiaId: F, criancaId: BIA, titulo: 'Escovar os dentes', icone: '🪥', categoria: 'autocuidado', local: 'banheiro', etapas: ['Pegar escova e pasta', 'Escovar os dentes de cima', 'Escovar os dentes de baixo', 'Enxaguar'], recorrencia: [...TODO_DIA], horario: { tipo: 'turno', turno: 'manha' }, nivelConfirmacao: 'responsavel', pontos: 10, duracaoMinutos: 3 },
  { id: 'a0000000-0000-4000-8000-000000000003', familiaId: F, criancaId: BIA, titulo: 'Lição de casa', icone: '📚', categoria: 'estudos', local: 'sala', etapas: ['Separar o material', 'Fazer os exercícios'], recorrencia: [...SEG_A_SEX], horario: { tipo: 'hora', hora: '16:00' }, nivelConfirmacao: 'foto', pontos: 20, duracaoMinutos: 30 },
  { id: 'a0000000-0000-4000-8000-000000000004', familiaId: F, criancaId: BIA, titulo: 'Leitura', icone: '📖', categoria: 'estudos', local: 'sala', etapas: [], recorrencia: [1, 3, 5], horario: { tipo: 'hora', hora: '17:30' }, nivelConfirmacao: 'responsavel', pontos: 15, duracaoMinutos: 15, euEscolho: { modo: 'opcoes', opcoes: ['Contos de dinossauros', 'Revista de ciências', 'Aventura na floresta'] } },
  { id: 'a0000000-0000-4000-8000-000000000005', familiaId: F, criancaId: BIA, titulo: 'Lavar a louça do lanche', icone: '🍽️', categoria: 'casa', local: 'cozinha', etapas: [], recorrencia: [...SEG_A_SEX], horario: { tipo: 'turno', turno: 'tarde' }, nivelConfirmacao: 'responsavel', pontos: 10, duracaoMinutos: 10 },
  { id: 'a0000000-0000-4000-8000-000000000006', familiaId: F, criancaId: BIA, titulo: 'Guardar as compras', icone: '🛒', categoria: 'casa', local: 'cozinha', etapas: [], recorrencia: [3], horario: { tipo: 'turno', turno: 'tarde' }, nivelConfirmacao: 'responsavel', pontos: 10, duracaoMinutos: 10 },
  { id: 'a0000000-0000-4000-8000-000000000007', familiaId: F, criancaId: BIA, titulo: 'Ajudar no jantar', icone: '🥕', categoria: 'casa', local: 'cozinha', etapas: [], recorrencia: [...TODO_DIA], horario: { tipo: 'hora', hora: '17:45' }, nivelConfirmacao: 'responsavel', pontos: 15, duracaoMinutos: 20 },
  { id: 'a0000000-0000-4000-8000-000000000008', familiaId: F, criancaId: BIA, titulo: 'Regar as plantas', icone: '🪴', categoria: 'casa', local: 'fora', etapas: [], recorrencia: [2, 4], horario: { tipo: 'hora', hora: '17:00' }, nivelConfirmacao: 'automatica', pontos: 5, duracaoMinutos: 5 },
  { id: 'a0000000-0000-4000-8000-000000000009', familiaId: F, criancaId: BIA, titulo: 'Tomar banho', icone: '🚿', categoria: 'autocuidado', local: 'banheiro', etapas: [], recorrencia: [...TODO_DIA], horario: { tipo: 'turno', turno: 'noite' }, nivelConfirmacao: 'responsavel', pontos: 10, duracaoMinutos: 15 },
];

const tarefasDoTheo: DadosNovaTarefa[] = [
  { id: 'a0000000-0000-4000-8000-000000000101', familiaId: F, criancaId: THEO, titulo: 'Arrumar o quarto', icone: '🧹', categoria: 'organizacao', local: 'quarto', etapas: [], recorrencia: [...TODO_DIA], horario: { tipo: 'turno', turno: 'manha' }, nivelConfirmacao: 'responsavel', pontos: 10, duracaoMinutos: 15 },
  { id: 'a0000000-0000-4000-8000-000000000102', familiaId: F, criancaId: THEO, titulo: 'Estudar para a prova', icone: '📝', categoria: 'estudos', local: 'quarto', etapas: ['Revisar o caderno', 'Fazer os exercícios do livro', 'Anotar as dúvidas'], recorrencia: [...SEG_A_SEX], horario: { tipo: 'hora', hora: '15:00' }, nivelConfirmacao: 'responsavel', pontos: 25, duracaoMinutos: 40 },
  { id: 'a0000000-0000-4000-8000-000000000103', familiaId: F, criancaId: THEO, titulo: 'Varrer a varanda', icone: '🧹', categoria: 'casa', local: 'fora', etapas: [], recorrencia: [1, 3, 5], horario: { tipo: 'turno', turno: 'tarde' }, nivelConfirmacao: 'foto', pontos: 15, duracaoMinutos: 10 },
  { id: 'a0000000-0000-4000-8000-000000000104', familiaId: F, criancaId: THEO, titulo: 'Pôr a mesa', icone: '🍽️', categoria: 'casa', local: 'cozinha', etapas: [], recorrencia: [...TODO_DIA], horario: { tipo: 'hora', hora: '19:00' }, nivelConfirmacao: 'automatica', pontos: 5, duracaoMinutos: 5 },
];

const recompensas: Recompensa[] = [
  { id: 'b0000000-0000-4000-8000-000000000001', familiaId: F, titulo: 'Escolher o filme de sexta', icone: '🎬', custo: 50, ativa: true },
  { id: 'b0000000-0000-4000-8000-000000000002', familiaId: F, titulo: 'Pizza em família', icone: '🍕', custo: 80, ativa: true },
  { id: 'b0000000-0000-4000-8000-000000000003', familiaId: F, titulo: '1h extra de videogame', icone: '🎮', custo: 120, ativa: true },
  { id: 'b0000000-0000-4000-8000-000000000004', familiaId: F, titulo: 'Passeio no parque', icone: '🌳', custo: 150, ativa: true },
  { id: 'b0000000-0000-4000-8000-000000000005', familiaId: F, titulo: 'Acampar na sala', icone: '⛺', custo: 270, ativa: false },
];

export const CRIANCAS_EXEMPLO: Crianca[] = FAMILIA_EXEMPLO.criancas.map((c) => ({ ...c, familiaId: F }));
export const RESPONSAVEIS_EXEMPLO: Responsavel[] = FAMILIA_EXEMPLO.responsaveis.map((r) => ({ ...r, familiaId: F }));

export function estadoDeExemplo(): EstadoEmMemoria {
  const e = estadoVazio();
  for (const c of CRIANCAS_EXEMPLO) e.criancas.set(c.id, c);
  for (const t of [...tarefasDaBia, ...tarefasDoTheo]) e.tarefas.set(t.id, criarTarefa(t));
  for (const r of recompensas) e.recompensas.set(r.id, r);
  e.carteiras.set(BIA, { criancaId: BIA, disponivel: 240, reservado: 0 });
  e.carteiras.set(THEO, { criancaId: THEO, disponivel: 180, reservado: 0 });
  return e;
}
