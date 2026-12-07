import { criarTarefa, type DadosNovaTarefa, type Tarefa } from '../src';

export function tarefa(parcial: Partial<DadosNovaTarefa> = {}): Tarefa {
  return criarTarefa({
    id: 't1',
    familiaId: 'f1',
    criancaId: 'bia',
    titulo: 'Escovar os dentes',
    icone: '🪥',
    categoria: 'autocuidado',
    local: 'banheiro',
    etapas: ['Pegar escova e pasta', 'Escovar em cima', 'Escovar embaixo', 'Enxaguar'],
    recorrencia: [0, 1, 2, 3, 4, 5, 6],
    horario: { tipo: 'turno', turno: 'manha' },
    nivelConfirmacao: 'responsavel',
    pontos: 10,
    ...parcial,
  });
}
