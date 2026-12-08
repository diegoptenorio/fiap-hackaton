# Regras de Negócio — Rumo (Hackathon FIAP · Parenting Tools)

> O que o app precisa fazer, independente de tecnologia.
> Usar no protótipo do Figma, no código e no roteiro do vídeo (os IDs ajudam a mostrar qual requisito foi atendido).
> **Legenda:** regras sem marcação vêm do briefing; regras marcadas com **(decisão)** foram definidas pelo grupo durante a prototipação.

## 1. Contexto e propósito

- **Cliente:** grupo Alun / FIAP School (alunos de ~6 a 18 anos).
- **Objetivo:** ajudar pais e familiares a gamificar tarefas e acompanhar a rotina dos filhos de forma divertida e centralizada.
- **Plataformas:** Web e Mobile, com a mesma lógica e coerência visual e cognitiva.
- **Nome do app:** **Rumo** (decisão). Neutro o bastante para crianças e adolescentes, e ligado à ideia de autonomia.

### Dores que o produto resolve
| ID | Dor dos pais |
|----|--------------|
| D-01 | Repetir as mesmas cobranças todos os dias |
| D-02 | Não saber com certeza se a tarefa foi feita |
| D-03 | Rotina espalhada (agenda escolar, grupos, geladeira, memória) |
| D-04 | Criança depende do lembrete dos pais e não desenvolve autonomia |
| D-05 | Dois ou mais responsáveis sem sincronia sobre o combinado |
| D-06 | Pouco tempo e nenhuma visão rápida da semana |

### Princípios de produto (diferenciais frente ao mercado)
| ID | Princípio |
|----|-----------|
| P-01 | **Sem punição.** Motivação interna e consequências lógicas (inspiração Montessori). Nenhuma funcionalidade tira pontos ou expõe a criança. |
| P-02 | **Recompensa ligada a habilidade**, não só à quantidade de tarefas: progresso por habilidades, além de pontos. |
| P-03 | **Acessível por padrão.** O app se adapta às diferentes necessidades e habilidades das crianças. |
| P-04 | **Escola dentro do app.** A rotina escolar é o carro-chefe e aparece na mesma linha do tempo. |
| P-05 | **Um app para 6 a 18 anos** (decisão). A interface não muda por idade; tom de texto neutro e temas visuais cobrem as diferentes faixas. |

## 2. Perfis e acesso

| ID | Regra |
|----|-------|
| RN-01 | Existem dois perfis: **Responsável** e **Criança**. |
| RN-02 | O responsável entra com **e-mail e senha** (biometria como atalho opcional). |
| RN-03 | O **cadastro e o login inicial da criança são feitos por um responsável**. A criança não se cadastra sozinha. |
| RN-04 | Uma família pode ter **vários responsáveis**, todos com as **mesmas permissões**. |
| RN-05 | Um responsável pode **convidar** outro responsável por e-mail. O convidado cria a própria senha e entra na família. |
| RN-06 | Uma família pode ter **múltiplas crianças**. |
| RN-07 | **Sem PIN para a criança** (decisão). Com a sessão da família aberta pelo responsável, a criança só escolhe o próprio perfil. A área dos responsáveis exige a senha (ou biometria) do responsável. |
| RN-08 | **Primeiro acesso** (decisão): criar conta da família → adicionar o primeiro filho → checklist de primeiros passos (criar tarefa, cadastrar recompensa, convidar responsável). |

## 3. Área da Criança

