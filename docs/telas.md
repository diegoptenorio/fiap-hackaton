# Telas do protótipo

> Galeria de todas as telas, organizada por app e fluxo. Os códigos (RN-xx, UX-xx) apontam para os requisitos em [`produto/`](produto/).
> Para navegar no protótipo HTML, abra os arquivos de [`prototipo/`](prototipo/) no navegador ou pelo GitHub Pages.
> As imagens foram geradas sem as fontes do Google (Sora, Atkinson Hyperlegible, Lexend, Chakra Petch); no HTML aberto com internet, as fontes corretas aparecem.

## App do aluno (mobile)

Protótipo navegável: [`prototipo/aluno-mobile.html`](prototipo/aluno-mobile.html)

### 1. Entrada

| **Quem está usando**<br><sub>RN-03 · RN-06 · RN-07</sub> |
|---|
| <img src="prototipo/telas/aluno-01-quem-esta-usando.png" width="240" alt="Quem está usando"> |

### 2. Meu dia: Mapa

| **Mapa**<br><sub>RN-10 · RN-10a horário marcado · RN-10c cozinha agrupada · tema Clássico à tarde</sub> | **Cômodo agrupado aberto**<br><sub>RN-12 a ordem fica a critério do aluno</sub> |
|---|---|
| <img src="prototipo/telas/aluno-02-mapa.png" width="240" alt="Mapa"> | <img src="prototipo/telas/aluno-03-comodo-agrupado-aberto.png" width="240" alt="Cômodo agrupado aberto"> |

### 3. Temas do mapa

A criança escolhe o tema (Clássico ou Natal). A iluminação acompanha a hora do aparelho, nos mesmos turnos da Lista: manhã, tarde e noite (RN-45, RN-10a). As ilustrações foram geradas com IA (ChatGPT) a partir da direção de arte do projeto e ficam em `prototipo/mapa/`; as mesmas imagens estão em `apps/web/public/mapa` e `apps/mobile/assets/mapa`.

| **Escolher tema**<br><sub>RN-45 · troca na hora, pelo próprio aluno</sub> |
|---|
| <img src="prototipo/telas/aluno-04-escolher-tema.png" width="200" alt="Escolher tema"> |

| | **Manhã**<br><sub>5h às 12h</sub> | **Tarde**<br><sub>12h às 18h</sub> | **Noite**<br><sub>18h às 5h</sub> |
|---|---|---|---|
| **Clássico** | <img src="prototipo/mapa/mapa-classico-manha.jpg" width="200" alt="Clássico de manhã: casa com jardim sob luz suave"> | <img src="prototipo/mapa/mapa-classico-tarde.jpg" width="200" alt="Clássico à tarde: luz dourada e sombras longas"> | <img src="prototipo/mapa/mapa-classico-noite.jpg" width="200" alt="Clássico à noite: luzes acesas e céu estrelado"> |
| **Natal** | <img src="prototipo/mapa/mapa-natal-manha.jpg" width="200" alt="Natal de manhã: neve sob luz clara"> | <img src="prototipo/mapa/mapa-natal-tarde.jpg" width="200" alt="Natal à tarde: neve com sol dourado"> | <img src="prototipo/mapa/mapa-natal-noite.jpg" width="200" alt="Natal à noite: neve, boneco de neve e árvore iluminada"> |

### 4. Meu dia: Lista

| **Lista**<br><sub>RN-10 · RN-26 · horário marcado em destaque</sub> |
|---|
| <img src="prototipo/telas/aluno-08-lista.png" width="240" alt="Lista"> |

### 5. Fazendo a tarefa

| **Eu escolho**<br><sub>RN-12 · 1 entre 3 opções dos responsáveis</sub> | **Tarefa guiada**<br><sub>RN-11 · etapas e temporizador visual</sub> | **Preciso de ajuda**<br><sub>RN-16 · aviso sem punição</sub> |
|---|---|---|
| <img src="prototipo/telas/aluno-09-eu-escolho.png" width="240" alt="Eu escolho"> | <img src="prototipo/telas/aluno-10-tarefa-guiada.png" width="240" alt="Tarefa guiada"> | <img src="prototipo/telas/aluno-11-preciso-de-ajuda.png" width="240" alt="Preciso de ajuda"> |

