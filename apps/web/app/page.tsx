import { carregarMeuDia } from '@rumo/application';
import { FAMILIA_EXEMPLO } from '@rumo/infra';
import type { Turno } from '@rumo/domain';
import { criarDependencias } from '../lib/dependencias';
import styles from './page.module.css';

const NOME_DO_TURNO: Record<Turno, string> = { manha: 'Manhã', tarde: 'Tarde', noite: 'Noite' };
const STATUS = { pendente: 'Pendente', aguardando: 'A confirmar', confirmada: 'Feita' } as const;

/** Fase 0: prova que web → casos de uso → domínio → adaptador estão ligados. */
export default async function Inicio() {
  const deps = criarDependencias();
  const bia = FAMILIA_EXEMPLO.criancas[0];
  const dia = await carregarMeuDia(deps)(bia.id);
  const carteira = await deps.carteiras.daCrianca(bia.id);

  return (
    <main className={styles.pagina}>
      <header className={styles.topo}>
        <h1>Rumo</h1>
        <p>
          Meu dia de {bia.nome} · {NOME_DO_TURNO[dia.turnoAtual]} · ★ {carteira.disponivel}
        </p>
      </header>

      {dia.agora && (
        <section className={styles.agora} aria-label="Agora">
          <span className={styles.icone} aria-hidden>
            {dia.agora.tarefa.icone}
          </span>
          <div>
            <small>Agora</small>
            <h2>{dia.agora.tarefa.titulo}</h2>
          </div>
        </section>
      )}

      <ul className={styles.lista}>
        {dia.atividades.map((a) => (
          <li key={a.execucao.id} className={styles.item}>
            <span className={styles.icone} aria-hidden>
              {a.tarefa.icone}
            </span>
            <span className={styles.titulo}>
              {a.tarefa.titulo}
              <small>
                {NOME_DO_TURNO[a.turno]}
                {a.tarefa.horario.tipo === 'hora' ? ` · ${a.tarefa.horario.hora}` : ''}
              </small>
            </span>
            <span className={styles.status}>{STATUS[a.execucao.status]}</span>
          </li>
        ))}
        {dia.atividades.length === 0 && <li className={styles.item}>Nenhuma atividade hoje.</li>}
      </ul>
    </main>
  );
}
