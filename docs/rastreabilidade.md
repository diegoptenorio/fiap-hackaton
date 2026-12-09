# Matriz de rastreabilidade

> Onde cada requisito do briefing é atendido. A coluna **Código** e a coluna **Teste** serão preenchidas durante a implementação.
> Requisitos em [`produto/regras-de-negocio.md`](produto/regras-de-negocio.md) e [`produto/diretrizes-ux-acessibilidade.md`](produto/diretrizes-ux-acessibilidade.md).

## Área da criança

| ID | Requisito | Telas | Código | Teste |
|---|---|---|---|---|
| RN-03 | Cadastro e login inicial feitos por um responsável | [App do aluno · Quem está usando](prototipo/telas/aluno-01-quem-esta-usando.png)<br>[App dos responsáveis · Criar conta](prototipo/telas/responsaveis-01-criar-conta.png) | — | — |
| RN-10 | Meu dia: linha do tempo, uma atividade em destaque | [App do aluno · Mapa](prototipo/telas/aluno-02-mapa.png)<br>[App do aluno · Lista](prototipo/telas/aluno-08-lista.png)<br>[Versão Web · Meu dia](prototipo/telas/web-05-meu-dia.png) | `packages/domain/src/meu-dia.ts` · `packages/application/src/casos-de-uso/meu-dia.ts` | `packages/domain/test/meu-dia.test.ts` · `packages/application/test/casos-de-uso.test.ts` |
| RN-11 | Tarefa guiada: etapas e temporizador visual | [App do aluno · Tarefa guiada](prototipo/telas/aluno-10-tarefa-guiada.png) | `packages/domain/src/execucao.ts` · `packages/domain/src/temporizador.ts` · `packages/apresentacao/src/tarefa-guiada.ts` · `apps/*/…/tarefa/[execucaoId]` | `packages/domain/test/execucao.test.ts` · `packages/domain/test/temporizador.test.ts` · `packages/apresentacao/test/tarefa-guiada.test.ts` |
| RN-12 | Eu escolho: ordem ou 1 entre 3 opções | [App do aluno · Cômodo agrupado aberto](prototipo/telas/aluno-03-comodo-agrupado-aberto.png)<br>[App do aluno · Eu escolho](prototipo/telas/aluno-09-eu-escolho.png)<br>[App dos responsáveis · Nova tarefa (2/2)](prototipo/telas/responsaveis-11-nova-tarefa-2-2.png) | `packages/domain/src/tarefa.ts` · `packages/domain/src/execucao.ts` | `packages/domain/test/tarefa.test.ts` · `packages/domain/test/execucao.test.ts` |
| RN-13 | Modo foco | [App do aluno · Modo foco](prototipo/telas/aluno-12-modo-foco.png)<br>[Versão Web · Modo foco](prototipo/telas/web-06-modo-foco.png) | `packages/domain/src/temporizador.ts` · `packages/apresentacao/src/tarefa-guiada.ts` · `apps/*/…/tarefa/[execucaoId]` | `packages/domain/test/temporizador.test.ts` · `packages/apresentacao/test/tarefa-guiada.test.ts` |
| RN-14 | Meu progresso | [App do aluno · Progresso](prototipo/telas/aluno-14-progresso.png) | `packages/domain/src/progresso.ts` · `packages/application/src/casos-de-uso/progresso-e-loja.ts` · `apps/*/…/crianca/[id]/progresso` | `packages/domain/test/progresso.test.ts` · `packages/application/test/progresso-e-loja.test.ts` |
| RN-15 | Loja de trocas | [App do aluno · Loja de trocas](prototipo/telas/aluno-15-loja-de-trocas.png) | `packages/domain/src/troca.ts` · `packages/application/src/casos-de-uso/trocas.ts` · `packages/application/src/casos-de-uso/progresso-e-loja.ts` · `apps/*/…/crianca/[id]/loja` | `packages/domain/test/carteira-troca.test.ts` · `packages/application/test/casos-de-uso.test.ts` · `packages/application/test/progresso-e-loja.test.ts` |
| RN-16 | Preciso de ajuda, sem punição | [App do aluno · Preciso de ajuda](prototipo/telas/aluno-11-preciso-de-ajuda.png)<br>[App dos responsáveis · Painel da semana](prototipo/telas/responsaveis-06-painel-da-semana.png)<br>[Versão Web · Semana](prototipo/telas/web-01-semana.png) | `packages/domain/src/execucao.ts` · `packages/application/src/casos-de-uso/concluir-tarefa.ts` | `packages/domain/test/execucao.test.ts` · `packages/application/test/casos-de-uso.test.ts` |

## Área dos pais

