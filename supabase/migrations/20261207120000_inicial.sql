-- Rumo · esquema inicial (Fase 0)
-- Cada família só enxerga os próprios dados (RLS). A criança usa a sessão aberta pelo responsável (RN-07).

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- família e pessoas
create table public.familias (
  id         uuid primary key default gen_random_uuid(),
  nome       text not null check (length(trim(nome)) > 0),
  criada_em  timestamptz not null default now()
);

create table public.responsaveis (
  id          uuid primary key default gen_random_uuid(),
  familia_id  uuid not null references public.familias(id) on delete cascade,
  user_id     uuid not null unique references auth.users(id) on delete cascade,
  nome        text not null,
  email       text not null,
  criado_em   timestamptz not null default now()
);

create table public.criancas (
  id          uuid primary key default gen_random_uuid(),
  familia_id  uuid not null references public.familias(id) on delete cascade,
  nome        text not null check (length(trim(nome)) > 0),
  nascimento  date,
  escola      text,
  turma       text,
  cor         text not null default '#3456D9',
  criada_em   timestamptz not null default now()
);

-- RN-05: convite para outro responsável (mesmas permissões, RN-04)
create table public.convites (
  id          uuid primary key default gen_random_uuid(),
  familia_id  uuid not null references public.familias(id) on delete cascade,
  email       text not null,
  criado_por  uuid not null references public.responsaveis(id) on delete cascade,
  criado_em   timestamptz not null default now(),
  aceito_em   timestamptz
);

-- ---------------------------------------------------------------- rotina
create table public.tarefas (
  id                 uuid primary key default gen_random_uuid(),
  familia_id         uuid not null references public.familias(id) on delete cascade,
  crianca_id         uuid not null references public.criancas(id) on delete cascade,
  titulo             text not null check (length(trim(titulo)) > 0),
  icone              text not null,
  categoria          text not null check (categoria in ('autocuidado','organizacao','estudos','casa')),
  local              text not null check (local in ('quarto','banheiro','cozinha','sala','fora')),
  etapas             text[] not null default '{}',
  recorrencia        smallint[] not null check (cardinality(recorrencia) > 0 and recorrencia <@ array[0,1,2,3,4,5,6]::smallint[]),
  horario            jsonb not null,
  nivel_confirmacao  text not null check (nivel_confirmacao in ('automatica','responsavel','foto')),
  pontos             integer not null check (pontos between 0 and 500),
  eu_escolho         jsonb,
  ativa              boolean not null default true,
  criada_em          timestamptz not null default now()
);

-- Uma ocorrência da tarefa num dia
create table public.execucoes (
  id                 uuid primary key default gen_random_uuid(),
  tarefa_id          uuid not null references public.tarefas(id) on delete cascade,
  crianca_id         uuid not null references public.criancas(id) on delete cascade,
  familia_id         uuid not null references public.familias(id) on delete cascade,
  data               date not null,
  status             text not null default 'pendente' check (status in ('pendente','aguardando','confirmada')),
  pontos             integer not null check (pontos >= 0),
  etapas_concluidas  integer not null default 0 check (etapas_concluidas >= 0),
  foto_url           text,
  opcao_escolhida    text,
  concluida_em       timestamptz,
  confirmada_em      timestamptz,
  confirmada_por     text,          -- id do responsável ou 'automatica'
  pedidos_de_ajuda   integer not null default 0,
  unique (tarefa_id, data)
);
create index execucoes_fila on public.execucoes (familia_id, status);
create index execucoes_dia on public.execucoes (crianca_id, data);

-- ---------------------------------------------------------------- pontos e loja
-- RN-32: saldo nunca negativo (garantido também no banco)
create table public.carteiras (
  crianca_id  uuid primary key references public.criancas(id) on delete cascade,
  familia_id  uuid not null references public.familias(id) on delete cascade,
  disponivel  integer not null default 0 check (disponivel >= 0),
  reservado   integer not null default 0 check (reservado >= 0)
);

create table public.recompensas (
  id          uuid primary key default gen_random_uuid(),
  familia_id  uuid not null references public.familias(id) on delete cascade,
  titulo      text not null,
  icone       text not null,
  custo       integer not null check (custo > 0),
  ativa       boolean not null default true
);

create table public.trocas (
  id             uuid primary key default gen_random_uuid(),
  familia_id     uuid not null references public.familias(id) on delete cascade,
  crianca_id     uuid not null references public.criancas(id) on delete cascade,
  recompensa_id  uuid not null references public.recompensas(id) on delete restrict,
  custo          integer not null check (custo > 0),
  status         text not null default 'aguardando' check (status in ('aguardando','aprovada','recusada')),
  pedida_em      timestamptz not null default now(),
  decidida_em    timestamptz,
  decidida_por   uuid references public.responsaveis(id)
);

-- ---------------------------------------------------------------- escola, histórico, avisos, preferências
create table public.eventos_escolares (
  id          uuid primary key default gen_random_uuid(),
  familia_id  uuid not null references public.familias(id) on delete cascade,
  crianca_id  uuid not null references public.criancas(id) on delete cascade,
  tipo        text not null check (tipo in ('prova','entrega','evento','acao')),
  titulo      text not null,
  detalhe     text,
  data        date not null,
  hora        time,
  origem      text not null default 'manual' check (origem in ('fiap_school','manual'))  -- RN-26, RT-28
);

