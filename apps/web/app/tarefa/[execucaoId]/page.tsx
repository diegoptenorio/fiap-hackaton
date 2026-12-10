'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { carregarMeuDia, concluirEtapaDaTarefa, concluirTarefa, pedirAjudaNaTarefa } from '@rumo/application';
import {
  ErroDeDominio,
  estaPausado,
  fracaoRestante,
  iniciarTemporizador,
  pausarTemporizador,
  restanteMs,
  retomarTemporizador,
  type AtividadeDoDia,
  type Execucao,
  type Temporizador,
} from '@rumo/domain';
import { Botao, Opcao, Selo, IconeDaTarefa, Carga } from '../../../components/ui';
import { Anel, BotaoSegurar, useAgora, useTelaAcesa } from '../../../components/tempo';
import {
  duracaoDoPassoMs,
  formatarTempo,
  NOME_DO_LOCAL,
  passoAtual,
  resumoDaConclusao,
  rotuloDoBotaoPrincipal,
  TEMPO_ESGOTADO,
  tempoGrande,
  tempoParaLeitor,
} from '../../../lib/constantes';
import { useApp, useDados } from '../../../lib/estado';

/**
 * Fazer a tarefa: "Eu escolho" antes de começar (RN-12), etapas com temporizador visual (RN-11),
 * modo foco em tela cheia (RN-13), pedir ajuda sem punição (RN-16) e conclusão (RN-31).
 * O tempo só informa: acabar o tempo não muda pontos nem status.
 */
