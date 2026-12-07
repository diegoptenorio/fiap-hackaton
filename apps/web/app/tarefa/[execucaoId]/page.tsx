'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { concluirEtapaDaTarefa, concluirTarefa, pedirAjudaNaTarefa } from '@rumo/application';
import { ErroDeDominio, type Execucao } from '@rumo/domain';
import { Botao, Opcao, Selo, IconeDaTarefa } from '../../../components/ui';
import { NOME_DO_LOCAL } from '../../../lib/constantes';
import { useApp, useDados } from '../../../lib/estado';

/** Fazer a tarefa (Fase 1): etapas (RN-11), Eu escolho (RN-12), foto simulada (RN-28), ajuda (RN-16). */
export default function FazerTarefa() {
  const { execucaoId } = useParams<{ execucaoId: string }>();
  const router = useRouter();
  const { deps, atualizar } = useApp();
  const { dados } = useDados(
    async (d) => {
      const execucao = await d.execucoes.porId(execucaoId);
      const tarefa = execucao ? await d.tarefas.porId(execucao.tarefaId) : null;
      return execucao && tarefa ? { execucao, tarefa } : null;
    },
    [execucaoId],
  );
  const [opcao, setOpcao] = useState<string | null>(null);
  const [foto, setFoto] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [ajuda, setAjuda] = useState(false);
  const [resultado, setResultado] = useState<Execucao | null>(null);

  if (!dados) return null;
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

  if (resultado || execucao.status !== 'pendente') {
    const confirmada = (resultado ?? execucao).status === 'confirmada';
    return (
      <main className="fim">
        <span className="fim-icone" aria-hidden>
          ✓
        </span>
        <h1>{confirmada ? 'Tarefa concluída' : 'Tarefa enviada'}</h1>
        <p>
          {confirmada
            ? `"${tarefa.titulo}" está feita.${tarefa.pontos > 0 ? ` +${tarefa.pontos} pontos na sua conta.` : ''}`
            : `"${tarefa.titulo}" foi enviada para confirmação. Os pontos entram assim que um responsável confirmar.`}
        </p>
        <Botao onClick={voltar} style={{ marginTop: 20, minWidth: 280 }}>
          Voltar para Meu dia
        </Botao>
      </main>
    );
  }

  const opcoes = tarefa.euEscolho?.modo === 'opcoes' ? tarefa.euEscolho.opcoes : null;

  return (
    <main className="tarefa">
      <div className="tarefa-topo">
        <button type="button" className="voltar" onClick={voltar} aria-label="Voltar">
          ‹
        </button>
        <h1>{tarefa.titulo}</h1>
        <Selo tom="pontos">★ {tarefa.pontos}</Selo>
      </div>

      <div className="cartao capa">
        <span aria-hidden><IconeDaTarefa icone={tarefa.icone} /></span>
        <small>{NOME_DO_LOCAL[tarefa.local]}</small>
      </div>

      {tarefa.etapas.length > 0 && (
        <section style={{ display: 'grid', gap: 6 }} aria-label="Etapas">
          <b>
            Etapas · {Math.min(execucao.etapasConcluidas, tarefa.etapas.length)} de {tarefa.etapas.length}
          </b>
          <ol style={{ listStyle: 'none', display: 'grid', gap: 4 }}>
            {tarefa.etapas.map((e, i) => {
              const feita = i < execucao.etapasConcluidas;
              const atual = i === execucao.etapasConcluidas;
              return (
                <li key={i} className={`etapa${atual ? ' etapa-atual' : ''}`}>
                  <span className={`bolinha${feita ? ' bolinha-feita' : ''}${atual ? ' bolinha-atual' : ''}`} aria-hidden>
                    {feita ? '✓' : i + 1}
                  </span>
                  {e}
                  {feita && <span className="sr">, feita</span>}
                </li>
              );
            })}
          </ol>
          {execucao.etapasConcluidas < tarefa.etapas.length && (
            <Botao variante="secundario" onClick={() => executar(() => concluirEtapaDaTarefa(deps)(execucao.id))}>
              Concluir etapa
            </Botao>
          )}
        </section>
      )}

      {opcoes && (
        <section style={{ display: 'grid', gap: 8 }} aria-label="Escolha uma opção">
          <b>Escolha uma opção</b>
          {opcoes.map((o) => (
            <Opcao key={o} selecionada={opcao === o} aoTocar={() => setOpcao(o)}>
              {o}
            </Opcao>
          ))}
        </section>
      )}

      {tarefa.nivelConfirmacao === 'foto' && (
        <section style={{ display: 'grid', gap: 8 }}>
          <b>Foto para conferência</b>
          {/* Fase 2: enviar uma foto de verdade. Por enquanto a foto é simulada. */}
          <Botao variante={foto ? 'sucesso' : 'contorno'} onClick={() => setFoto(true)}>
            {foto ? 'Foto adicionada ✓' : 'Adicionar foto'}
          </Botao>
        </section>
      )}

      {erro && (
        <p className="erro" role="alert">
          {erro}
        </p>
      )}
      {ajuda && (
        <div className="ajuda-ok" role="status">
          <b>Pedido de ajuda enviado.</b> Seus responsáveis foram avisados. Pedir ajuda não altera seus pontos.
        </div>
      )}

      <div className="acoes">
        <Botao
          onClick={() =>
            executar(async () =>
              setResultado(
                await concluirTarefa(deps)({
                  execucaoId: execucao.id,
                  ...(foto ? { fotoUrl: `simulada://${execucao.id}.jpg` } : {}),
                  ...(opcao ? { opcaoEscolhida: opcao } : {}),
                }),
              ),
            )
          }
        >
          Concluir tarefa
        </Botao>
        <Botao variante="ajuda" onClick={() => executar(async () => (await pedirAjudaNaTarefa(deps)(execucao.id), setAjuda(true)))}>
          Preciso de ajuda
        </Botao>
      </div>
    </main>
  );
}