-- RN-24: quem aprovou o quê
create table public.historico (
  id              bigint generated always as identity primary key,
  familia_id      uuid not null references public.familias(id) on delete cascade,
  responsavel_id  text not null,
  acao            text not null,
  alvo_id         text not null,
  descricao       text not null,
  em              timestamptz not null default now()
);

-- RN-16 / RN-27: avisos para os responsáveis (ajuda chega na hora)
create table public.avisos (
  id          bigint generated always as identity primary key,
  familia_id  uuid not null references public.familias(id) on delete cascade,
  crianca_id  uuid references public.criancas(id) on delete cascade,
  tipo        text not null check (tipo in ('ajuda','resumo')),
  dados       jsonb not null default '{}',
  criado_em   timestamptz not null default now(),
  lido_em     timestamptz
);

-- RN-40 a RN-45: preferências por criança
create table public.preferencias (
  crianca_id  uuid primary key references public.criancas(id) on delete cascade,
  familia_id  uuid not null references public.familias(id) on delete cascade,
  dados       jsonb not null default '{}'
);

-- ---------------------------------------------------------------- familia_id automático
-- Os adaptadores não precisam enviar familia_id: ele vem da tarefa ou da criança.
create or replace function public.preencher_familia_pela_tarefa() returns trigger
language plpgsql as $$
begin
  select familia_id into new.familia_id from public.tarefas where id = new.tarefa_id;
  return new;
end $$;

create or replace function public.preencher_familia_pela_crianca() returns trigger
language plpgsql as $$
begin
  select familia_id into new.familia_id from public.criancas where id = new.crianca_id;
  return new;
end $$;

create trigger execucoes_familia before insert or update on public.execucoes
  for each row execute function public.preencher_familia_pela_tarefa();
create trigger carteiras_familia before insert or update on public.carteiras
  for each row execute function public.preencher_familia_pela_crianca();
create trigger trocas_familia before insert or update on public.trocas
  for each row execute function public.preencher_familia_pela_crianca();
create trigger preferencias_familia before insert or update on public.preferencias
  for each row execute function public.preencher_familia_pela_crianca();

-- ---------------------------------------------------------------- segurança (RLS)
create or replace function public.minhas_familias() returns setof uuid
language sql stable security definer set search_path = public as $$
  select familia_id from public.responsaveis where user_id = auth.uid()
$$;

do $$
declare t text;
begin
  foreach t in array array['criancas','convites','tarefas','execucoes','carteiras','recompensas','trocas',
                           'eventos_escolares','historico','avisos','preferencias']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format(
      'create policy familia_%1$s on public.%1$I for all to authenticated
         using (familia_id in (select public.minhas_familias()))
         with check (familia_id in (select public.minhas_familias()))', t);
  end loop;
end $$;

alter table public.familias enable row level security;
create policy familia_familias on public.familias for select to authenticated
  using (id in (select public.minhas_familias()));
create policy familia_familias_update on public.familias for update to authenticated
  using (id in (select public.minhas_familias()));

alter table public.responsaveis enable row level security;
create policy familia_responsaveis on public.responsaveis for select to authenticated
  using (familia_id in (select public.minhas_familias()));

-- ---------------------------------------------------------------- funções de cadastro (RN-08, RN-05)
-- Cria a família e o primeiro responsável (quem está logado).
create or replace function public.criar_familia(nome_familia text, nome_responsavel text)
returns uuid language plpgsql security definer set search_path = public as $$
declare nova uuid;
begin
  if auth.uid() is null then raise exception 'É preciso estar logado.'; end if;
  if exists (select 1 from responsaveis where user_id = auth.uid()) then
    raise exception 'Este usuário já pertence a uma família.';
  end if;
  insert into familias (nome) values (nome_familia) returning id into nova;
  insert into responsaveis (familia_id, user_id, nome, email)
    values (nova, auth.uid(), nome_responsavel, coalesce(auth.jwt() ->> 'email', ''));
  return nova;
end $$;

-- Aceita um convite enviado para o e-mail de quem está logado.
create or replace function public.aceitar_convite(convite uuid, nome_responsavel text)
returns uuid language plpgsql security definer set search_path = public as $$
declare c convites;
begin
  select * into c from convites where id = convite and aceito_em is null;
  if c.id is null then raise exception 'Convite não encontrado ou já usado.'; end if;
  if lower(c.email) <> lower(coalesce(auth.jwt() ->> 'email', '')) then
    raise exception 'Este convite foi enviado para outro e-mail.';
  end if;
  insert into responsaveis (familia_id, user_id, nome, email) values (c.familia_id, auth.uid(), nome_responsavel, c.email);
  update convites set aceito_em = now() where id = c.id;
  return c.familia_id;
end $$;

-- ---------------------------------------------------------------- tempo real (aprovação sincronizada)
alter publication supabase_realtime add table public.execucoes, public.carteiras, public.trocas, public.avisos;
