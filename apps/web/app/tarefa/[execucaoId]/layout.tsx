'use client';

import { useParams } from 'next/navigation';
import type { ReactNode } from 'react';
import { AreaDaCrianca } from '../../../components/area-da-crianca';
import { useDados } from '../../../lib/estado';

/** A tarefa guiada também segue as preferências da criança dona da tarefa (RN-40 a RN-44). */
export default function LayoutDaTarefa({ children }: { children: ReactNode }) {
  const { execucaoId } = useParams<{ execucaoId: string }>();
  const { dados: criancaId } = useDados(
    async (d) => (await d.execucoes.porId(execucaoId))?.criancaId ?? null,
    [execucaoId],
  );
  return <AreaDaCrianca criancaId={criancaId}>{children}</AreaDaCrianca>;
}
