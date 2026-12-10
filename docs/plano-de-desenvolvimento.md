# Plano de desenvolvimento

> 1 desenvolvedor · 2 a 4 semanas. O plano conta com **3 semanas de desenvolvimento + 1 de folga** para polimento e vídeo.
> Regra de ouro: **fatia vertical primeiro**. O fluxo principal funcionando de ponta a ponta (tarefa → aprovação → pontos → loja) vale mais que telas soltas bonitas.

## Stack

Monorepo TypeScript: **Next.js** (web) + **Expo** (mobile) + **Supabase** (dados, login, tempo real), com domínio, casos de uso e tokens compartilhados. Detalhes em [`produto/regras-tecnicas.md`](produto/regras-tecnicas.md).

```
apps/web/            Next.js
apps/mobile/         Expo
packages/domain/     entidades e regras puras (sem React, sem Supabase)
packages/application/ casos de uso + interfaces (portas) dos repositórios
packages/infra/      adaptadores Supabase e em memória (para testes)
packages/tokens/     cores, tipografia, espaçamento, temas
supabase/            migrations, políticas de acesso (RLS), seed
```

## Fase 0 · Fundação (dias 1 a 3)

- [x] Monorepo (pnpm workspaces + Turborepo), TypeScript estrito, ESLint, Prettier
- [x] `packages/domain`: Tarefa, Etapa, Confirmação, Pontos, Troca, Habilidade; regras RN-28, RN-31, RN-32, RN-35, RN-36 com **testes unitários**
- [x] `packages/application`: casos de uso `ConcluirTarefa`, `AprovarTarefas`, `SolicitarTroca`, `AprovarTroca` + portas
- [x] `packages/infra`: repositório em memória (testes) e Supabase
- [x] Supabase: tabelas, RLS por família, seed com a família Souza do protótipo
- [x] `apps/web` e `apps/mobile` criados, lendo os tokens
- [x] **CI** no GitHub Actions: lint, typecheck, testes, build (RT-31)

**Pronto quando:** CI verde e os testes de domínio passando.

> Status: código escrito e validado (66 testes, tipos e banco num Postgres local). Falta rodar `pnpm install` e ver o CI verde no GitHub.

## Estratégia: telas primeiro, integração depois

As telas são construídas com **dados de exemplo salvos no aparelho** (localStorage na web, AsyncStorage no mobile), usando os mesmos casos de uso que vão rodar com o Supabase. A integração é só trocar o adaptador em `criarDependencias()` de cada app (RT-12): nenhuma tela muda.

Enquanto não há servidor, **cada app tem as duas áreas** (criança e responsável) com troca de perfil, para demonstrar o fluxo completo num aparelho só.

## Fase 1 · Fluxo principal com dados de exemplo (dias 4 a 8)

- [x] Adaptador local persistente (memória + localStorage / AsyncStorage) e botão "restaurar dados de exemplo"
- [x] Navegação: escolha de perfil (criança sem PIN, RN-07) e "Entrar como responsável"
- [x] Criança: Meu dia em **Lista** com turno automático e destaque "Agora" (RN-10, RN-10a, RN-10d)
- [x] Criança: concluir tarefa, inclusive com foto simulada (RN-28)
- [x] Responsável: fila de confirmação com aprovação em 1 toque, em lote e desfazer (RN-21, RN-31)
- [x] Responsável: CRUD de tarefas (RN-22)
- [x] Mobile primeiro; web com as mesmas telas em seguida

**Pronto quando:** num mesmo aparelho, a Bia conclui, a Ana aprova e os pontos aparecem — no mobile e na web.

> Status: concluída. Mobile (Expo Router) e web (Next.js) com o mesmo fluxo; textos e formulário compartilhados em `packages/apresentacao`.

## Fase 2 · Telas obrigatórias com dados de exemplo (dias 9 a 14)

