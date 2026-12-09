-- Painel da semana (RN-20): quando foi o último pedido de ajuda, para o destaque "há N min".
alter table public.execucoes add column ultima_ajuda_em timestamptz;

-- Agenda escolar (RN-26): índice para a linha do tempo por família e data.
create index if not exists eventos_escolares_familia_data on public.eventos_escolares (familia_id, data);