| ID | Requisito | Telas | Código | Teste |
|---|---|---|---|---|
| RN-02 | Login com e-mail e senha | [App dos responsáveis · Login](prototipo/telas/responsaveis-05-login.png) | — | — |
| RN-20 | Painel da semana | [App dos responsáveis · Painel da semana](prototipo/telas/responsaveis-06-painel-da-semana.png)<br>[Versão Web · Semana](prototipo/telas/web-01-semana.png) | `packages/domain/src/semana.ts` · `packages/application/src/casos-de-uso/painel.ts` · `apps/*/…/responsavel/(index|semana)` | `packages/domain/test/agenda-semana.test.ts` · `packages/application/test/painel-agenda.test.ts` |
| RN-21 | Fila de confirmação (1 toque ou lote) | [App dos responsáveis · Fila de confirmação](prototipo/telas/responsaveis-07-fila-de-confirmacao.png)<br>[App dos responsáveis · Aprovação em lote](prototipo/telas/responsaveis-08-aprovacao-em-lote.png)<br>[App dos responsáveis · Aprovação feita](prototipo/telas/responsaveis-20-aprovacao-feita.png)<br>[Versão Web · Semana](prototipo/telas/web-01-semana.png)<br>[Versão Web · Aprovar](prototipo/telas/web-02-aprovar.png) | `packages/application/src/casos-de-uso/aprovar-tarefas.ts` | `packages/application/test/casos-de-uso.test.ts` |
| RN-22 | CRUD de tarefas | [App dos responsáveis · Tarefas](prototipo/telas/responsaveis-09-tarefas.png)<br>[App dos responsáveis · Nova tarefa (1/2)](prototipo/telas/responsaveis-10-nova-tarefa-1-2.png)<br>[App dos responsáveis · Nova tarefa (2/2)](prototipo/telas/responsaveis-11-nova-tarefa-2-2.png)<br>[App dos responsáveis · Tarefa salva](prototipo/telas/responsaveis-22-tarefa-salva.png)<br>[Versão Web · Rotina](prototipo/telas/web-03-rotina.png) | `packages/domain/src/tarefa.ts` · `packages/application/src/casos-de-uso/salvar-tarefa.ts` | `packages/domain/test/tarefa.test.ts` |
| RN-23 | Recompensas e experiências | [App do aluno · Loja de trocas](prototipo/telas/aluno-15-loja-de-trocas.png)<br>[App dos responsáveis · Recompensas](prototipo/telas/responsaveis-13-recompensas.png) | `packages/domain/src/troca.ts` · `packages/application/src/casos-de-uso/recompensas.ts` · `apps/*/…/responsavel/recompensas` | `packages/application/test/recompensas.test.ts` |
| RN-24 | Vários responsáveis e histórico | [App dos responsáveis · Família](prototipo/telas/responsaveis-14-familia.png)<br>[App dos responsáveis · Convidar responsável](prototipo/telas/responsaveis-15-convidar-responsavel.png)<br>[App dos responsáveis · Histórico de aprovações](prototipo/telas/responsaveis-16-historico-de-aprovacoes.png) | `packages/application/src/casos-de-uso/aprovar-tarefas.ts` · `packages/application/src/casos-de-uso/trocas.ts` · tabela `historico` | `packages/application/test/casos-de-uso.test.ts` |
| RN-25 | Gestão de crianças | [App dos responsáveis · Adicionar filho](prototipo/telas/responsaveis-02-adicionar-filho.png)<br>[App dos responsáveis · Família](prototipo/telas/responsaveis-14-familia.png) | — | — |
| RN-26 | Agenda escolar | [App do aluno · Mapa](prototipo/telas/aluno-02-mapa.png)<br>[App do aluno · Lista](prototipo/telas/aluno-08-lista.png)<br>[App dos responsáveis · Adicionar filho](prototipo/telas/responsaveis-02-adicionar-filho.png)<br>[App dos responsáveis · Painel da semana](prototipo/telas/responsaveis-06-painel-da-semana.png)<br>[App dos responsáveis · Agenda escolar](prototipo/telas/responsaveis-12-agenda-escolar.png) | `packages/domain/src/agenda.ts` · `packages/application/src/casos-de-uso/agenda.ts` · `apps/*/…/responsavel/agenda` · `apps/mobile/src/telas/agenda-escolar.tsx` | `packages/domain/test/agenda-semana.test.ts` · `packages/application/test/painel-agenda.test.ts` |
| RN-27 | Alertas úteis | [App dos responsáveis · Alertas: notificação](prototipo/telas/responsaveis-18-alertas-notificacao.png)<br>[App dos responsáveis · Alertas: configuração](prototipo/telas/responsaveis-19-alertas-configuracao.png) | — | — |

## Personalização