| ID | Tela / funcionalidade | Regras |
|----|-----------------------|--------|
| RN-10 | **Meu dia** | Rotina em linha do tempo visual dividida em manhã, tarde e noite. Mostra **uma atividade em destaque por vez**, com ícones e fotos grandes. |
| RN-10a | Turno automático (decisão) | O turno vem do **horário do aparelho**; não há seletor. Atividades com horário marcado mostram um **selo de hora**. |
| RN-10b | Mapa (decisão) | Visão lúdica em **mapa isométrico da casa** com cômodos genéricos: Quarto, Banheiro, Cozinha, Sala e Lá fora (inclui a escola). Cada atividade aparece no cômodo onde acontece. A atividade prioritária tem marcador maior e fica fixa num cartão "Agora". **Não mostra a posição da criança**: só ambientes e atividades. |
| RN-10c | Agrupamento (decisão) | Com **3 ou mais atividades no mesmo cômodo**, um marcador agrupado com o número substitui os ícones; os detalhes aparecem ao tocar. |
| RN-10d | Lista (decisão) | A mesma rotina em cards, organizada por turno. É a **versão acessível** do mapa e abre por padrão no modo simples ou com baixo estímulo. |
| RN-11 | **Tarefa guiada** | Cada tarefa abre em **etapas**, com **temporizador visual**. O tempo vem do **tempo estimado** que os responsáveis definem na tarefa (padrão 10 min), dividido entre as etapas (decisão). O tempo só informa: acabar o tempo **não muda pontos nem status**, e a criança pode pausar. |
| RN-12 | **Eu escolho** | Em parte das tarefas (marcadas pelos pais), a criança **decide a ordem** ou **escolhe 1 entre 3 opções** cadastradas pelos pais. |
| RN-13 | **Modo foco** | Tela sem distrações e **sem notificações** durante a atividade, com relógio visual do tempo restante. Ativado pela criança dentro da tarefa guiada; para sair, mantém o botão pressionado por 2 s (decisão). "Sem notificações" vale para os avisos do próprio Rumo: o sistema não permite ao app silenciar outros apps, e a tela fica acesa durante o foco (decisão). |
| RN-14 | **Meu progresso** | Mostra pontos, conquistas e habilidades (ver Gamificação). |
| RN-15 | **Loja de trocas** | A criança troca pontos por **experiências cadastradas pela família**. |
| RN-16 | **Preciso de ajuda** | Botão que **avisa o responsável sem punir** a criança (não afeta pontos nem progresso). O aviso chega na hora, fora do resumo (RN-27). |

## 4. Área dos Pais

Navegação (decisão): **Semana · Aprovar · Rotina · Família**.

| ID | Funcionalidade | Regras |
|----|----------------|--------|
| RN-20 | **Painel da semana** | Visão **por filho** das tarefas: feitas, aguardando confirmação e pendentes; gráfico por dia; pedidos de ajuda em destaque; próximos eventos da escola. |
| RN-21 | **Fila de confirmação** | Tarefas enviadas pelos filhos **e pedidos da loja**. Aprovação com **1 toque** ou **em lote**. Após aprovar, opção de **desfazer** por alguns segundos (decisão). |
| RN-22 | **CRUD de tarefas** | Campos do briefing: título, ícone, categoria, etapas (opcional), recorrência, horário, **nível de confirmação exigido** e **valor em pontos**. Campos extras (decisão): **para quem**, **local no mapa** e **Eu escolho** (liga/desliga). |
| RN-23 | **Recompensas e experiências** | Cadastro de experiências (ex.: escolher o filme, pizza em família, passeio) com **custo em pontos**; cada uma pode ser ocultada da loja. |
| RN-24 | **Vários responsáveis** | Convite de outro responsável e **histórico de quem aprovou o quê** (aprovações, trocas e edições, com autor e horário). |
| RN-25 | **Gestão de crianças** | Cadastro e edição de múltiplos filhos: nome, data de nascimento, escola/turma, cor do perfil e preferências de acessibilidade. |
| RN-26 | **Agenda escolar** | Provas, entregas e eventos da escola **na mesma linha do tempo** das tarefas. **Sincronização simulada com a FIAP School** + cadastro manual (decisão). |
| RN-27 | **Alertas úteis** | Notificação **resumida**: um resumo por dia (manhã, noite ou os dois). Pedidos de ajuda chegam na hora. Lembrete 1 dia antes de provas e entregas (decisão). |
| RN-28 | **Níveis de confirmação** (decisão) | **Automática** (conta ao marcar como feita) · **Responsável confirma** (vai para a fila) · **Com foto** (a criança envia uma foto para conferência). |

