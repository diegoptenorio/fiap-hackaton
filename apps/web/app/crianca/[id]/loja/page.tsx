'use client';

import { useParams } from 'next/navigation';
import { useCallback, useState } from 'react';
import { carregarLoja, pedirTroca } from '@rumo/application';
import { ErroDeDominio, type Recompensa } from '@rumo/domain';
import { Aviso, Botao, Vazio, Carga } from '../../../../components/ui';
import { botaoDaLoja, textoDePedidos } from '../../../../lib/constantes';
import { useApp, useDados } from '../../../../lib/estado';

/**
 * Loja de trocas (RN-15): experiências da família (RN-23). Pedir reserva os pontos até um
 * responsável aprovar; se recusar, voltam (RN-36). O saldo nunca fica negativo (RN-32).
 */
export default function Loja() {
  const { id } = useParams<{ id: string }>();
  const { deps, atualizar } = useApp();
  const { dados, erro: erroDeCarga, carregando, recarregar } = useDados((d) => carregarLoja(d)(id), [id]);
  const [escolhida, setEscolhida] = useState<Recompensa | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const fecharAviso = useCallback(() => setAviso(null), []);

  if (!dados) return <Carga erro={erroDeCarga} carregando={carregando} aoTentar={recarregar} />;
  const { carteira, recompensas, aguardando } = dados;

  const confirmar = async () => {
    if (!escolhida) return;
    try {
      setErro(null);
      await pedirTroca(deps)({ criancaId: id, recompensaId: escolhida.id });
      setAviso(escolhida.titulo);
      setEscolhida(null);
      atualizar();
    } catch (e) {
      setErro(e instanceof ErroDeDominio ? e.message : 'Não foi possível pedir agora. Tente de novo.');
    }
  };

  return (
    <main className="pagina-crianca">
      <h1>Loja de trocas</h1>

      <div className="saldo-loja">
        <div>
          <small>Seus pontos</small>
          <b>{carteira.disponivel} ★</b>
        </div>
        {aguardando.length > 0 && (
          <div style={{ textAlign: 'right' }}>
            <small>{aguardando.length === 1 ? 'Pedido aguardando' : textoDePedidos(aguardando.length)}</small>
            <strong>
              {aguardando[0]!.recompensa.icone} {aguardando[0]!.recompensa.titulo}
            </strong>
            <small>{carteira.reservado} ★ reservados</small>
          </div>
        )}
      </div>

      <h2>Combinados da família</h2>
      {recompensas.length === 0 ? (
        <Vazio
          emoji="🎁"
          titulo="Nenhuma experiência ainda"
          texto="Peça para um responsável cadastrar as experiências da família."
        />
      ) : (
        <ul className="loja-grade">
          {recompensas.map((r) => {
            const b = botaoDaLoja(carteira, r.custo);
            return (
              <li key={r.id} className="cartao loja-item">
                <span className="loja-icone" aria-hidden>
                  {r.icone}
                </span>
                <b>{r.titulo}</b>
                <span className="texto-suave">★ {r.custo}</span>
                <Botao
                  compacto
                  variante={b.pode ? 'primario' : 'secundario'}
                  disabled={!b.pode}
                  aria-label={
                    b.pode
                      ? `Trocar por ${r.titulo}, ${r.custo} pontos`
                      : `${r.titulo}: ${b.texto.toLowerCase()} pontos`
                  }
                  onClick={() => (setErro(null), setEscolhida(r))}
                >
                  {b.texto}
                </Botao>
              </li>
            );
          })}
        </ul>
      )}

      {escolhida && (
        <div className="dialogo-fundo" onClick={() => setEscolhida(null)}>
          <div
            className="dialogo confirmar-troca"
            role="dialog"
            aria-modal="true"
            aria-labelledby="t-troca"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="loja-icone grande" aria-hidden>
              {escolhida.icone}
            </span>
            <h2 id="t-troca">Trocar por &quot;{escolhida.titulo}&quot;?</h2>
            <p className="texto-suave">
              Custa {escolhida.custo} pontos. Eles ficam reservados até um responsável aprovar. Se não for aprovado, os
              pontos voltam para você.
            </p>
            <div className="conta-troca">
              <span>Depois do pedido</span>
              <b>{carteira.disponivel - escolhida.custo} ★ disponíveis</b>
            </div>
            {erro && (
              <p className="erro" role="alert">
                {erro}
              </p>
            )}
            <Botao onClick={confirmar} autoFocus>
              Pedir troca
            </Botao>
            <Botao variante="secundario" onClick={() => setEscolhida(null)}>
              Agora não
            </Botao>
          </div>
        </div>
      )}

      {aviso && (
        <Aviso
          titulo="Pedido enviado"
          detalhe={`"${aviso}" está esperando um responsável aprovar.`}
          aoFechar={fecharAviso}
        />
      )}
    </main>
  );
}
