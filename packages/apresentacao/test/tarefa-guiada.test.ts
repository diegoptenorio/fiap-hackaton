import { describe, expect, it } from 'vitest';
import { concluirEtapa, criarTarefa, novaExecucao } from '@rumo/domain';
import {
  ajustarCusto,
  ajustesDasPreferencias,
  fraseDoHistorico,
  haQuanto,
  intervaloDaSemana,
  moverData,
  nomeDoDia,
  ajustarDuracao,
  botaoDaLoja,
  dadosDoFormulario,
  duracaoDoPassoMs,
  formatarTempo,
  formularioVazio,
  passoAtual,
  resumoDaConclusao,
  rotuloDoBotaoPrincipal,
  tempoGrande,
  tempoParaLeitor,
} from '../src';

function tarefaCom(etapas: string[], duracao = 4) {
  return criarTarefa(
    dadosDoFormulario(
      { ...formularioVazio('bia'), titulo: 'Escovar os dentes', categoria: 'autocuidado', etapas, duracao },
      { id: 't', familiaId: 'f' },
    ),
  );
}

describe('tarefa guiada (RN-11)', () => {
  it('mostra a etapa atual e troca o botão na última', () => {
    const t = tarefaCom(['Pegar a escova', 'Escovar', 'Enxaguar']);
    let ex = novaExecucao('e', t, '2026-12-08');
    expect(passoAtual(t, ex)).toEqual({ indice: 0, total: 3, texto: 'Pegar a escova', ultimo: false });
    expect(rotuloDoBotaoPrincipal(t, ex)).toBe('Concluir etapa');
    ex = concluirEtapa(t, concluirEtapa(t, ex));
    expect(passoAtual(t, ex)?.ultimo).toBe(true);
    expect(rotuloDoBotaoPrincipal(t, ex)).toBe('Concluir tarefa');
  });

  it('sem etapas, o temporizador usa o tempo inteiro e o botão conclui a tarefa', () => {
    const t = tarefaCom([], 10);
    expect(passoAtual(t, novaExecucao('e', t, '2026-12-08'))).toBeNull();
    expect(duracaoDoPassoMs(t)).toBe(600_000);
    expect(rotuloDoBotaoPrincipal(t, novaExecucao('e', t, '2026-12-08'))).toBe('Concluir tarefa');
  });

  it('divide o tempo estimado entre as etapas', () => {
    expect(duracaoDoPassoMs(tarefaCom(['a', 'b', 'c', 'd'], 4))).toBe(60_000);
  });
});

describe('relógio visual (RN-11, RN-13)', () => {
  it('formata o tempo arredondando para cima', () => {
    expect(formatarTempo(40_000)).toBe('0:40');
    expect(formatarTempo(39_100)).toBe('0:40');
    expect(formatarTempo(725_000)).toBe('12:05');
    expect(formatarTempo(-5)).toBe('0:00');
  });

  it('número grande em minutos, e em segundos no último minuto', () => {
    expect(tempoGrande(18 * 60_000)).toEqual({ valor: '18', unidade: 'minutos restantes' });
    expect(tempoGrande(45_000)).toEqual({ valor: '45', unidade: 'segundos restantes' });
  });

  it('leitor de tela recebe o tempo sem anunciar cada segundo', () => {
    expect(tempoParaLeitor(125_000)).toBe('Cerca de 3 minutos restantes');
    expect(tempoParaLeitor(30_000)).toBe('Menos de 1 minuto restante');
    expect(tempoParaLeitor(0).startsWith('Tempo esgotado')).toBe(true);
  });
});

describe('conclusão (RN-31, RN-33)', () => {
  it('mostra os pontos a confirmar e a habilidade', () => {
    const t = tarefaCom([]);
    const r = resumoDaConclusao(t, { ...novaExecucao('e', t, '2026-12-08'), status: 'aguardando' });
    expect(r).toEqual({ pontos: '+10 ★', situacao: 'aguardando confirmação', habilidade: 'Autocuidado' });
  });
});