| ID | Requisito | Telas | Código | Teste |
|---|---|---|---|---|
| RN-40 | Tamanho da fonte (4 níveis) | [App do aluno · Alto contraste + fonte nível 4 + modo simples](prototipo/telas/aluno-16-alto-contraste-fonte-nivel-4-modo-simples.png)<br>[App dos responsáveis · Adicionar filho](prototipo/telas/responsaveis-02-adicionar-filho.png)<br>[App dos responsáveis · Preferências do filho](prototipo/telas/responsaveis-17-preferencias-do-filho.png)<br>[Versão Web · Preferências do filho](prototipo/telas/web-04-preferencias-do-filho.png) | — | — |
| RN-41 | Contraste e tema claro/escuro | [App do aluno · Alto contraste + fonte nível 4 + modo simples](prototipo/telas/aluno-16-alto-contraste-fonte-nivel-4-modo-simples.png)<br>[App do aluno · Tema escuro + fonte para dislexia](prototipo/telas/aluno-17-tema-escuro-fonte-para-dislexia.png)<br>[App dos responsáveis · Adicionar filho](prototipo/telas/responsaveis-02-adicionar-filho.png)<br>[App dos responsáveis · Preferências do filho](prototipo/telas/responsaveis-17-preferencias-do-filho.png)<br>[Versão Web · Preferências do filho](prototipo/telas/web-04-preferencias-do-filho.png) | — | — |
| RN-42 | Fonte para dislexia | [App do aluno · Tema escuro + fonte para dislexia](prototipo/telas/aluno-17-tema-escuro-fonte-para-dislexia.png)<br>[App dos responsáveis · Adicionar filho](prototipo/telas/responsaveis-02-adicionar-filho.png)<br>[App dos responsáveis · Preferências do filho](prototipo/telas/responsaveis-17-preferencias-do-filho.png)<br>[Versão Web · Preferências do filho](prototipo/telas/web-04-preferencias-do-filho.png) | — | — |
| RN-43 | Modo simples | [App do aluno · Alto contraste + fonte nível 4 + modo simples](prototipo/telas/aluno-16-alto-contraste-fonte-nivel-4-modo-simples.png)<br>[App dos responsáveis · Adicionar filho](prototipo/telas/responsaveis-02-adicionar-filho.png)<br>[App dos responsáveis · Preferências do filho](prototipo/telas/responsaveis-17-preferencias-do-filho.png)<br>[Versão Web · Preferências do filho](prototipo/telas/web-04-preferencias-do-filho.png) | — | — |
| RN-44 | Baixo estímulo | [App dos responsáveis · Adicionar filho](prototipo/telas/responsaveis-02-adicionar-filho.png)<br>[App dos responsáveis · Preferências do filho](prototipo/telas/responsaveis-17-preferencias-do-filho.png)<br>[Versão Web · Preferências do filho](prototipo/telas/web-04-preferencias-do-filho.png) | `packages/domain/src/preferencias.ts` | `packages/domain/test/meu-dia.test.ts` |

## Acessibilidade

| ID | Requisito | Telas | Código | Teste |
|---|---|---|---|---|
| UX-01 | Legibilidade (fonte, contraste, espaçamento) | [App do aluno · Alto contraste + fonte nível 4 + modo simples](prototipo/telas/aluno-16-alto-contraste-fonte-nivel-4-modo-simples.png) | `packages/tokens/src/index.ts` | `packages/tokens/test/contraste.test.ts` (WCAG AA/AAA) |
| UX-02 | Áreas clicáveis ampliadas | [App do aluno · Quem está usando](prototipo/telas/aluno-01-quem-esta-usando.png)<br>[App do aluno · Tarefa guiada](prototipo/telas/aluno-10-tarefa-guiada.png)<br>[App dos responsáveis · Login](prototipo/telas/responsaveis-05-login.png) | `packages/tokens` (toque.minimo = 44) | — |
| UX-03 | Feedback após cada ação | [App do aluno · Confirmar troca](prototipo/telas/aluno-18-confirmar-troca.png)<br>[App do aluno · Pedido enviado](prototipo/telas/aluno-19-pedido-enviado.png)<br>[App do aluno · Dia concluído](prototipo/telas/aluno-20-dia-concluido.png)<br>[App dos responsáveis · Aprovação feita](prototipo/telas/responsaveis-20-aprovacao-feita.png)<br>[App dos responsáveis · Fila vazia](prototipo/telas/responsaveis-21-fila-vazia.png) | — | — |
| UX-04 | Redução de complexidade visual | [App do aluno · Alto contraste + fonte nível 4 + modo simples](prototipo/telas/aluno-16-alto-contraste-fonte-nivel-4-modo-simples.png)<br>[App do aluno · Lista](prototipo/telas/aluno-08-lista.png) | — | — |
| UX-05 | Animações suaves e controláveis | Descrito no vídeo (protótipo estático) | `packages/domain/src/preferencias.ts` (animacoesLigadas) · `packages/tokens` (duracao) | `packages/domain/test/meu-dia.test.ts` |
| UX-06 | Coerência Web e Mobile | [Versão Web · Semana](prototipo/telas/web-01-semana.png)<br>[Versão Web · Meu dia](prototipo/telas/web-05-meu-dia.png) | `packages/tokens` usado por `apps/web` e `apps/mobile` | — |

