import { duracaoDaTarefa, DURACAO_MAXIMA_MINUTOS, DURACAO_PADRAO_MINUTOS } from '@rumo/domain';
import type { Categoria, DadosNovaTarefa, DiaDaSemana, EuEscolho, Local, NivelConfirmacao, Tarefa, Turno } from '@rumo/domain';
import { ICONES_DE_TAREFA } from './textos';

/** Estado do formulário de tarefa, igual na web e no mobile (RN-22). */
export interface FormularioDeTarefa {
  titulo: string;
  icone: string;
  criancaId: string;
  categoria: Categoria;
  local: Local;
  etapas: string[];
  recorrencia: DiaDaSemana[];
  quando: Turno | 'hora';
  hora: string;
  nivelConfirmacao: NivelConfirmacao;
  pontos: number;
  /** Tempo estimado em minutos (RN-11). */
  duracao: number;
  euEscolho: 'nao' | 'ordem' | 'opcoes';
  opcoes: [string, string, string];
}

export function formularioVazio(criancaId: string): FormularioDeTarefa {
  return {
    titulo: '',
    icone: ICONES_DE_TAREFA[0]!,
    criancaId,
    categoria: 'organizacao',
    local: 'quarto',
    etapas: [],
    recorrencia: [1, 2, 3, 4, 5],
    quando: 'tarde',
    hora: '16:00',
    nivelConfirmacao: 'responsavel',
    pontos: 10,
    duracao: DURACAO_PADRAO_MINUTOS,
    euEscolho: 'nao',
    opcoes: ['', '', ''],
  };
}

export function formularioDaTarefa(tarefa: Tarefa): FormularioDeTarefa {
  return {
    titulo: tarefa.titulo,
    icone: tarefa.icone,
    criancaId: tarefa.criancaId,
    categoria: tarefa.categoria,
    local: tarefa.local,
    etapas: [...tarefa.etapas],
    recorrencia: [...tarefa.recorrencia],
    quando: tarefa.horario.tipo === 'hora' ? 'hora' : tarefa.horario.turno,
    hora: tarefa.horario.tipo === 'hora' ? tarefa.horario.hora : '16:00',
    nivelConfirmacao: tarefa.nivelConfirmacao,
    pontos: tarefa.pontos,
    duracao: duracaoDaTarefa(tarefa),
    euEscolho: tarefa.euEscolho?.modo ?? 'nao',
    opcoes: tarefa.euEscolho?.modo === 'opcoes' ? [...tarefa.euEscolho.opcoes] : ['', '', ''],
  };
}

/** Converte o formulário nos dados que o caso de uso salvarTarefa valida. */
export function dadosDoFormulario(f: FormularioDeTarefa, ids: { id: string; familiaId: string }): DadosNovaTarefa {
  const euEscolho: EuEscolho | undefined =
    f.euEscolho === 'ordem' ? { modo: 'ordem' } : f.euEscolho === 'opcoes' ? { modo: 'opcoes', opcoes: f.opcoes } : undefined;
  return {
    id: ids.id,
    familiaId: ids.familiaId,
    criancaId: f.criancaId,
    titulo: f.titulo,
    icone: f.icone,
    categoria: f.categoria,
    local: f.local,
    etapas: f.etapas,
    recorrencia: f.recorrencia,
    horario: f.quando === 'hora' ? { tipo: 'hora', hora: f.hora } : { tipo: 'turno', turno: f.quando },
    nivelConfirmacao: f.nivelConfirmacao,
    pontos: f.pontos,
    duracaoMinutos: f.duracao,
    ...(euEscolho ? { euEscolho } : {}),
  };
}

/** Botões − e + do tempo estimado: de 1 em 1 até 10 minutos, depois de 5 em 5 (RN-11). */
export function ajustarDuracao(minutos: number, direcao: 1 | -1): number {
  const passo = (direcao > 0 ? minutos >= 10 : minutos > 10) ? 5 : 1;
  return Math.min(DURACAO_MAXIMA_MINUTOS, Math.max(1, minutos + direcao * passo));
}

export function alternarDia(recorrencia: DiaDaSemana[], dia: DiaDaSemana): DiaDaSemana[] {
  return recorrencia.includes(dia) ? recorrencia.filter((d) => d !== dia) : [...recorrencia, dia].sort();
}
