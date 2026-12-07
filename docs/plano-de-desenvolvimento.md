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

## Fase 1 · Fluxo principal (dias 4 a 8)

- [ ] Login do responsável, criar família, adicionar filho (RN-02, RN-03, RN-08, RN-25)
- [ ] Escolha de perfil da criança, sem PIN (RN-07)
- [ ] CRUD de tarefas na web dos pais (RN-22, RN-28)
- [ ] Meu dia em **Lista** no mobile, turno automático (RN-10, RN-10a, RN-10d)
- [ ] Concluir tarefa → fila de confirmação → aprovar (1 toque e lote) → pontos (RN-21, RN-31)
- [ ] Sincronização em tempo real entre os aparelhos

**Pronto quando:** a criança conclui no celular e o responsável aprova na web, com os pontos atualizando nos dois.

## Fase 2 · Experiência da criança e dos pais (dias 9 a 14)

- [ ] Tarefa guiada com etapas e temporizador (RN-11)
- [ ] Modo foco (RN-13, RT-25) e Preciso de ajuda (RN-16)
- [ ] Eu escolho: ordem e 1 de 3 (RN-12)
- [ ] Recompensas, Loja e troca com aprovação (RN-15, RN-23, RN-36)
- [ ] Progresso, habilidades e conquistas (RN-14, RN-33, RN-34)
- [ ] **Mapa**: imagem de fundo + marcadores por coordenadas, agrupamento e destaque (RN-10b, RN-10c, RT-27)
- [ ] Painel da semana (RN-20), agenda escolar com dados simulados da FIAP School (RN-26, RT-28)
- [ ] Vários responsáveis: convite e histórico (RN-04, RN-05, RN-24)

**Pronto quando:** todas as telas obrigatórias do briefing existem no mobile e na web.

## Fase 3 · Acessibilidade, temas e qualidade (dias 15 a 19)

- [ ] Preferências por criança aplicadas via tokens: 4 tamanhos, alto contraste, escuro, Lexend, modo simples, baixo estímulo (RN-40 a RN-44)
- [ ] Temas do mapa escolhidos pela criança (RN-45)
- [ ] Feedbacks, estados vazios e de erro (UX-03)
- [ ] Alertas: resumo diário + ajuda na hora (RN-27)
- [ ] Testes de componentes e de acessibilidade automatizados (axe), teste ponta a ponta do fluxo principal
- [ ] Deploy da web (Vercel) e build de preview do mobile (Expo)

**Pronto quando:** sem erros do axe nas telas principais e fluxo principal coberto por teste.

## Fase 4 · Folga, polimento e entrega (dias 20 em diante)

- [ ] Preencher a [matriz de rastreabilidade](rastreabilidade.md) (colunas Código e Teste)
- [ ] READMEs de cada app (como rodar)
- [ ] Roteiro e gravação do vídeo (máx. 15 min)
- [ ] Checklist de entrega: repositório público, sem `.env`, links em .txt (RT-40 a RT-44)

## Se o tempo apertar, corte nesta ordem

1. Versão web da área da criança (manter só a web dos pais)
2. Notificações push reais (mostrar o resumo dentro do app)
3. Temas Neon e Natal (manter o Clássico)
4. Convite por e-mail real (simular o aceite)

O fluxo principal, a acessibilidade e a Clean Architecture **não entram no corte**: são o centro da nota.

## Dicas

- **Imagens do mapa:** os protótipos já desenham a casa nos 3 temas. Dá para exportar o fundo como PNG a partir de `prototipo/fonte/gen2.py` (função `house_svg`) e usar direto no app. As coordenadas dos marcadores podem sair dos mesmos dados (`PINS`).
- Escreva os testes de domínio antes das telas: são rápidos e garantem as regras que o vídeo vai explicar.