## Decisões do grupo (extras)

| ID | Requisito | Telas | Código | Teste |
|---|---|---|---|---|
| RN-07 | Sem PIN para a criança | [App do aluno · Quem está usando](prototipo/telas/aluno-01-quem-esta-usando.png)<br>[App dos responsáveis · Login](prototipo/telas/responsaveis-05-login.png) | — | — |
| RN-08 | Primeiro acesso guiado | [App dos responsáveis · Criar conta](prototipo/telas/responsaveis-01-criar-conta.png)<br>[App dos responsáveis · Primeiros passos](prototipo/telas/responsaveis-03-primeiros-passos.png) | — | — |
| RN-10a | Turno automático | [App do aluno · Mapa](prototipo/telas/aluno-02-mapa.png)<br>[App do aluno · Lista](prototipo/telas/aluno-08-lista.png) | `packages/domain/src/turno.ts` | `packages/domain/test/turno.test.ts` |
| RN-10b | Mapa isométrico da casa | [Versão Web · Meu dia](prototipo/telas/web-05-meu-dia.png)<br>[App do aluno · Mapa](prototipo/telas/aluno-02-mapa.png)<br>[App do aluno · Clássico](prototipo/telas/aluno-05-classico.png) | `packages/domain/src/meu-dia.ts` (marcadoresDoMapa) · `packages/tokens` (posicoesNoMapa) | `packages/domain/test/meu-dia.test.ts` |
| RN-10d | Lista como versão acessível | [Versão Web · Meu dia](prototipo/telas/web-05-meu-dia.png)<br>[App do aluno · Lista](prototipo/telas/aluno-08-lista.png)<br>[App do aluno · Alto contraste + fonte nível 4 + modo simples](prototipo/telas/aluno-16-alto-contraste-fonte-nivel-4-modo-simples.png) | `packages/domain/src/preferencias.ts` | `packages/domain/test/meu-dia.test.ts` |
| RN-28 | Níveis de confirmação | [Versão Web · Aprovar](prototipo/telas/web-02-aprovar.png) | `packages/domain/src/execucao.ts` | `packages/domain/test/execucao.test.ts` |
| RN-33 | 4 habilidades ligadas às categorias | [App do aluno · Tarefa concluída](prototipo/telas/aluno-13-tarefa-concluida.png)<br>[App do aluno · Progresso](prototipo/telas/aluno-14-progresso.png)<br>[Versão Web · Semana](prototipo/telas/web-01-semana.png) | `packages/domain/src/habilidade.ts` | `packages/domain/test/meu-dia.test.ts` |
| RN-36 | Troca na loja com aprovação | [App do aluno · Confirmar troca](prototipo/telas/aluno-18-confirmar-troca.png)<br>[App do aluno · Pedido enviado](prototipo/telas/aluno-19-pedido-enviado.png) | `packages/domain/src/troca.ts` · `packages/domain/src/carteira.ts` · `packages/application/src/casos-de-uso/progresso-e-loja.ts` · `apps/*/…/crianca/[id]/loja` | `packages/domain/test/carteira-troca.test.ts` · `packages/application/test/casos-de-uso.test.ts` · `packages/application/test/progresso-e-loja.test.ts` |
| RN-45 | Tema do mapa escolhido pela criança | [App do aluno · Escolher tema](prototipo/telas/aluno-04-escolher-tema.png)<br>[App dos responsáveis · Preferências do filho](prototipo/telas/responsaveis-17-preferencias-do-filho.png)<br>[Versão Web · Meu dia](prototipo/telas/web-05-meu-dia.png) | — | — |

## Requisitos técnicos

| ID | Requisito | Onde | Status |
|---|---|---|---|
| RT-01 | Web: Next.js | `apps/web` | Esqueleto pronto (Fase 0) |
| RT-02 | Mobile: React Native (Expo) | `apps/mobile` | Esqueleto pronto (Fase 0) |
| RT-10 a RT-15 | Clean Architecture e módulos | `packages/domain`, `application`, `infra` + regra de lint que impede o domínio de importar UI/infra | Fase 0 pronta |
| RT-20 a RT-28 | Acessibilidade e decisões técnicas | todos | A implementar |
| RT-30 a RT-32 | Testes, CI/CD e boas práticas | `.github/workflows/ci.yml` · 66 testes | Fase 0 pronta |
| RT-40 a RT-44 | Entrega (repo público, vídeo, links) | — | Pendente |
