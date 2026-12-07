export type Id = string;

export type Turno = 'manha' | 'tarde' | 'noite';

/** Categoria da tarefa. Cada categoria alimenta uma habilidade (RN-33). */
export type Categoria = 'autocuidado' | 'organizacao' | 'estudos' | 'casa';

/** Cômodo do mapa onde a atividade acontece (RN-10b). */
export type Local = 'quarto' | 'banheiro' | 'cozinha' | 'sala' | 'fora';

/** Níveis de confirmação (RN-28). */
export type NivelConfirmacao = 'automatica' | 'responsavel' | 'foto';

/** 0 = domingo ... 6 = sábado (igual a Date.getDay()). */
export type DiaDaSemana = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** Hora no formato HH:MM (24h). */
export type Hora = `${number}:${number}`;