| **Modo foco**<br><sub>RN-13 · sem distrações, relógio visual</sub> | **Tarefa concluída**<br><sub>RN-31 · pontos a confirmar · RN-33 habilidade</sub> |
|---|---|
| <img src="prototipo/telas/aluno-12-modo-foco.png" width="240" alt="Modo foco"> | <img src="prototipo/telas/aluno-13-tarefa-concluida.png" width="240" alt="Tarefa concluída"> |

### 6. Progresso e Loja

| **Progresso**<br><sub>RN-14 · RN-33 · RN-34</sub> | **Loja de trocas**<br><sub>RN-15 · RN-23 · RN-32</sub> |
|---|---|
| <img src="prototipo/telas/aluno-14-progresso.png" width="240" alt="Progresso"> | <img src="prototipo/telas/aluno-15-loja-de-trocas.png" width="240" alt="Loja de trocas"> |

### 7. Acessibilidade

| **Alto contraste + fonte nível 4 + modo simples**<br><sub>RN-40 · RN-41 · RN-43 · UX-01 · UX-04</sub> | **Tema escuro + fonte para dislexia**<br><sub>RN-41 · RN-42 (Lexend)</sub> |
|---|---|
| <img src="prototipo/telas/aluno-16-alto-contraste-fonte-nivel-4-modo-simples.png" width="240" alt="Alto contraste + fonte nível 4 + modo simples"> | <img src="prototipo/telas/aluno-17-tema-escuro-fonte-para-dislexia.png" width="240" alt="Tema escuro + fonte para dislexia"> |

### 8. Feedback e estados

| **Confirmar troca**<br><sub>UX-03 · RN-36 pontos reservados</sub> | **Pedido enviado**<br><sub>UX-03 · RN-36</sub> | **Dia concluído**<br><sub>UX-03 · estado vazio</sub> |
|---|---|---|
| <img src="prototipo/telas/aluno-18-confirmar-troca.png" width="240" alt="Confirmar troca"> | <img src="prototipo/telas/aluno-19-pedido-enviado.png" width="240" alt="Pedido enviado"> | <img src="prototipo/telas/aluno-20-dia-concluido.png" width="240" alt="Dia concluído"> |

## App dos responsáveis (mobile)

Protótipo navegável: [`prototipo/responsaveis-mobile.html`](prototipo/responsaveis-mobile.html)

### 0. Primeiro acesso

| **Criar conta**<br><sub>RN-03 · RN-08</sub> | **Adicionar filho**<br><sub>RN-25 · RN-26 escola · RN-40 a RN-44</sub> | **Primeiros passos**<br><sub>RN-08</sub> |
|---|---|---|
| <img src="prototipo/telas/responsaveis-01-criar-conta.png" width="240" alt="Criar conta"> | <img src="prototipo/telas/responsaveis-02-adicionar-filho.png" width="240" alt="Adicionar filho"> | <img src="prototipo/telas/responsaveis-03-primeiros-passos.png" width="240" alt="Primeiros passos"> |

| **Aceitar convite**<br><sub>RN-04 · RN-05</sub> |
|---|
| <img src="prototipo/telas/responsaveis-04-aceitar-convite.png" width="240" alt="Aceitar convite"> |

### 1. Entrada

| **Login**<br><sub>RN-02 · RN-07</sub> |
|---|
| <img src="prototipo/telas/responsaveis-05-login.png" width="240" alt="Login"> |

### 2. Semana

| **Painel da semana**<br><sub>RN-20 · RN-16 · RN-26</sub> |
|---|
| <img src="prototipo/telas/responsaveis-06-painel-da-semana.png" width="240" alt="Painel da semana"> |

### 3. Aprovar

| **Fila de confirmação**<br><sub>RN-21 · aprovar com 1 toque</sub> | **Aprovação em lote**<br><sub>RN-21 · selecionar e aprovar todas</sub> |
|---|---|
| <img src="prototipo/telas/responsaveis-07-fila-de-confirmacao.png" width="240" alt="Fila de confirmação"> | <img src="prototipo/telas/responsaveis-08-aprovacao-em-lote.png" width="240" alt="Aprovação em lote"> |

### 4. Rotina

