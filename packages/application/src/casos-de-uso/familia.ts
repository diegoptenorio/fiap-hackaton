import { criarConvite, criarCrianca, ErroDeDominio, type Convite, type Crianca, type Responsavel } from '@rumo/domain';
import type { Dependencias, RegistroDoHistorico } from '../portas';

export interface Familia {
  criancas: Crianca[];
  responsaveis: Responsavel[];
  /** Convites ainda não aceitos (RN-05). */
  convitesPendentes: Convite[];
}

/** Tela Família (RN-04, RN-05, RN-25). */
export function carregarFamilia(d: Pick<Dependencias, 'criancas' | 'responsaveis' | 'convites'>) {
  return async (familiaId: string): Promise<Familia> => {
    const [criancas, responsaveis, convites] = await Promise.all([
      d.criancas.daFamilia(familiaId),
      d.responsaveis.daFamilia(familiaId),
      d.convites.daFamilia(familiaId),
    ]);
    return {
      criancas: [...criancas].sort((a, b) => a.nome.localeCompare(b.nome)),
      responsaveis,
      convitesPendentes: convites.filter((c) => !c.aceitoEm).sort((a, b) => b.criadoEm.localeCompare(a.criadoEm)),
    };
  };
}

/** Cadastra ou edita um filho (RN-03, RN-25). Só responsáveis fazem isso; fica no histórico (RN-24). */
export function salvarCrianca(d: Pick<Dependencias, 'criancas' | 'historico' | 'relogio'>) {
  return async (dados: Crianca, responsavelId: string): Promise<Crianca> => {
    const agora = d.relogio.agora();
    const crianca = criarCrianca(dados, agora);
    await d.criancas.salvar(crianca);
    await d.historico.registrar({
      familiaId: crianca.familiaId,
      responsavelId,
      acao: 'salvou_crianca',
      alvoId: crianca.id,
      descricao: crianca.nome,
      em: agora.toISOString(),
    });
    return crianca;
  };
}

/** Convida outro responsável por e-mail (RN-05). Até a Fase 3, o envio é simulado: o convite fica pendente. */
export function convidarResponsavel(
  d: Pick<Dependencias, 'convites' | 'responsaveis' | 'historico' | 'relogio' | 'ids'>,
) {
  return async (entrada: { familiaId: string; email: string; responsavelId: string }): Promise<Convite> => {
    const agora = d.relogio.agora();
    const convite = criarConvite({
      id: d.ids.novo(),
      familiaId: entrada.familiaId,
      email: entrada.email,
      criadoPor: entrada.responsavelId,
      criadoEm: agora.toISOString(),
    });
    const jaEsta = (await d.responsaveis.daFamilia(entrada.familiaId)).some(
      (r) => r.email.toLowerCase() === convite.email,
    );
    const jaConvidado = (await d.convites.daFamilia(entrada.familiaId)).some(
      (c) => !c.aceitoEm && c.email === convite.email,
    );
    if (jaEsta) throw new ErroDeDominio('VALOR_INVALIDO', 'Essa pessoa já faz parte da família.');
    if (jaConvidado) throw new ErroDeDominio('VALOR_INVALIDO', 'Já existe um convite para esse e-mail.');
    await d.convites.salvar(convite);
    await d.historico.registrar({
      familiaId: entrada.familiaId,
      responsavelId: entrada.responsavelId,
      acao: 'convidou_responsavel',
      alvoId: convite.id,
      descricao: convite.email,
      em: agora.toISOString(),
    });
    return convite;
  };
}

export interface RegistroComAutor extends RegistroDoHistorico {
  autor: string;
}

/** Histórico de quem fez o quê (RN-24), com o nome de quem fez. */
export function listarHistorico(d: Pick<Dependencias, 'historico' | 'responsaveis'>) {
  return async (familiaId: string, limite = 50): Promise<RegistroComAutor[]> => {
    const [registros, responsaveis] = await Promise.all([
      d.historico.daFamilia(familiaId, limite),
      d.responsaveis.daFamilia(familiaId),
    ]);
    const nomes = new Map(responsaveis.map((r) => [r.id, r.nome.split(' ')[0]!]));
    return registros.map((r) => ({ ...r, autor: nomes.get(r.responsavelId) ?? 'Alguém da família' }));
  };
}