export default function FazerTarefa() {
  const { execucaoId } = useParams<{ execucaoId: string }>();
  const router = useRouter();
  const { deps, atualizar } = useApp();
  const {
    dados,
    erro: erroDeCarga,
    carregando,
    recarregar,
  } = useDados(
    async (d) => {
      const execucao = await d.execucoes.porId(execucaoId);
      const tarefa = execucao ? await d.tarefas.porId(execucao.tarefaId) : null;
      return execucao && tarefa ? { execucao, tarefa } : null;
    },
    [execucaoId],
  );
  const [opcao, setOpcao] = useState<string | null>(null);
  const [comecou, setComecou] = useState(false);
  const [foto, setFoto] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [ajuda, setAjuda] = useState(false);
  const [foco, setFoco] = useState(false);
  const [resultado, setResultado] = useState<Execucao | null>(null);
  const [proxima, setProxima] = useState<AtividadeDoDia | null>(null);
  const [tempo, setTempo] = useState<Temporizador | null>(null);
  const agora = useAgora(!!tempo && !resultado);
  useTelaAcesa(foco);

  const etapa = dados?.execucao.etapasConcluidas ?? 0;
  // um temporizador por etapa: recomeça quando a etapa muda
  useEffect(() => {
    if (dados) setTempo(iniciarTemporizador(duracaoDoPassoMs(dados.tarefa), Date.now()));
  }, [dados?.tarefa.id, etapa]);

  if (!dados || !tempo) return <Carga erro={erroDeCarga} carregando={carregando} aoTentar={recarregar} />;
  const { execucao, tarefa } = dados;
  const voltar = () => router.push(`/crianca/${execucao.criancaId}`);

  const executar = async (acao: () => Promise<unknown>) => {
    try {
      setErro(null);
      await acao();
      atualizar();
    } catch (e) {
      setErro(e instanceof ErroDeDominio ? e.message : 'Não foi possível concluir agora. Tente de novo.');
    }
  };

  const terminar = () =>
    executar(async () => {
      const ex = await concluirTarefa(deps)({
        execucaoId: execucao.id,
        ...(foto ? { fotoUrl: `simulada://${execucao.id}.jpg` } : {}),
        ...(opcao ? { opcaoEscolhida: opcao } : {}),
      });
      setFoco(false);
      setResultado(ex);
      const dia = await carregarMeuDia(deps)(execucao.criancaId);
      setProxima(dia.agora && dia.agora.execucao.id !== execucao.id ? dia.agora : null);
    });

  const avancar = () => {
    const passo = passoAtual(tarefa, execucao);
    if (passo && !passo.ultimo) return executar(() => concluirEtapaDaTarefa(deps)(execucao.id));
    return terminar();
  };

  const pedirAjuda = () => executar(async () => (await pedirAjudaNaTarefa(deps)(execucao.id), setAjuda(true)));
  const pausado = estaPausado(tempo);
  const alternarPausa = () =>
    setTempo(pausado ? retomarTemporizador(tempo, Date.now()) : pausarTemporizador(tempo, Date.now()));

  // Conclusão (RN-31)
  if (resultado || execucao.status !== 'pendente') {
    const ex = resultado ?? execucao;
    const r = resumoDaConclusao(tarefa, ex);
    return (
      <main className="fim">
        <span className="fim-icone" aria-hidden>
          ✓
        </span>
        <h1>Tarefa concluída</h1>
        <p>
          {ex.status === 'confirmada'
            ? `"${tarefa.titulo}" está feita.`
            : `"${tarefa.titulo}" foi enviada para confirmação. Os pontos entram assim que um responsável confirmar.`}
        </p>
        <div className="resumo-fim">
          <div className="cartao">
            <b>{r.pontos}</b>
            <span>{r.situacao}</span>
          </div>
          <div className="cartao">
            <b>{r.habilidade}</b>
            <span>habilidade que você treinou</span>
          </div>
        </div>
        <div style={{ display: 'grid', gap: 10, width: '100%', marginTop: 16 }}>
          {proxima && (
            <Botao onClick={() => router.replace(`/tarefa/${proxima.execucao.id}`)}>
              Próxima: {proxima.tarefa.titulo}
            </Botao>
          )}
          <Botao variante={proxima ? 'secundario' : 'primario'} onClick={voltar}>
            Voltar ao mapa
          </Botao>
        </div>
      </main>
    );
  }

  const opcoes = tarefa.euEscolho?.modo === 'opcoes' ? tarefa.euEscolho.opcoes : null;

  // "Eu escolho" (RN-12): escolher antes de começar
  if (opcoes && !comecou) {
    return (
      <main className="tarefa escolha">
        <div className="tarefa-topo">
          <button type="button" className="voltar" onClick={voltar} aria-label="Voltar">
            ‹
          </button>
          <span style={{ flex: 1, fontWeight: 800, fontSize: 19 }}>{tarefa.titulo}</span>
        </div>
        <div>
          <h1>Escolha uma opção</h1>
          <p className="texto-suave">Todas valem {tarefa.pontos} pontos.</p>
        </div>
        <div style={{ display: 'grid', gap: 10 }} role="group" aria-label="Opções">
          {opcoes.map((o) => (
            <Opcao key={o} selecionada={opcao === o} aoTocar={() => setOpcao(o)}>
              {o}
            </Opcao>
          ))}
        </div>
        <Botao disabled={!opcao} onClick={() => setComecou(true)}>
          Começar
        </Botao>
      </main>
    );
  }

  const passo = passoAtual(tarefa, execucao);
  const restante = restanteMs(tempo, agora);
  const fracao = fracaoRestante(tempo, agora);
  const rotulo = rotuloDoBotaoPrincipal(tarefa, execucao);
  const precisaFoto = tarefa.nivelConfirmacao === 'foto' && rotulo === 'Concluir tarefa';
  const subtitulo = opcao ?? NOME_DO_LOCAL[tarefa.local];
  const botaoFoto = precisaFoto && (
    <Botao variante={foto ? 'sucesso' : 'contorno'} onClick={() => setFoto(true)}>
      {foto ? 'Foto adicionada ✓' : 'Adicionar foto'}
    </Botao>
  );

  const dialogoDeAjuda = ajuda && (
    <div className="dialogo-fundo" onClick={() => setAjuda(false)}>
      <div
        className="dialogo"
        role="dialog"
        aria-modal="true"
        aria-label="Pedido de ajuda enviado"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 style={{ fontSize: 22 }}>Pedido de ajuda enviado</h2>
        <p className="texto-suave">
          Seus responsáveis foram avisados. Você pode pausar enquanto espera ou continuar tentando.
        </p>
        <Selo>Pedir ajuda não altera seus pontos</Selo>
        <div style={{ display: 'grid', gap: 10, marginTop: 12 }}>
          <Botao onClick={() => setAjuda(false)} autoFocus>
            Continuar tentando
          </Botao>
          <Botao variante="secundario" onClick={() => (alternarPausa(), setAjuda(false))}>
            {pausado ? '▶ Retomar tarefa' : '❚❚ Pausar tarefa'}
          </Botao>
        </div>
      </div>
    </div>
  );

  // Modo foco (RN-13): tela cheia, sem distrações, relógio grande
  if (foco) {
    const grande = tempoGrande(restante);
    return (
      <div className="foco" role="dialog" aria-modal="true" aria-label={`Modo foco: ${tarefa.titulo}`}>
        <div className="foco-conteudo">
          <span className="foco-aviso">🔕 Avisos do Rumo pausados</span>
          <div>
            <h1>{tarefa.titulo}</h1>
            <p className="foco-sub">
              {passo ? `Etapa ${passo.indice + 1} de ${passo.total} · ${passo.texto}` : subtitulo}
            </p>
          </div>
          <div role="timer" aria-label={tempoParaLeitor(restante)}>
            <Anel tamanho={300} espessura={18} fracao={fracao} cor="#8FB0FF" trilho="#33406A">
              <span className="foco-numero" aria-hidden>
                {restante === 0 ? '✓' : grande.valor}
              </span>
              <span className="foco-unidade" aria-hidden>
                {restante === 0 ? 'no seu ritmo' : pausado ? 'pausado' : grande.unidade}
              </span>
            </Anel>
          </div>
          {restante === 0 && <p className="foco-sub">{TEMPO_ESGOTADO}</p>}
          {erro && (
            <p className="erro" role="alert">
              {erro}
            </p>
          )}
          {botaoFoto}
          <div className="foco-botoes">
            <button type="button" className="botao foco-concluir" onClick={avancar}>
              ✓ {rotulo}
            </button>
            <button type="button" className="botao foco-ajuda" onClick={pedirAjuda}>
              Preciso de ajuda
            </button>
            <BotaoSegurar ms={2000} aoConcluir={() => setFoco(false)} className="botao foco-sair">
              Sair do foco
            </BotaoSegurar>
          </div>
          <p id="dica-segurar" className="foco-dica">
            Para sair, mantenha pressionado por 2 segundos
          </p>
        </div>
        {dialogoDeAjuda}
      </div>
    );
  }

  // Tarefa guiada (RN-11)
  return (
    <main className="tarefa">
      <div className="tarefa-topo">
        <button type="button" className="voltar" onClick={voltar} aria-label="Voltar">
          ‹
        </button>
        <h1>{tarefa.titulo}</h1>
        <Selo tom="pontos">★ {tarefa.pontos}</Selo>
      </div>

      {passo && (
        <div
          className="progresso-etapas"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={passo.total}
          aria-valuenow={passo.indice}
          aria-label={`Etapa ${passo.indice + 1} de ${passo.total}`}
        >
          {tarefa.etapas.map((_, i) => (
            <i key={i} className={i < passo.indice ? 'feita' : i === passo.indice ? 'atual' : ''} />
          ))}
        </div>
      )}

      <div className="cartao capa-etapa">
        {passo && (
          <small>
            Etapa {passo.indice + 1} de {passo.total}
          </small>
        )}
        <IconeDaTarefa icone={tarefa.icone} />
        <h2>{passo ? passo.texto : subtitulo}</h2>
      </div>

      <div className="cartao relogio">
        <div role="timer" aria-label={tempoParaLeitor(restante)}>
          <Anel tamanho={72} espessura={8} fracao={fracao} cor="var(--cor-primaria)" trilho="var(--cor-linha)" />
        </div>
        <div style={{ flex: 1 }} aria-hidden>
          {restante > 0 ? (
            <>
              <div className="relogio-tempo">{formatarTempo(restante)}</div>
              <span className="texto-suave">{pausado ? 'Pausado' : passo ? 'restantes nesta etapa' : 'restantes'}</span>
            </>
          ) : (
            <span className="texto-suave">{TEMPO_ESGOTADO}</span>
          )}
        </div>
        {pausado && (
          <Botao compacto onClick={alternarPausa}>
            Retomar
          </Botao>
        )}
      </div>

      {tarefa.etapas.length > 0 && (
        <ol className="lista-etapas" style={{ listStyle: 'none', display: 'grid', gap: 4 }} aria-label="Etapas">
          {tarefa.etapas.map((e, i) => {
            const feita = i < execucao.etapasConcluidas;
            const atual = i === execucao.etapasConcluidas;
            return (
              <li key={i} className={`etapa${atual ? ' etapa-atual' : ''}`} aria-current={atual ? 'step' : undefined}>
                <span className={`bolinha${feita ? ' bolinha-feita' : ''}${atual ? ' bolinha-atual' : ''}`} aria-hidden>
                  {feita ? '✓' : i + 1}
                </span>
                <span style={feita ? { color: 'var(--cor-texto-suave)' } : undefined}>{e}</span>
                {feita && <span className="sr">, feita</span>}
              </li>
            );
          })}
        </ol>
      )}

      {precisaFoto && (
        <section style={{ display: 'grid', gap: 8 }}>
          <b>Foto para conferência</b>
          {/* Fase 3: enviar uma foto de verdade. Por enquanto a foto é simulada. */}
          {botaoFoto}
        </section>
      )}

      {erro && (
        <p className="erro" role="alert">
          {erro}
        </p>
      )}

      <div className="acoes">
        <Botao onClick={avancar}>✓ {rotulo}</Botao>
        <div className="acoes-linha">
          <Botao variante="secundario" onClick={() => setFoco(true)}>
            ◎ Modo foco
          </Botao>
          <Botao variante="ajuda" onClick={pedirAjuda}>
            Preciso de ajuda
          </Botao>
        </div>
      </div>
      {dialogoDeAjuda}
    </main>
  );
}