- [x] Tarefa guiada com etapas e temporizador (RN-11); tempo estimado por tarefa, dividido entre as etapas
- [x] Modo foco (RN-13, RT-25) e Preciso de ajuda (RN-16); tela acesa durante o foco
- [x] Eu escolho: 1 de 3 antes de começar (RN-12); a escolha da ordem fica para depois
- [x] Loja e troca com aprovação dos responsáveis na fila (RN-15, RN-21, RN-36)
- [x] Cadastro de recompensas pelos responsáveis: criar, editar custo e ocultar da loja (RN-23)
- [x] Progresso, habilidades, conquistas e semana (RN-14, RN-33, RN-34)
- [x] **Mapa**: imagem de fundo + marcadores por coordenadas, agrupamento e destaque (RN-10b, RN-10c, RT-27)
- [x] Painel da semana (RN-20) e agenda escolar com sincronização simulada da FIAP School e cadastro manual (RN-26, RT-28)
- [x] Família: filhos (perfil e preferências), responsáveis, convite simulado e histórico (RN-04, RN-05, RN-24, RN-25)
- [x] Preferências de acessibilidade aplicadas via tokens nas telas da criança (RN-40 a RN-44): cores e contraste, tamanho do texto, Lexend, modo simples e movimento reduzido (inclui o do sistema); temas do mapa (RN-45). Sons: o app ainda não toca sons, a preferência fica guardada
- [x] Feedbacks, estados vazios e de erro (UX-03): carregando, falha com "Tentar de novo", não encontrado, aviso de erro nas ações e aviso de sem conexão na web

**Pronto quando:** todas as telas obrigatórias do briefing funcionam com dados de exemplo, no mobile e na web.

## Fase 3 · Integração e qualidade (dias 15 a 19)

- [ ] Projeto no Supabase: aplicar `supabase/migrations` e `supabase/seed.sql`
- [ ] Login do responsável, criar família, adicionar filho e aceitar convite (RN-02, RN-03, RN-05, RN-08)
- [ ] Trocar o adaptador local por `dependenciasSupabase` nos dois apps
- [ ] Sincronização em tempo real entre aparelhos (aprovação, pontos, ajuda)
- [ ] Alertas: resumo diário + ajuda na hora (RN-27)
- [ ] Testes de componentes, de acessibilidade (axe) e ponta a ponta do fluxo principal
- [ ] Deploy da web (Vercel) e build de preview do mobile (Expo)

**Pronto quando:** a criança conclui no celular e o responsável aprova na web, com tudo sincronizado.

## Fase 4 · Folga, polimento e entrega (dias 20 em diante)

- [ ] Preencher a [matriz de rastreabilidade](rastreabilidade.md) (colunas Código e Teste)
- [ ] READMEs de cada app (como rodar)
- [ ] Roteiro e gravação do vídeo (máx. 15 min)
- [ ] Checklist de entrega: repositório público, sem `.env`, links em .txt (RT-40 a RT-44)

## Se o tempo apertar, corte nesta ordem

1. Versão web da área da criança (manter só a web dos pais)
2. Sincronização em tempo real (atualizar ao abrir a tela)
3. Notificações push reais (mostrar o resumo dentro do app)
4. Temas Clássico e Natal, cada um com ilustração de manhã, tarde e noite pela hora do aparelho (o Neon e a Noite estrelada deixaram de ser temas)
5. Convite por e-mail real (simular o aceite)

O fluxo principal, a acessibilidade e a Clean Architecture **não entram no corte**: são o centro da nota.

## Dicas

- **Imagens do mapa:** os protótipos já desenham a casa nos 3 temas. Dá para exportar o fundo como PNG a partir de `prototipo/fonte/gen2.py` (função `house_svg`) e usar direto no app. As coordenadas dos marcadores podem sair dos mesmos dados (`PINS`).
- Escreva os testes de domínio antes das telas: são rápidos e garantem as regras que o vídeo vai explicar.
