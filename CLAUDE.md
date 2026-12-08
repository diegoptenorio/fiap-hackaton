# CLAUDE.md

Projeto **Rumo**: Hackathon da Pós-Graduação FIAP, tema Parenting Tools. App Web e Mobile para responsáveis acompanharem e gamificarem a rotina de crianças e adolescentes (6 a 18 anos) da FIAP School.

## Leia antes de qualquer tarefa

- `docs/produto/regras-de-negocio.md`: o que o app faz (RN-xx). **Fonte da verdade** para comportamento.
- `docs/produto/diretrizes-ux-acessibilidade.md`: como o app precisa ser (UX-xx).
- `docs/produto/regras-tecnicas.md`: stack, arquitetura, qualidade e entrega (RT-xx).
- `docs/telas.md` e `docs/prototipo/`: protótipo de referência visual. Ao implementar uma tela, siga a tela correspondente.
- `docs/rastreabilidade.md`: ao concluir uma funcionalidade, preencha as colunas **Código** e **Teste** da linha do requisito.

## Regras do projeto

- **Sem punição** (P-01): nenhuma funcionalidade tira pontos ou expõe a criança. Textos neutros, sem tom de cobrança.
- **Acessibilidade não é opcional**: alvos de toque ≥ 44 px, status nunca só por cor, respeitar escala de fonte e movimento reduzido do sistema, rótulos para leitores de tela. As preferências por criança (RN-40 a RN-44) valem por cima de qualquer tema.
- **Clean Architecture** (RT-10 a RT-12): domínio isolado, casos de uso sem dependência de UI, adaptadores por interfaces. Web e mobile consomem os mesmos casos de uso.
- **Módulos**: painel, tarefas, perfil, configurações (RT-14).
- **Nomes do domínio em português**, como nos documentos: Família, Responsável, Criança, Tarefa, Etapa, Confirmação, Recompensa, Troca, Habilidade, Conquista, EventoEscolar, Preferências.
- Cite o ID do requisito (ex.: `RN-21`) em commits, PRs e testes relacionados.
- Nunca versionar `.env` (use `.env.example`).

## Estrutura

```
apps/web/              Next.js (área dos responsáveis + área do aluno na web)
apps/mobile/           Expo (React Native)
packages/domain/       entidades e regras puras: sem React, sem Supabase (lint bloqueia)
packages/application/  casos de uso + portas (interfaces dos repositórios)
packages/infra/        adaptadores: memória (testes/demo) e Supabase
packages/tokens/       cores, tipografia, espaçamento, temas do mapa
supabase/              migrations (tabelas, RLS, funções) e seed
docs/                  documentação, protótipos e telas
```

## Comandos

```
pnpm install            instala tudo
pnpm verificar          lint + tipos + testes (o mesmo que o CI)
pnpm test               só testes
pnpm dev:web            web em http://localhost:3000
pnpm dev:mobile         Expo (abra no Expo Go)
```

## Como trabalhar

- Regra de negócio nova → `packages/domain` com teste em `packages/domain/test`. Sem teste, não está pronto.
- Fluxo novo (algo que lê/grava) → caso de uso em `packages/application`, testado com as dependências falsas de `test/fakes.ts`.
- Banco → nova migration em `supabase/migrations`; nunca editar uma migration já aplicada.
- Telas → `apps/web` e `apps/mobile` só chamam casos de uso; nada de regra de negócio dentro de componente.

## Stack

- **Web:** Next.js (React + TypeScript) em `apps/web`.
- **Mobile:** React Native com Expo (TypeScript) em `apps/mobile`.
- **Compartilhado:** domínio, casos de uso e design tokens em `packages/`, usados pelos dois apps.
- **Dados:** Supabase (Postgres, Auth, Realtime), sempre atrás de adaptadores. O domínio não importa nada do Supabase.
- **Mapa:** tema escolhido pela criança (Clássico, Natal) × turno pela hora do aparelho (manhã, tarde, noite) = uma ilustração (JPEG, 1024×1536, em pé) + marcadores posicionados por coordenadas em %. Imagem, proporção, foco e vagas ficam em `temasDoMapa[tema].turnos[turno]` (`cenarioDoMapa`, em `packages/tokens`), porque cada ilustração é um pouco diferente. No mobile, registre o arquivo novo em `IMAGENS` (`apps/mobile/src/ui/mapa.tsx`). Não gerar a casa por código: as ilustrações estão em `docs/prototipo/mapa` (geradas com IA). Se trocar uma imagem, remarque as vagas dela.
- **Ícones de tarefa:** a tarefa guarda o emoji; a interface mostra o ícone flat (`chaveDoIcone`, SVG no web, PNG no mobile, gerados por `docs/prototipo/fonte/icones.py`).

## Protótipos

Os HTMLs de `docs/prototipo/` são gerados pelos scripts em `docs/prototipo/fonte/` (Python). Para mudar uma tela, edite o script e gere de novo; não edite o HTML gerado à mão. As imagens de `docs/prototipo/telas/` são capturas dessas páginas.
