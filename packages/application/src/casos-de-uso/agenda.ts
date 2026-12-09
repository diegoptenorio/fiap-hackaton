import {
  criarEventoEscolar,
  dataLocal,
  proximosEventos,
  somarDias,
  type Crianca,
  type EventoEscolar,
  type TipoDeEventoEscolar,
} from '@rumo/domain';
import type { Dependencias } from '../portas';

export interface EventoComCrianca {
  evento: EventoEscolar;
  crianca: Crianca;
}

/** Próximos eventos da escola de toda a família, com a criança de cada um (RN-26). */
export function listarAgenda(d: Pick<Dependencias, 'eventos' | 'criancas' | 'relogio'>) {
  return async (familiaId: string, limite = Infinity): Promise<EventoComCrianca[]> => {
    const [eventos, criancas] = await Promise.all([d.eventos.daFamilia(familiaId), d.criancas.daFamilia(familiaId)]);
    const porId = new Map(criancas.map((c) => [c.id, c]));
    return proximosEventos(eventos, dataLocal(d.relogio.agora()), limite)
      .filter((e) => porId.has(e.criancaId))
      .map((evento) => ({ evento, crianca: porId.get(evento.criancaId)! }));
  };
}

/** Cadastro manual de prova, entrega, evento ou ação (RN-26). Fica no histórico (RN-24). */
export function salvarEventoEscolar(d: Pick<Dependencias, 'eventos' | 'historico' | 'relogio'>) {
  return async (dados: EventoEscolar, responsavelId: string): Promise<EventoEscolar> => {
    const evento = criarEventoEscolar(dados);
    await d.eventos.salvar(evento);
    await d.historico.registrar({
      familiaId: evento.familiaId,
      responsavelId,
      acao: 'salvou_evento',
      alvoId: evento.id,
      descricao: evento.titulo,
      em: d.relogio.agora().toISOString(),
    });
    return evento;
  };
}

export function removerEventoEscolar(d: Pick<Dependencias, 'eventos' | 'historico' | 'relogio'>) {
  return async (evento: EventoEscolar, responsavelId: string): Promise<void> => {
    await d.eventos.remover(evento.id);
    await d.historico.registrar({
      familiaId: evento.familiaId,
      responsavelId,
      acao: 'removeu_evento',
      alvoId: evento.id,
      descricao: evento.titulo,
      em: d.relogio.agora().toISOString(),
    });
  };
}

type Modelo = { tipo: TipoDeEventoEscolar; titulo: string; detalhe: string; dias: number; hora?: string };
const MODELOS: Modelo[][] = [
  [
    { tipo: 'entrega', titulo: 'Trabalho de ciências', detalhe: 'Maquete do sistema solar', dias: 1 },
    { tipo: 'prova', titulo: 'Prova de inglês', detalhe: 'Unidades 3 e 4', dias: 2, hora: '08:00' },
  ],
  [
    { tipo: 'acao', titulo: 'Excursão ao museu', detalhe: 'Assinar a autorização até quinta', dias: 2 },
    { tipo: 'evento', titulo: 'Mostra cultural', detalhe: 'Apresentação da turma', dias: 5, hora: '19:00' },
  ],
];

/**
 * Agenda da FIAP School, simulada (RN-26): gera provas, entregas e eventos a partir de hoje.
 * Ids estáveis por criança e modelo: sincronizar de novo atualiza em vez de duplicar.
 */
export function eventosSimuladosDaFiapSchool(criancas: Crianca[], hoje: Date): EventoEscolar[] {
  return criancas.flatMap((c, i) =>
    MODELOS[i % MODELOS.length]!.map((m, j) => ({
      id: `e0000000-0000-4000-8000-${String(i).padStart(6, '0')}${String(j).padStart(6, '0')}`,
      familiaId: c.familiaId,
      criancaId: c.id,
      tipo: m.tipo,
      titulo: m.titulo,
      detalhe: m.detalhe,
      data: dataLocal(somarDias(hoje, m.dias)),
      ...(m.hora ? { hora: m.hora } : {}),
      origem: 'fiap_school' as const,
    })),
  );
}

/** "Sincronizar com a FIAP School" (simulado): grava os eventos e devolve quantos vieram. */
export function sincronizarFiapSchool(d: Pick<Dependencias, 'eventos' | 'criancas' | 'relogio'>) {
  return async (familiaId: string): Promise<{ quantidade: number; em: string }> => {
    const agora = d.relogio.agora();
    const eventos = eventosSimuladosDaFiapSchool(await d.criancas.daFamilia(familiaId), agora);
    for (const e of eventos) await d.eventos.salvar(e);
    return { quantidade: eventos.length, em: agora.toISOString() };
  };
}