| **Tarefas**<br><sub>RN-22 · lista por filho</sub> | **Nova tarefa (1/2)**<br><sub>RN-22 · título, ícone, categoria, local, etapas</sub> | **Nova tarefa (2/2)**<br><sub>RN-22 · recorrência, horário, confirmação, pontos · RN-12</sub> |
|---|---|---|
| <img src="prototipo/telas/responsaveis-09-tarefas.png" width="240" alt="Tarefas"> | <img src="prototipo/telas/responsaveis-10-nova-tarefa-1-2.png" width="240" alt="Nova tarefa (1/2)"> | <img src="prototipo/telas/responsaveis-11-nova-tarefa-2-2.png" width="240" alt="Nova tarefa (2/2)"> |

| **Agenda escolar**<br><sub>RN-26 · provas, entregas e eventos</sub> | **Recompensas**<br><sub>RN-23 · experiências e custo em pontos</sub> |
|---|---|
| <img src="prototipo/telas/responsaveis-12-agenda-escolar.png" width="240" alt="Agenda escolar"> | <img src="prototipo/telas/responsaveis-13-recompensas.png" width="240" alt="Recompensas"> |

### 5. Família

| **Família**<br><sub>RN-25 · RN-24</sub> | **Convidar responsável**<br><sub>RN-05 · RN-24 mesmas permissões</sub> | **Histórico de aprovações**<br><sub>RN-24</sub> |
|---|---|---|
| <img src="prototipo/telas/responsaveis-14-familia.png" width="240" alt="Família"> | <img src="prototipo/telas/responsaveis-15-convidar-responsavel.png" width="240" alt="Convidar responsável"> | <img src="prototipo/telas/responsaveis-16-historico-de-aprovacoes.png" width="240" alt="Histórico de aprovações"> |

### 6. Personalização e alertas

| **Preferências do filho**<br><sub>RN-40 a RN-44 · o tema do mapa fica com o filho (RN-45)</sub> | **Alertas: notificação**<br><sub>RN-27 · resumo + ajuda na hora</sub> | **Alertas: configuração**<br><sub>RN-27</sub> |
|---|---|---|
| <img src="prototipo/telas/responsaveis-17-preferencias-do-filho.png" width="240" alt="Preferências do filho"> | <img src="prototipo/telas/responsaveis-18-alertas-notificacao.png" width="240" alt="Alertas: notificação"> | <img src="prototipo/telas/responsaveis-19-alertas-configuracao.png" width="240" alt="Alertas: configuração"> |

### 7. Feedback e estados

| **Aprovação feita**<br><sub>UX-03 · RN-21 desfazer</sub> | **Fila vazia**<br><sub>UX-03 · estado vazio</sub> | **Tarefa salva**<br><sub>UX-03 · RN-22</sub> |
|---|---|---|
| <img src="prototipo/telas/responsaveis-20-aprovacao-feita.png" width="240" alt="Aprovação feita"> | <img src="prototipo/telas/responsaveis-21-fila-vazia.png" width="240" alt="Fila vazia"> | <img src="prototipo/telas/responsaveis-22-tarefa-salva.png" width="240" alt="Tarefa salva"> |

| **Sem conexão**<br><sub>UX-03 · estado de erro</sub> |
|---|
| <img src="prototipo/telas/responsaveis-23-sem-conexao.png" width="240" alt="Sem conexão"> |

## Versão Web (desktop)

Protótipo navegável: [`prototipo/web.html`](prototipo/web.html)

### 1. Área dos responsáveis

| **Semana**<br><sub>RN-20 · RN-16 · RN-21 · RN-26 · RN-33</sub> | **Aprovar**<br><sub>RN-21 · aprovação em lote · detalhe com foto (RN-28)</sub> |
|---|---|
| <img src="prototipo/telas/web-01-semana.png" width="420" alt="Semana"> | <img src="prototipo/telas/web-02-aprovar.png" width="420" alt="Aprovar"> |

| **Rotina**<br><sub>RN-22 · lista + edição lateral</sub> | **Preferências do filho**<br><sub>RN-40 a RN-44 · prévia ao vivo do app da criança</sub> |
|---|---|
| <img src="prototipo/telas/web-03-rotina.png" width="420" alt="Rotina"> | <img src="prototipo/telas/web-04-preferencias-do-filho.png" width="420" alt="Preferências do filho"> |

### 2. Área do aluno

| **Meu dia**<br><sub>RN-10 · RN-10b · RN-10d · RN-45</sub> | **Modo foco**<br><sub>RN-13</sub> |
|---|---|
| <img src="prototipo/telas/web-05-meu-dia.png" width="420" alt="Meu dia"> | <img src="prototipo/telas/web-06-modo-foco.png" width="420" alt="Modo foco"> |
