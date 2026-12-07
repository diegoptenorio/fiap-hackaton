-- Dados de exemplo: Família Souza (os mesmos de packages/infra/src/memoria/dados-de-exemplo.ts).
-- Os responsáveis (Ana e Carlos) entram pelo app: crie a conta e rode
--   select public.vincular_exemplo();
-- logado, para entrar nesta família.

insert into public.familias (id, nome) values ('00000000-0000-4000-8000-000000000001', 'Família Souza');

insert into public.criancas (id, familia_id, nome, nascimento, escola, turma, cor) values
  ('00000000-0000-4000-8000-0000000000b1', '00000000-0000-4000-8000-000000000001', 'Bia',  '2017-03-14', 'FIAP School', '5º ano B', '#3456D9'),
  ('00000000-0000-4000-8000-0000000000b2', '00000000-0000-4000-8000-000000000001', 'Theo', '2012-06-02', 'FIAP School', '9º ano A', '#12805F');

insert into public.carteiras (crianca_id, familia_id, disponivel) values
  ('00000000-0000-4000-8000-0000000000b1', '00000000-0000-4000-8000-000000000001', 240),
  ('00000000-0000-4000-8000-0000000000b2', '00000000-0000-4000-8000-000000000001', 180);

insert into public.tarefas (id, familia_id, crianca_id, titulo, icone, categoria, local, etapas, recorrencia, horario, nivel_confirmacao, pontos, eu_escolho) values
  ('a0000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-0000000000b1','Arrumar a cama','🛏️','organizacao','quarto','{}','{0,1,2,3,4,5,6}','{"tipo":"turno","turno":"manha"}','automatica',5,null),
  ('a0000000-0000-4000-8000-000000000002','00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-0000000000b1','Escovar os dentes','🪥','autocuidado','banheiro','{"Pegar escova e pasta","Escovar os dentes de cima","Escovar os dentes de baixo","Enxaguar"}','{0,1,2,3,4,5,6}','{"tipo":"turno","turno":"manha"}','responsavel',10,null),
  ('a0000000-0000-4000-8000-000000000003','00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-0000000000b1','Lição de casa','📚','estudos','sala','{"Separar o material","Fazer os exercícios"}','{1,2,3,4,5}','{"tipo":"hora","hora":"16:00"}','foto',20,null),
  ('a0000000-0000-4000-8000-000000000004','00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-0000000000b1','Leitura','📖','estudos','sala','{}','{1,3,5}','{"tipo":"hora","hora":"17:30"}','responsavel',15,'{"modo":"opcoes","opcoes":["Contos de dinossauros","Revista de ciências","Aventura na floresta"]}'),
  ('a0000000-0000-4000-8000-000000000005','00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-0000000000b1','Lavar a louça do lanche','🍽️','casa','cozinha','{}','{1,2,3,4,5}','{"tipo":"turno","turno":"tarde"}','responsavel',10,null),
  ('a0000000-0000-4000-8000-000000000006','00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-0000000000b1','Guardar as compras','🛒','casa','cozinha','{}','{3}','{"tipo":"turno","turno":"tarde"}','responsavel',10,null),
  ('a0000000-0000-4000-8000-000000000007','00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-0000000000b1','Ajudar no jantar','🥕','casa','cozinha','{}','{0,1,2,3,4,5,6}','{"tipo":"hora","hora":"17:45"}','responsavel',15,null),
  ('a0000000-0000-4000-8000-000000000008','00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-0000000000b1','Regar as plantas','🪴','casa','fora','{}','{2,4}','{"tipo":"hora","hora":"17:00"}','automatica',5,null),
  ('a0000000-0000-4000-8000-000000000009','00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-0000000000b1','Tomar banho','🚿','autocuidado','banheiro','{}','{0,1,2,3,4,5,6}','{"tipo":"turno","turno":"noite"}','responsavel',10,null);

insert into public.recompensas (id, familia_id, titulo, icone, custo, ativa) values
  ('b0000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-000000000001','Escolher o filme de sexta','🎬',50,true),
  ('b0000000-0000-4000-8000-000000000002','00000000-0000-4000-8000-000000000001','Pizza em família','🍕',80,true),
  ('b0000000-0000-4000-8000-000000000003','00000000-0000-4000-8000-000000000001','1h extra de videogame','🎮',120,true),
  ('b0000000-0000-4000-8000-000000000004','00000000-0000-4000-8000-000000000001','Passeio no parque','🌳',150,true),
  ('b0000000-0000-4000-8000-000000000005','00000000-0000-4000-8000-000000000001','Acampar na sala','⛺',270,false);

insert into public.eventos_escolares (familia_id, crianca_id, tipo, titulo, detalhe, data, origem) values
  ('00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-0000000000b1','entrega','Trabalho de ciências','5º ano B', current_date + 1, 'fiap_school'),
  ('00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-0000000000b1','prova','Prova de inglês','Unidades 3 e 4', current_date + 2, 'fiap_school'),
  ('00000000-0000-4000-8000-000000000001','00000000-0000-4000-8000-0000000000b2','acao','Excursão ao museu','Autorização até quinta', current_date + 2, 'fiap_school');

-- Atalho só para desenvolvimento: põe o usuário logado como responsável da família de exemplo.
create or replace function public.vincular_exemplo() returns void
language sql security definer set search_path = public as $$
  insert into responsaveis (familia_id, user_id, nome, email)
  values ('00000000-0000-4000-8000-000000000001', auth.uid(), coalesce(auth.jwt() ->> 'email', 'dev'), coalesce(auth.jwt() ->> 'email', ''))
  on conflict (user_id) do nothing
$$;