describe('tempo estimado no formulário', () => {
  it('ajusta de 1 em 1 até 10 min e de 5 em 5 acima', () => {
    expect(ajustarDuracao(3, -1)).toBe(2);
    expect(ajustarDuracao(1, -1)).toBe(1);
    expect(ajustarDuracao(10, 1)).toBe(15);
    expect(ajustarDuracao(10, -1)).toBe(9);
    expect(ajustarDuracao(180, 1)).toBe(180);
  });
});

describe('loja (RN-32)', () => {
  it('mostra quanto falta em vez de deixar o saldo negativo', () => {
    const c = { criancaId: 'bia', disponivel: 60, reservado: 0 };
    expect(botaoDaLoja(c, 50)).toEqual({ pode: true, texto: 'Trocar' });
    expect(botaoDaLoja(c, 80)).toEqual({ pode: false, texto: 'Faltam 20' });
  });
});

describe('custo da recompensa (RN-23)', () => {
  it('ajusta de 10 em 10 e nunca abaixo de 10', () => {
    expect(ajustarCusto(50, 1)).toBe(60);
    expect(ajustarCusto(10, -1)).toBe(10);
    expect(ajustarCusto(55, -1)).toBe(50);
  });
});

describe('textos da agenda e da semana (RN-20, RN-26)', () => {
  const hoje = new Date(2026, 11, 9, 12);
  it('nomeia os dias e a semana', () => {
    expect(nomeDoDia('2026-12-09', hoje)).toBe('Hoje');
    expect(nomeDoDia('2026-12-10', hoje)).toBe('Amanhã');
    expect(nomeDoDia('2026-12-11', hoje)).toBe('Sexta, 11 dez');
    expect(intervaloDaSemana(hoje)).toBe('7 a 13 dez');
    expect(intervaloDaSemana(new Date(2026, 11, 2))).toBe('30 nov a 6 dez');
    expect(moverData('2026-12-31', 1)).toBe('2027-01-01');
  });

  it('diz há quanto tempo foi o pedido de ajuda', () => {
    expect(haQuanto(new Date(2026, 11, 9, 11, 56).toISOString(), hoje)).toBe('há 4 min');
    expect(haQuanto(new Date(2026, 11, 9, 9, 30).toISOString(), hoje)).toBe('há 2 h');
  });
});

describe('histórico (RN-24)', () => {
  it('monta a frase com autor, ação e alvo', () => {
    expect(fraseDoHistorico({ autor: 'Ana', acao: 'aprovou_tarefa', descricao: 'Lição de casa' })).toBe(
      'Ana aprovou "Lição de casa"',
    );
  });
});

describe('preferências aplicadas (RN-40 a RN-44)', () => {
  const base = {
    nivelDeTexto: 2,
    altoContraste: false,
    temaEscuro: false,
    leituraFacilitada: false,
    modoSimples: false,
    movimentoReduzido: false,
    sons: true,
    temaDoMapa: 'classico',
  } as const;
  it('alto contraste vence o tema escuro e o texto escala pelo nível', () => {
    expect(ajustesDasPreferencias({ ...base, temaEscuro: true }).esquema).toBe('escuro');
    expect(ajustesDasPreferencias({ ...base, temaEscuro: true, altoContraste: true }).esquema).toBe('altoContraste');
    expect(ajustesDasPreferencias({ ...base, nivelDeTexto: 4 }).escalaDoTexto).toBe(1.3);
  });
  it('movimento reduzido do app ou do sistema desliga as animações', () => {
    expect(ajustesDasPreferencias(base).animacoes).toBe(true);
    expect(ajustesDasPreferencias({ ...base, movimentoReduzido: true }).animacoes).toBe(false);
    expect(ajustesDasPreferencias(base, true).animacoes).toBe(false);
  });
});
