'use client';

import { useState } from 'react';
import Link from 'next/link';
import { horaMarcada, type AtividadeDoDia, type MarcadorDoMapa, type TemaDoMapa, type Turno } from '@rumo/domain';
import { cenarioDoMapa, temasDoMapa } from '@rumo/tokens';
import { NOME_DO_LOCAL, posicionarMarcadores } from '../lib/constantes';
import { Selo, IconeDaTarefa } from './ui';

/** Ilustração do tema no turno atual (RN-45). */
export const imagemDoMapa = (tema: TemaDoMapa, turno: Turno) => `/mapa/${cenarioDoMapa(tema, turno).imagem}`;

/**
 * Mapa da casa (RN-10b): imagem do tema + marcadores por cômodo, destaque da atividade
 * de agora (RN-10), agrupamento com 3+ (RN-10c) e selo de hora (RN-10a).
 */
export function MapaDoDia({
  marcadores,
  tema,
  turno,
}: {
  marcadores: MarcadorDoMapa[];
  tema: TemaDoMapa;
  turno: Turno;
}) {
  const [grupo, setGrupo] = useState<AtividadeDoDia[] | null>(null);
  const cenario = cenarioDoMapa(tema, turno);
  const escuro = cenario.escuro;

  return (
    <div className="mapa-area" style={{ background: cenario.fundo }}>
      <div
        className="mapa"
        style={{ aspectRatio: cenario.proporcao, ['--foco' as string]: `-${cenario.foco}%` }}
        role="group"
        aria-label="Mapa da casa"
      >
        <img src={imagemDoMapa(tema, turno)} alt="" className="mapa-imagem" />
        {posicionarMarcadores(marcadores, tema, turno).map((p) => {
          const m = p.marcador;
          const agora = m.tipo === 'atividade' ? m.prioritaria : m.contemPrioritaria;
          const atividade = m.tipo === 'atividade' ? m.atividade : null;
          const hora = atividade && atividade.execucao.status === 'pendente' ? horaMarcada(atividade.tarefa) : null;
          const classes = [
            'marcador',
            escuro ? 'marcador-escuro' : '',
            m.tipo === 'atividade' && m.prioritaria ? 'marcador-agora' : '',
            m.tipo === 'grupo' ? 'marcador-grupo' : '',
            hora ? 'marcador-hora' : '',
            agora ? 'marcador-com-agora' : '',
          ].join(' ');
          const conteudo = (
            <>
              <span className="bolha">
                <span aria-hidden className="bolha-icone">
                  <IconeDaTarefa
                    icone={m.tipo === 'grupo' ? m.atividades[0]!.tarefa.icone : m.atividade.tarefa.icone}
                  />
                </span>
                {m.tipo === 'grupo' && <span className="marcador-selo marcador-selo-n">{m.atividades.length}</span>}
                {atividade?.execucao.status === 'confirmada' && (
                  <span className="marcador-selo marcador-selo-ok">✓</span>
                )}
                {atividade?.execucao.status === 'aguardando' && (
                  <span className="marcador-selo marcador-selo-espera">…</span>
                )}
                {hora && <span className="marcador-hora-selo">{hora}</span>}
              </span>
              <span className="ponta" aria-hidden />
              <span className="marcador-rotulo">{p.rotulo}</span>
            </>
          );
          const estilo = { left: `${p.x}%`, top: `${p.y}%` };
          return m.tipo === 'grupo' ? (
            <button
              key={p.chave}
              type="button"
              className={classes}
              style={estilo}
              aria-label={p.descricao}
              onClick={() => setGrupo(m.atividades)}
            >
              {conteudo}
            </button>
          ) : (
            <Link
              key={p.chave}
              href={`/tarefa/${m.atividade.execucao.id}`}
              className={classes}
              style={estilo}
              aria-label={p.descricao}
            >
              {conteudo}
            </Link>
          );
        })}
      </div>

      {grupo && (
        <div className="dialogo-fundo" onClick={() => setGrupo(null)}>
          <div
            className="dialogo"
            role="dialog"
            aria-modal="true"
            aria-label={NOME_DO_LOCAL[grupo[0]!.tarefa.local]}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="gaveta-topo">
              <h2>{NOME_DO_LOCAL[grupo[0]!.tarefa.local]}</h2>
              <button type="button" className="voltar" onClick={() => setGrupo(null)} aria-label="Fechar">
                ×
              </button>
            </div>
            <p className="texto-suave">{grupo.length} tarefas. Faça na ordem que preferir.</p>
            {grupo.map((a) => (
              <Link
                key={a.execucao.id}
                href={`/tarefa/${a.execucao.id}`}
                className="cartao item-dia"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <span className="icone-tarefa" aria-hidden>
                  <IconeDaTarefa icone={a.tarefa.icone} />
                </span>
                <b style={{ flex: 1 }}>{a.tarefa.titulo}</b>
                <Selo tom={horaMarcada(a.tarefa) ? 'hora' : 'neutro'}>
                  {horaMarcada(a.tarefa) ?? `★ ${a.tarefa.pontos}`}
                </Selo>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/** Escolha do tema pela própria criança (RN-45). */
export function EscolherTema({
  atual,
  turno,
  aoEscolher,
  aoFechar,
}: {
  atual: TemaDoMapa;
  turno: Turno;
  aoEscolher: (t: TemaDoMapa) => void;
  aoFechar: () => void;
}) {
  return (
    <div className="dialogo-fundo" onClick={aoFechar}>
      <div
        className="dialogo"
        role="dialog"
        aria-modal="true"
        aria-label="Tema do mapa"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="gaveta-topo">
          <h2>Tema do mapa</h2>
          <button type="button" className="voltar" onClick={aoFechar} aria-label="Fechar">
            ×
          </button>
        </div>
        <p className="texto-suave">Escolha o visual da sua casa. A luz muda sozinha de manhã, à tarde e à noite.</p>
        <div className="temas" role="radiogroup" aria-label="Temas">
          {(Object.keys(temasDoMapa) as TemaDoMapa[]).map((tema) => (
            <button
              key={tema}
              type="button"
              role="radio"
              aria-checked={atual === tema}
              className="tema"
              onClick={() => aoEscolher(tema)}
            >
              <img src={imagemDoMapa(tema, turno)} alt="" />
              <b>
                {temasDoMapa[tema].nome}
                {atual === tema ? ' ✓' : ''}
              </b>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
