# Regras Técnicas — Parenting Tools (Hackathon FIAP)

> Como construir e entregar. Não afeta o protótipo no Figma.

## 1. Stack

| ID | Regra |
|----|-------|
| RT-01 | **Web:** Next.js (React + TypeScript) — *decidido* |
| RT-02 | **Mobile:** React Native com Expo (TypeScript) — *decidido* |
| RT-03 | Web e Mobile devem manter coerência visual e cognitiva (ver UX-06) |
| RT-04 | **Monorepo TypeScript:** domínio, casos de uso e design tokens em pacotes compartilhados entre web e mobile |
| RT-05 | **Dados:** Supabase (Postgres, Auth e Realtime) atrás de adaptadores; o domínio não conhece o Supabase |

> Sugestão: com React/Next.js na web e React Native no mobile, dá para compartilhar domínio, casos de uso e tokens de design num pacote comum (monorepo).

## 2. Arquitetura

| ID | Regra |
|----|-------|
| RT-10 | **Clean Architecture:** camada de domínio isolada |
| RT-11 | Casos de uso independentes de UI |
| RT-12 | Adaptadores e interfaces (portas) bem definidos |
| RT-13 | Componentização |
| RT-14 | Separação clara entre módulos: **painel, tarefas, perfil, configurações**. No app: **Semana** (painel), **Aprovar** e **Rotina** (tarefas e agenda), **Família** (perfil dos filhos, responsáveis e configurações de acessibilidade) e **Loja**; cada módulo tem seus casos de uso em `packages/application/src/casos-de-uso` (`painel`, `fila`/`salvar-tarefa`/`agenda`, `familia`/`preferencias`, `recompensas`). |
| RT-15 | Se usar microapps / microfrontends, documentar a comunicação entre eles |

### Mapeamento sugerido
- **Domínio:** entidades (Família, Responsável, Criança, Tarefa, Etapa, Confirmação, Recompensa, Resgate, Habilidade, Conquista, EventoEscolar, Preferências) e regras de negócio (RN-xx).
- **Casos de uso:** ex. `ConcluirTarefa`, `AprovarTarefasEmLote`, `ResgatarRecompensa`, `PedirAjuda`, `ConvidarResponsavel`.
- **Adaptadores:** repositórios (API/Firebase/mock), notificações, armazenamento de preferências.
- **UI:** web e mobile consomem os mesmos casos de uso.

## 3. Acessibilidade (implementação)

| ID | Regra |
|----|-------|
| RT-20 | Escala de fonte respeita a configuração do sistema (Dynamic Type / font scale / `rem`) |
| RT-21 | Respeitar `prefers-reduced-motion` / configuração do SO, além da preferência do app |
| RT-22 | Semântica e leitores de tela: HTML semântico, `aria-*` na web, `accessibilityLabel`/`Semantics` no mobile |
| RT-23 | Navegação por teclado e foco visível na web |
| RT-24 | Preferências persistidas **por criança no back-end** e aplicadas via tema/tokens, não com estilos isolados por tela |
| RT-25 | **Modo foco:** o app silencia as próprias notificações. Silenciar outros apps depende do SO: no Android, pedir a permissão de "Não perturbe"; no iOS não é possível ligar o Foco do sistema, então o app sugere que a criança ative. Explicar essa limitação no vídeo. |
| RT-26 | **Turno automático:** manhã, tarde e noite calculados pelo horário do aparelho (faixas configuráveis). |
| RT-27 | **Mapa:** uma **imagem de fundo por tema** (ilustração da casa); os marcadores ficam por cima, posicionados por coordenadas relativas (% x/y) de cada cômodo, definidas em dados **por tema** (cada ilustração tem as suas vagas e a sua proporção, em `temasDoMapa`). Trocar o tema = trocar a imagem. Ilustrações em `docs/prototipo/mapa`. Cuidado nos marcadores: área de toque ≥ 44 px, rótulo para leitor de tela, agrupamento (3+ por cômodo) e destaque da prioritária. A Lista usa os mesmos dados. |
| RT-28 | **Agenda escolar:** integração com a FIAP School **simulada** por um adaptador (porta `SchoolCalendarGateway`) com dados de exemplo, permitindo trocar por uma API real. |

## 4. Qualidade

| ID | Regra |
|----|-------|
| RT-30 | **Testes:** unitários (domínio e casos de uso), componentes e, se possível, testes de acessibilidade automatizados (ex.: axe) |
| RT-31 | **CI/CD:** pipeline com lint, testes e build (ex.: GitHub Actions); deploy da web |
| RT-32 | Boas práticas: lint/format, tipagem, commits organizados, README por repositório |

## 5. Entrega

| ID | Regra |
|----|-------|
| RT-40 | Código no **GitHub**, repositório(s) **público(s)** (pode separar em mais de um) |
| RT-41 | **Vídeo de no máximo 15 min** explicando cada decisão e feature ligada aos requisitos (o tempo pode afetar a nota) |
| RT-42 | Enviar na plataforma FIAP um **.docx ou .txt** com os links do vídeo e dos repositórios (ou um .zip com vídeo + links) |
| RT-43 | **Não subir `.env` ou `README.md` soltos** na plataforma: sempre dentro de .zip ou .txt |
| RT-44 | Nunca versionar `.env` no GitHub (usar `.env.example`) |

## 6. Critério de premiação

Criatividade, inovação e completude. Features extras são permitidas e incentivadas.
