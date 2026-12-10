-- RN-05: quem foi convidado vê os convites para o próprio e-mail antes de entrar na família.
create or replace function public.meus_convites()
returns table (id uuid, familia_id uuid, familia_nome text, criado_em timestamptz)
language sql stable security definer set search_path = public as $$
  select c.id, c.familia_id, f.nome, c.criado_em
  from convites c
  join familias f on f.id = c.familia_id
  where c.aceito_em is null
    and lower(c.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  order by c.criado_em desc
$$;

grant execute on function public.meus_convites() to authenticated;
