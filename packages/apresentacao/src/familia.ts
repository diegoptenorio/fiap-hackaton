/** Cores de perfil com contraste AA para a inicial em branco (RN-25). */
export const CORES_DE_PERFIL = ['#3456D9', '#12805F', '#B35F8A', '#7247D1', '#B4533B', '#0E7490', '#8A5300', '#4A5578'];

/** Verbo de cada ação do histórico (as mesmas de AcaoDoHistorico, em @rumo/application). */
const VERBO: Record<string, string> = {
  aprovou_tarefa: 'aprovou',
  desfez_aprovacao: 'desfez a aprovação de',
  aprovou_troca: 'aprovou a troca',
  recusou_troca: 'recusou a troca',
  salvou_tarefa: 'salvou a tarefa',
  excluiu_tarefa: 'removeu a tarefa',
  salvou_recompensa: 'salvou a experiência',
  salvou_evento: 'pôs na agenda',
  removeu_evento: 'tirou da agenda',
  salvou_crianca: 'atualizou o perfil de',
  convidou_responsavel: 'convidou',
};

/** 'Ana aprovou "Lição de casa"' (RN-24). */
export function fraseDoHistorico(r: { acao: string; descricao: string; autor: string }): string {
  return `${r.autor} ${VERBO[r.acao] ?? 'alterou'} "${r.descricao}"`;
}

/** Textos das preferências de acessibilidade (RN-40 a RN-44), iguais na web e no mobile. */
export const TEXTO_DAS_PREFERENCIAS = {
  nivelDeTexto: { titulo: 'Tamanho do texto', dica: 'Soma com o ajuste do aparelho' },
  altoContraste: { titulo: 'Contraste', nao: 'Padrão', sim: 'Alto contraste' },
  temaEscuro: { titulo: 'Cores', nao: 'Claro', sim: 'Escuro' },
  leituraFacilitada: {
    titulo: 'Fonte',
    nao: 'Padrão',
    sim: 'Leitura facilitada',
    dica: 'Lexend, indicada para dislexia',
  },
  modoSimples: { titulo: 'Interface', nao: 'Padrão', sim: 'Simples: uma coisa por tela' },
  movimentoReduzido: { titulo: 'Movimento reduzido', dica: 'Tira animações e abre a Lista no lugar do Mapa' },
  sons: { titulo: 'Sons', dica: 'Efeitos ao concluir etapas' },
} as const;
