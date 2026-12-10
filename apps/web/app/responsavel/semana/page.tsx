'use client';

import Link from 'next/link';
import { useCallback, useState } from 'react';
import { aprovarTarefas, carregarPainelDaSemana } from '@rumo/application';
import { Avatar, Aviso, Botao, IconeDaTarefa, Selo, Carga } from '../../../components/ui';
import {
  descreverCrianca,
  DIAS_CURTOS,
  DIAS_POR_EXTENSO,
  FAMILIA_ID,
  haQuanto,
  horaCurta,
  ICONE_DO_TIPO_DE_EVENTO,
  intervaloDaSemana,
  NOME_DO_TIPO_DE_EVENTO,
  nomeDaHabilidade,
  quandoDoEvento,
  RESPONSAVEL_ATUAL,
  TOM_DO_TIPO_DE_EVENTO,
} from '../../../lib/constantes';
import { useApp, useDados } from '../../../lib/estado';

/** Painel da semana (RN-20): um cartão por filho, ajuda em destaque, o que aprovar e a escola. */
export default function Semana() {
  const { deps, atualizar, executar } = useApp();
  const { dados, erro, carregando, recarregar } = useDados((d) => carregarPainelDaSemana(d)(FAMILIA_ID));
  const [aviso, setAviso] = useState<string | null>(null);
  const fecharAviso = useCallback(() => setAviso(null), []);
  const hoje = new Date();
  if (!dados) return <Carga erro={erro} carregando={carregando} aoTentar={recarregar} />;

  const aprovar = (execucaoId: string, titulo: string) =>
    executar(async () => {
      await aprovarTarefas(deps)({ execucaoIds: [execucaoId], responsavelId: RESPONSAVEL_ATUAL.id });
      setAviso(titulo);
      atualizar();
    });

  return (
    <>
      <div className="conteudo-topo">
        <div>
          <h1>Semana</h1>
          <p className="texto-suave">
            {intervaloDaSemana(hoje)} · hoje é {DIAS_POR_EXTENSO[hoje.getDay()]!.toLowerCase()}
          </p>
        </div>
        <span className="espaco" />
        <Link href="/responsavel/rotina" className="botao botao-primario" style={{ textDecoration: 'none' }}>
          + Nova tarefa
        </Link>
      </div>

      <div className="painel-semana">
        <div className="painel-filhos">
          {dados.criancas.map(({ crianca: c, semana, habilidades }) => {
            const maior = Math.max(1, ...semana.dias.map((d) => d.total));
            return (
              <section key={c.id} className="cartao filho-semana" aria-labelledby={`f-${c.id}`}>
                <header>
                  <Avatar nome={c.nome} cor={c.cor} tamanho={44} />
                  <div>
                    <h2 id={`f-${c.id}`}>{c.nome}</h2>
                    <span className="texto-suave">{descreverCrianca(c, hoje)}</span>
                  </div>
                </header>
                <div className="numeros-semana">
                  <div>
                    <b>{semana.feitas}</b>
                    <span>
                      <i style={{ background: 'var(--cor-sucesso)' }} /> Feitas
                    </span>
                  </div>
                  <div>
                    <b>{semana.aguardando}</b>
                    <span>
                      <i style={{ background: 'var(--cor-destaque)' }} /> A confirmar
                    </span>
                  </div>
                  <div>
                    <b>{semana.pendentes}</b>
                    <span>
                      <i style={{ background: 'var(--cor-linha)' }} /> Pendentes
                    </span>
                  </div>
                </div>
                <ol className="grafico-semana" aria-label={`Tarefas por dia de ${c.nome}`}>
                  {semana.dias.map((d) => (
                    <li key={d.data} className={d.hoje ? 'hoje' : ''}>
                      <span className="barra-dia" style={{ height: 14 + (86 * d.total) / maior }} aria-hidden>
                        <i style={{ flex: d.pendentes, background: 'var(--cor-linha)' }} />
                        <i style={{ flex: d.aguardando, background: 'var(--cor-destaque)' }} />
                        <i style={{ flex: d.feitas, background: 'var(--cor-sucesso)' }} />
                      </span>
                      <span aria-hidden>{DIAS_CURTOS[d.diaDaSemana]}</span>
                      <span className="sr">
                        {DIAS_POR_EXTENSO[d.diaDaSemana]}: {d.feitas} feitas, {d.aguardando} a confirmar, {d.pendentes}{' '}
                        pendentes
                      </span>
                    </li>
                  ))}
                </ol>
                <ul className="habilidades-mini">
                  {habilidades.map(({ habilidade, progresso }) => (
                    <li key={habilidade}>
                      <span>
                        <b>{nomeDaHabilidade(habilidade)}</b>{' '}
                        <span className="texto-suave">Nível {progresso.nivel}</span>
                      </span>
                      <span className="barra" aria-hidden>
                        <i style={{ width: `${progresso.percentual}%` }} />
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <aside className="painel-lado">
          {dados.ajudas.map((a) => (
            <div key={a.execucao.id} className="ajuda-destaque" role="alert">
              <span aria-hidden>🙋</span>
              <div>
                <b>{a.crianca.nome} pediu ajuda</b>
                <small>
                  {[
                    a.tarefa.titulo,
                    a.tarefa.etapas.length
                      ? `etapa ${Math.min(a.execucao.etapasConcluidas + 1, a.tarefa.etapas.length)}`
                      : null,
                    haQuanto(a.execucao.ultimaAjudaEm, hoje),
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </small>
              </div>
            </div>
          ))}

          <section className="cartao bloco-lado" aria-labelledby="t-aprovar">
            <div className="bloco-topo">
              <h2 id="t-aprovar">Para aprovar</h2>
              <Link href="/responsavel/aprovar">Ver todas ({dados.paraAprovar.length})</Link>
            </div>
            {dados.paraAprovar.length === 0 && <p className="texto-suave">Nada esperando agora.</p>}
            {dados.paraAprovar.slice(0, 3).map((i) => (
              <div key={i.execucao.id} className="linha-lado">
                <span className="icone-tarefa" aria-hidden>
                  <IconeDaTarefa icone={i.tarefa.icone} />
                </span>
                <div style={{ flex: 1 }}>
                  <b>{i.tarefa.titulo}</b>
                  <small className="texto-suave">
                    {i.crianca.nome} · {horaCurta(i.execucao.concluidaEm)}
                    {i.execucao.fotoUrl ? ' · com foto' : ''}
                  </small>
                </div>
                <Botao
                  variante="sucesso"
                  compacto
                  onClick={() => aprovar(i.execucao.id, i.tarefa.titulo)}
                  aria-label={`Aprovar ${i.tarefa.titulo} de ${i.crianca.nome}`}
                >
                  ✓ Aprovar
                </Botao>
              </div>
            ))}
          </section>

          <section className="cartao bloco-lado" aria-labelledby="t-escola">
            <div className="bloco-topo">
              <h2 id="t-escola">Agenda escolar</h2>
              <Link href="/responsavel/agenda">Abrir</Link>
            </div>
            {dados.proximosNaEscola.length === 0 && <p className="texto-suave">Nada marcado nos próximos dias.</p>}
            {dados.proximosNaEscola.map(({ evento: e, crianca: c }) => (
              <div key={e.id} className="linha-lado">
                <span className="icone-tarefa" aria-hidden>
                  {ICONE_DO_TIPO_DE_EVENTO[e.tipo]}
                </span>
                <div style={{ flex: 1 }}>
                  <b>{e.titulo}</b>
                  <small className="texto-suave">{quandoDoEvento(e, hoje, c)}</small>
                </div>
                <Selo tom={TOM_DO_TIPO_DE_EVENTO[e.tipo]}>{NOME_DO_TIPO_DE_EVENTO[e.tipo]}</Selo>
              </div>
            ))}
          </section>
        </aside>
      </div>
      {aviso && <Aviso titulo={`${aviso} aprovada`} aoFechar={fecharAviso} />}
    </>
  );
}
