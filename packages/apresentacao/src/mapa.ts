import type { AtividadeDoDia, MarcadorDoMapa, TemaDoMapa, Turno } from '@rumo/domain';
import { cenarioDoMapa } from '@rumo/tokens';
import { NOME_DO_LOCAL, NOME_DO_STATUS } from './textos';

export interface MarcadorPosicionado {
  chave: string;
  marcador: MarcadorDoMapa;
  /** % da largura e da altura da imagem: ponta do marcador. */
  x: number;
  y: number;
  /** Texto curto abaixo do marcador. */
  rotulo: string;
  /** Texto completo para leitor de tela. */
  descricao: string;
}

function descreverAtividade(a: AtividadeDoDia): string {
  const hora = a.tarefa.horario.tipo === 'hora' ? `, às ${a.tarefa.horario.hora}` : '';
  return `${a.tarefa.titulo}, ${NOME_DO_LOCAL[a.tarefa.local]}${hora}, ${NOME_DO_STATUS[a.execucao.status]}`;
}

/**
 * Coloca os marcadores nas vagas de cada cômodo, na ilustração do tema e do turno atuais (RT-27). Cada cômodo tem até 2 vagas;
 * se houver mais atividades que vagas, o domínio já entrega um marcador agrupado (RN-10c).
 */
export function posicionarMarcadores(marcadores: MarcadorDoMapa[], tema: TemaDoMapa, turno: Turno): MarcadorPosicionado[] {
  const { vagas: vagasDoCenario } = cenarioDoMapa(tema, turno);
  const usadas = new Map<string, number>();
  return marcadores.map((m) => {
    const vagas = vagasDoCenario[m.local];
    const i = usadas.get(m.local) ?? 0;
    usadas.set(m.local, i + 1);
    const vaga = vagas[Math.min(i, vagas.length - 1)]!;
    if (m.tipo === 'grupo') {
      const prioritaria = m.contemPrioritaria ? ', inclui a atividade de agora' : '';
      return {
        chave: `grupo-${m.local}`,
        marcador: m,
        x: vaga.x,
        y: vaga.y,
        rotulo: `${m.atividades.length} tarefas`,
        descricao: `${NOME_DO_LOCAL[m.local]}: ${m.atividades.length} tarefas${prioritaria}. Toque para ver.`,
      };
    }
    return {
      chave: m.atividade.execucao.id,
      marcador: m,
      x: vaga.x,
      y: vaga.y,
      rotulo: m.atividade.tarefa.titulo,
      descricao: `${m.prioritaria ? 'Agora: ' : ''}${descreverAtividade(m.atividade)}`,
    };
  });
}
