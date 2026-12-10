'use client';

import { useParams } from 'next/navigation';
import { carregarProgresso } from '@rumo/application';
import { IconeDaTarefa, Carga } from '../../../../components/ui';
import {
  DIAS_CURTOS,
  DIAS_POR_EXTENSO,
  ICONE_DA_HABILIDADE,
  NOME_DA_SITUACAO_DO_DIA,
  nomeDaHabilidade,
} from '../../../../lib/constantes';
import { useDados } from '../../../../lib/estado';

/** Meu progresso (RN-14): pontos, habilidades (RN-33), conquistas (RN-34) e a semana. Nada aqui pune (RN-35). */
export default function Progresso() {
  const { id } = useParams<{ id: string }>();
  const { dados, erro, carregando, recarregar } = useDados((d) => carregarProgresso(d)(id), [id]);
  if (!dados) return <Carga erro={erro} carregando={carregando} aoTentar={recarregar} />;
  const { carteira, aguardandoConfirmacao, habilidades, conquistas, semana } = dados;

  return (
    <main className="pagina-crianca">
      <h1>Progresso</h1>

      <div className="numeros">
        <div className="cartao">
          <b>{carteira.disponivel} ★</b>
          <span>disponíveis para troca</span>
        </div>
        <div className="cartao">
          <b>{aguardandoConfirmacao} ★</b>
          <span>aguardando confirmação</span>
        </div>
      </div>

      <div className="progresso-grade">
        <section aria-labelledby="t-habilidades">
          <h2 id="t-habilidades">Habilidades</h2>
          <ul className="habilidades">
            {habilidades.map(({ habilidade, progresso }) => (
              <li key={habilidade} className="cartao habilidade">
                <span className="icone-tarefa" aria-hidden>
                  <IconeDaTarefa icone={ICONE_DA_HABILIDADE[habilidade]} />
                </span>
                <div style={{ flex: 1, display: 'grid', gap: 6 }}>
                  <div className="habilidade-topo">
                    <b>{nomeDaHabilidade(habilidade)}</b>
                    <span className="texto-suave">Nível {progresso.nivel}</span>
                  </div>
                  <div
                    className="barra"
                    role="progressbar"
                    aria-label={`${nomeDaHabilidade(habilidade)}, nível ${progresso.nivel}`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progresso.percentual}
                    aria-valuetext={`${progresso.percentual}% para o próximo nível`}
                  >
                    <i style={{ width: `${progresso.percentual}%` }} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div style={{ display: 'grid', gap: 24, alignContent: 'start' }}>
          <section aria-labelledby="t-conquistas">
            <h2 id="t-conquistas">Conquistas</h2>
            <ul className="conquistas">
              {conquistas.map((c) => (
                <li key={c.id} className={`conquista${c.alcancada ? '' : ' conquista-apagada'}`}>
                  <span className="conquista-icone" aria-hidden>
                    {c.icone}
                  </span>
                  <b>{c.titulo}</b>
                  <small>{c.alcancada ? c.descricao : `${c.atual}/${c.meta} · ${c.descricao}`}</small>
                  <span className="sr">{c.alcancada ? 'Conquistada' : 'Ainda não conquistada'}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="t-semana">
            <h2 id="t-semana">Semana</h2>
            <ol className="cartao semana">
              {semana.map((d) => (
                <li key={d.data} className={d.hoje ? 'hoje' : ''}>
                  <span aria-hidden>{DIAS_CURTOS[d.diaDaSemana]}</span>
                  <i className={`dia-${d.situacao}`} aria-hidden />
                  <span className="sr">
                    {DIAS_POR_EXTENSO[d.diaDaSemana]}: {NOME_DA_SITUACAO_DO_DIA[d.situacao]}
                    {d.hoje ? ', hoje' : ''}
                  </span>
                </li>
              ))}
            </ol>
            <p className="legenda-semana" aria-hidden>
              <i className="dia-completo" /> Tudo feito <i className="dia-parcial" /> Parte feita
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
