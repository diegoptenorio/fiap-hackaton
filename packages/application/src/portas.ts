import type {
  Carteira,
  Convite,
  Crianca,
  EventoEscolar,
  Execucao,
  Id,
  Preferencias,
  Recompensa,
  Responsavel,
  Tarefa,
  Troca,
} from '@rumo/domain';

/**
 * Portas (interfaces) que a infraestrutura implementa (RT-12).
 * Os casos de uso dependem só destas interfaces; Supabase e memória são adaptadores.
 */
export interface RepositorioDeCriancas {
  porId(id: Id): Promise<Crianca | null>;
  daFamilia(familiaId: Id): Promise<Crianca[]>;
  salvar(crianca: Crianca): Promise<void>;
}

export interface RepositorioDeTarefas {
  porId(id: Id): Promise<Tarefa | null>;
  daCrianca(criancaId: Id): Promise<Tarefa[]>;
  daFamilia(familiaId: Id): Promise<Tarefa[]>;
  salvar(tarefa: Tarefa): Promise<void>;
}

export interface RepositorioDeExecucoes {
  porId(id: Id): Promise<Execucao | null>;
  doDia(criancaId: Id, data: string): Promise<Execucao[]>;
  aguardandoNaFamilia(familiaId: Id): Promise<Execucao[]>;
  /** Histórico da criança, para o progresso (RN-14). */
  daCrianca(criancaId: Id): Promise<Execucao[]>;
  salvar(execucao: Execucao): Promise<void>;
}

export interface RepositorioDeCarteiras {
  daCrianca(criancaId: Id): Promise<Carteira>;
  salvar(carteira: Carteira): Promise<void>;
}

export interface RepositorioDeRecompensas {
  porId(id: Id): Promise<Recompensa | null>;
  daFamilia(familiaId: Id): Promise<Recompensa[]>;
  salvar(recompensa: Recompensa): Promise<void>;
}

export interface RepositorioDeTrocas {
  porId(id: Id): Promise<Troca | null>;
  daCrianca(criancaId: Id): Promise<Troca[]>;
  /** Pedidos da loja esperando um responsável (RN-21, RN-36). */
  aguardandoNaFamilia(familiaId: Id): Promise<Troca[]>;
  salvar(troca: Troca): Promise<void>;
}

/** Responsáveis da família (RN-04). */
export interface RepositorioDeResponsaveis {
  daFamilia(familiaId: Id): Promise<Responsavel[]>;
}

/** Convites para outros responsáveis (RN-05). */
export interface RepositorioDeConvites {
  daFamilia(familiaId: Id): Promise<Convite[]>;
  salvar(convite: Convite): Promise<void>;
}

/** Agenda escolar da família (RN-26). */
export interface RepositorioDeEventosEscolares {
  daFamilia(familiaId: Id): Promise<EventoEscolar[]>;
  salvar(evento: EventoEscolar): Promise<void>;
  remover(id: Id): Promise<void>;
}

/** Preferências por criança (RN-40 a RN-45). Sem registro salvo, devolve o padrão. */
export interface RepositorioDePreferencias {
  daCrianca(criancaId: Id): Promise<Preferencias>;
  salvar(criancaId: Id, preferencias: Preferencias): Promise<void>;
}

/** Histórico de quem fez o quê (RN-24). */
export type AcaoDoHistorico =
  | 'aprovou_tarefa'
  | 'desfez_aprovacao'
  | 'aprovou_troca'
  | 'recusou_troca'
  | 'salvou_tarefa'
  | 'excluiu_tarefa'
  | 'salvou_recompensa'
  | 'salvou_evento'
  | 'removeu_evento'
  | 'salvou_crianca'
  | 'convidou_responsavel';

export interface RegistroDoHistorico {
  familiaId: Id;
  responsavelId: Id;
  acao: AcaoDoHistorico;
  alvoId: Id;
  descricao: string;
  em: string;
}

export interface Historico {
  registrar(registro: RegistroDoHistorico): Promise<void>;
  /** Mais recentes primeiro (RN-24). */
  daFamilia(familiaId: Id, limite?: number): Promise<RegistroDoHistorico[]>;
}

/** Avisos para os responsáveis. Ajuda chega na hora; o resto vai para o resumo (RN-16, RN-27). */
export interface Notificador {
  pedidoDeAjuda(dados: {
    familiaId: Id;
    criancaId: Id;
    execucaoId: Id;
    tituloDaTarefa: string;
    etapa: number;
  }): Promise<void>;
}

export interface Relogio {
  agora(): Date;
}

export interface GeradorDeId {
  novo(): Id;
}

/** Dependências agrupadas, para montar os casos de uso de uma vez. */
export interface Dependencias {
  criancas: RepositorioDeCriancas;
  tarefas: RepositorioDeTarefas;
  execucoes: RepositorioDeExecucoes;
  carteiras: RepositorioDeCarteiras;
  recompensas: RepositorioDeRecompensas;
  trocas: RepositorioDeTrocas;
  preferencias: RepositorioDePreferencias;
  eventos: RepositorioDeEventosEscolares;
  responsaveis: RepositorioDeResponsaveis;
  convites: RepositorioDeConvites;
  historico: Historico;
  notificador: Notificador;
  relogio: Relogio;
  ids: GeradorDeId;
}
