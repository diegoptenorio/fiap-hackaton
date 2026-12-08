-- Tempo estimado da tarefa, base do temporizador visual da tarefa guiada (RN-11).
-- Sem valor, o app usa o padrão de 10 minutos (DURACAO_PADRAO_MINUTOS).
alter table public.tarefas
  add column duracao_minutos integer check (duracao_minutos between 1 and 180);