## 5. Gamificação

| ID | Regra |
|----|-------|
| RN-30 | Cada tarefa vale uma quantidade de pontos definida pelos pais. |
| RN-31 | Os pontos só são creditados depois da confirmação, conforme o nível de confirmação da tarefa (RN-28). Até lá aparecem como "aguardando confirmação". |
| RN-32 | Pontos são trocados por experiências na Loja de trocas. O saldo nunca fica negativo. |
| RN-33 | Além dos pontos, a criança evolui em **4 habilidades** (decisão): **Autocuidado, Organização, Estudos e Colaboração em casa**. A **categoria** da tarefa define qual habilidade ela alimenta. |
| RN-34 | Conquistas reconhecem domínio e constância, não só volume. Primeiras conquistas (decisão): **Manhãs em dia** (5 manhãs com tudo feito), **Constância** (3 dias seguidos com tudo feito), **Estudo firme** (nível 3 em Estudos) e **Parceria** (nível 2 em Colaboração em casa). |
| RN-35 | Não existe perda de pontos como punição (P-01). |
| RN-36 | **Troca na loja precisa de aprovação** (decisão). Ao pedir, os pontos ficam reservados; se o responsável recusar, voltam para o saldo. |

## 6. Personalização

As preferências de acessibilidade são **salvas por criança** (decisão), configuradas na área dos pais e aplicadas no app da criança em qualquer aparelho.

| ID | Preferência | Opções |
|----|-------------|--------|
| RN-40 | Leitura | Tamanho da fonte em **até 4 níveis**, somando com a escala do sistema |
| RN-41 | Cores | Contraste **padrão ou alto**; tema **claro ou escuro** |
| RN-42 | Fonte | Fonte padrão ou **leitura facilitada** (Lexend), indicada para dislexia |
| RN-43 | Complexidade da interface | **Modo simples** (uma coisa por tela) ou **padrão** |
| RN-44 | Baixo estímulo | **Movimento reduzido** (sem animações e abre na Lista); **sons ligados/desligados** |
| RN-45 | **Tema do mapa** (decisão) | Escolhido **pela própria criança**, a qualquer momento, pelo ícone de paleta no mapa: Clássico ou Natal. Cada tema tem uma ilustração para **manhã, tarde e noite**, trocada sozinha pela hora do aparelho, nos mesmos turnos da Lista (RN-10a). Muda só o visual. As preferências RN-40 a RN-44 valem por cima de qualquer tema. |

## 7. Decisões tomadas

- [x] **Níveis de confirmação:** automática, responsável confirma, com foto (RN-28).
- [x] **Login da criança:** sessão aberta pelo responsável; a criança escolhe o perfil, sem PIN (RN-07).
- [x] **Preferências:** por criança (RN-40 a RN-44); o tema do mapa é escolha da criança (RN-45).
- [x] **Habilidades:** Autocuidado, Organização, Estudos, Colaboração em casa (RN-33).
- [x] **Resgate na loja:** precisa de aprovação, com pontos reservados (RN-36).
- [x] **Agenda escolar:** sincronização simulada com a FIAP School + cadastro manual (RN-26).
- [x] **Faixas etárias:** mesma interface de 6 a 18 anos (P-05).
- [x] **Alerta resumido:** diário, de manhã, à noite ou nos dois horários; ajuda chega na hora (RN-27).
- [x] **Turno:** automático pelo horário do aparelho (RN-10a).

## 8. Features extras (fora do briefing, opcionais)

- "Abrir em modo foco" como opção no cadastro da tarefa.
- Temas do mapa desbloqueados por conquistas ou trocados por pontos.
