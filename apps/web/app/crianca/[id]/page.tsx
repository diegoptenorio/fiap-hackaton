'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { carregarMeuDia, carregarPreferencias, escolherTemaDoMapa } from '@rumo/application';
import {
  horaMarcada,
  ORDEM_DOS_TURNOS,
  visaoInicialDoDia,
  type AtividadeDoDia,
  type TemaDoMapa,
  type Turno,
} from '@rumo/domain';
import { EscolherTema, MapaDoDia } from '../../../components/mapa';
import { Selo, type TomDoSelo, IconeDaTarefa, Carga } from '../../../components/ui';
import { dataPorExtenso, NOME_DO_LOCAL, NOME_DO_STATUS, NOME_DO_TURNO } from '../../../lib/constantes';
import { useApp, useDados } from '../../../lib/estado';

/**
 * Meu dia (RN-10): na tela grande, Mapa e Lista lado a lado.
 * Com modo simples, baixo estímulo ou movimento reduzido do sistema, só a Lista (RN-10d, RN-44).
 */
export default function MeuDia() {
  const { id } = useParams<{ id: string }>();
  const { deps, atualizar, executar } = useApp();
  const { dados, erro, carregando, recarregar } = useDados(
    async (d) => ({
      dia: await carregarMeuDia(d)(id),
      crianca: await d.criancas.porId(id),
      preferencias: await carregarPreferencias(d)(id),
    }),
    [id],
  );
  const [abertos, setAbertos] = useState<Partial<Record<Turno, boolean>>>({});
  const [escolhendoTema, setEscolhendoTema] = useState(false);
  const [movimentoReduzido, setMovimentoReduzido] = useState(false);

  useEffect(() => {
    setMovimentoReduzido(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  if (!dados?.crianca) return <Carga erro={erro} carregando={carregando} aoTentar={recarregar} />;
  const { dia, crianca, preferencias } = dados;
  const idxAtual = ORDEM_DOS_TURNOS.indexOf(dia.turnoAtual);
  // modo simples ou movimento reduzido: só a Lista, uma coisa por tela (RN-43, RN-44)
  const comMapa = visaoInicialDoDia(preferencias, movimentoReduzido) === 'mapa';
  const trocarTema = (tema: TemaDoMapa) =>
    executar(async () => {
      await escolherTemaDoMapa(deps)(id, tema);
      setEscolhendoTema(false);
      atualizar();
    });

  return (
    <div className={`dia-grade${comMapa ? '' : ' so-lista'}`}>
      {comMapa && (
        <section className="mapa-card" aria-label="Mapa">
          <div className="mapa-ferramentas">
            <button type="button" onClick={() => setEscolhendoTema(true)} aria-label="Trocar tema do mapa">
              🎨 Tema
            </button>
          </div>
          <MapaDoDia marcadores={dia.marcadores} tema={preferencias.temaDoMapa} turno={dia.turnoAtual} />
        </section>
      )}
      {escolhendoTema && (
        <EscolherTema
          atual={preferencias.temaDoMapa}
          turno={dia.turnoAtual}
          aoEscolher={trocarTema}
          aoFechar={() => setEscolhendoTema(false)}
        />
      )}
      <main className="meu-dia">
        <div className="meu-dia-topo">
          <h1>Meu dia, {crianca.nome}</h1>
          <p className="texto-suave">
            {dataPorExtenso(new Date())} · {NOME_DO_TURNO[dia.turnoAtual]}
          </p>
        </div>

        {ORDEM_DOS_TURNOS.map((turno, i) => {
          const doTurno = dia.atividades.filter((a) => a.turno === turno);
          if (doTurno.length === 0) return null;
          const atual = i === idxAtual;
          const aberto = abertos[turno] ?? atual;
          const feitas = doTurno.filter((a) => a.execucao.status !== 'pendente').length;

          if (!aberto) {
            const resumo =
              i < idxAtual
                ? `${feitas} de ${doTurno.length} feitas`
                : `${doTurno.length} ${doTurno.length === 1 ? 'atividade' : 'atividades'}`;
            return (
              <button
                key={turno}
                type="button"
                className="recolhido"
                onClick={() => setAbertos((a) => ({ ...a, [turno]: true }))}
              >
                <span>
                  {NOME_DO_TURNO[turno]} · {resumo}
                </span>
                <span className="texto-suave">Ver</span>
              </button>
            );
          }

          const destaque = atual && dia.agora?.turno === turno ? dia.agora : null;
          return (
            <section key={turno} style={{ display: 'grid', gap: 8 }} aria-label={NOME_DO_TURNO[turno]}>
              <div className="turno-cab">
                <h2 style={{ fontSize: 16 }}>{NOME_DO_TURNO[turno]}</h2>
                {atual && <Selo tom="pontos">Agora</Selo>}
              </div>
              {destaque && <Destaque atividade={destaque} />}
              {doTurno
                .filter((a) => a !== destaque)
                .map((a) => (
                  <ItemDoDia key={a.execucao.id} atividade={a} />
                ))}
            </section>
          );
        })}
        {dia.atividades.length === 0 && <p className="texto-suave">Nenhuma atividade hoje.</p>}
      </main>
    </div>
  );
}

function Destaque({ atividade: a }: { atividade: AtividadeDoDia }) {
  const hora = horaMarcada(a.tarefa);
  return (
    <div className="cartao cartao-destaque destaque">
      <div className="destaque-topo">
        <span className="destaque-tile" aria-hidden>
          <IconeDaTarefa icone={a.tarefa.icone} />
        </span>
        <div style={{ display: 'grid', gap: 4 }}>
          <h2>{a.tarefa.titulo}</h2>
          <span className="texto-suave">
            {NOME_DO_LOCAL[a.tarefa.local]}
            {hora ? ` · ${hora}` : ''}
            {a.tarefa.etapas.length ? ` · ${a.tarefa.etapas.length} etapas` : ''}
          </span>
          <Selo tom="pontos">★ {a.tarefa.pontos} pontos</Selo>
        </div>
      </div>
      <Link href={`/tarefa/${a.execucao.id}`} className="botao botao-primario" style={{ textDecoration: 'none' }}>
        Começar
      </Link>
    </div>
  );
}

function ItemDoDia({ atividade: a }: { atividade: AtividadeDoDia }) {
  const hora = horaMarcada(a.tarefa);
  const selo: { texto: string; tom: TomDoSelo } =
    a.execucao.status === 'confirmada'
      ? { texto: 'Feita', tom: 'sucesso' }
      : a.execucao.status === 'aguardando'
        ? { texto: 'A confirmar', tom: 'aguardando' }
        : hora
          ? { texto: hora, tom: 'hora' }
          : { texto: `★ ${a.tarefa.pontos}`, tom: 'neutro' };
  const classes = [
    'cartao',
    'item-dia',
    a.execucao.status === 'confirmada' ? 'item-dia-feita' : '',
    hora && a.execucao.status === 'pendente' ? 'item-dia-hora' : '',
  ].join(' ');
  return (
    <Link
      href={`/tarefa/${a.execucao.id}`}
      className={classes}
      style={{ textDecoration: 'none', color: 'inherit' }}
      aria-label={`${a.tarefa.titulo}, ${NOME_DO_LOCAL[a.tarefa.local]}, ${hora ? `às ${hora}, ` : ''}${NOME_DO_STATUS[a.execucao.status]}`}
    >
      <span className="icone-tarefa" aria-hidden>
        <IconeDaTarefa icone={a.tarefa.icone} />
      </span>
      <span style={{ flex: 1 }}>
        <b>{a.tarefa.titulo}</b>
        <span className="texto-suave">{NOME_DO_LOCAL[a.tarefa.local]}</span>
      </span>
      <Selo tom={selo.tom}>{selo.texto}</Selo>
    </Link>
  );
}
