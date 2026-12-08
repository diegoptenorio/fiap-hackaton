# Diretrizes de UX e Acessibilidade — Rumo

> Como o app precisa ser para quem usa. Vale tanto para o Figma quanto para a implementação.

## 1. Requisitos do briefing

| ID | Diretriz | Aplicação no design |
|----|----------|---------------------|
| UX-01 | Ajustes reais de legibilidade (fonte, contraste, espaçamento) | Escala tipográfica com 4 níveis somada à escala do sistema; tokens de cor para contraste padrão e alto; espaçamento e altura de linha maiores com a fonte Lexend |
| UX-02 | Botões e áreas clicáveis ampliadas | Alvo de toque mínimo de **44×44 px** em todo o app; botões principais com **54 px** ou mais; teclas e cartões da criança maiores |
| UX-03 | Feedback claro após cada ação | Toda ação tem resposta visível: aviso temporário (toast) com o resultado e, quando der, "Desfazer"; confirmação antes de ações que gastam pontos; estados vazios e de erro desenhados |
| UX-04 | Redução de complexidade visual | Uma ação principal por tela na área da criança; Modo simples = uma coisa por tela; a Lista é a alternativa simples ao Mapa |
| UX-05 | Animações suaves e controláveis | Toda animação tem versão para "movimento reduzido"; o app respeita a configuração do sistema e a preferência do app |
| UX-06 | Coerência visual e cognitiva entre Web e Mobile | Mesmo design system, mesmos fluxos, mesma nomenclatura e mesma navegação (as abas do mobile viram menu lateral na web) |

## 2. Variações desenhadas no protótipo

- [x] Tema claro e escuro
- [x] Contraste alto
- [x] Fonte no maior nível
- [x] Fonte para dislexia (Lexend)
- [x] Modo simples
- [x] Temas do mapa (Clássico e Natal, com luz de manhã, tarde e noite)
- [ ] Movimento reduzido: estado estático das animações (descrever no vídeo, pois o protótipo é estático)

## 3. Decisões de UX tomadas na prototipação

- **Mapa + Lista:** o Mapa é a visão lúdica; a Lista é a versão acessível com o mesmo conteúdo e abre por padrão com modo simples ou baixo estímulo.
- **Uma prioridade por vez:** no mapa, a atividade prioritária tem marcador maior e um cartão fixo "Agora" com o botão Começar.
- **Agrupamento:** 3 ou mais atividades no mesmo cômodo viram um marcador com número.
- **Horário marcado:** selo de hora e borda tracejada, em vez de alarme ou cor de urgência.
- **Tema do mapa nas mãos da criança;** acessibilidade nas mãos dos responsáveis. Acessibilidade sempre vale por cima do tema.
- **Tom de texto neutro**, adequado de 6 a 18 anos: frases curtas e diretas, sem infantilizar ("Tarefa concluída", "Digite seu e-mail").
- **Status nunca só por cor:** feito / a confirmar / pendente sempre com ícone ou texto junto.
- **Sem punição na interface:** nada de "atrasada" em vermelho; pedir ajuda mostra "não altera seus pontos".

## 4. Boas práticas (não estão no briefing, mas sustentam a nota)

- Contraste mínimo WCAG AA (4,5:1 para texto); no modo alto contraste, mirar AAA (7:1). Atenção ao mapa à noite (fundo escuro): texto sempre sobre fundo sólido.
- Ícones acompanhados de rótulo nas abas e nos marcadores do mapa.
- Temporizador visual que não gera ansiedade: anel que esvazia com calma, sem alarme piscando.
- Área dos pais otimizada para "visão rápida": o painel da semana responde "o que falta?" em poucos segundos.
- Leitores de tela: todo marcador do mapa tem rótulo ("Lição de casa, sala, agora"); a Lista é a navegação recomendada com leitor de tela.

## 5. Tipografia e cores do protótipo

- **Títulos:** Sora · **Texto:** Atkinson Hyperlegible (criada para baixa visão) · **Leitura facilitada:** Lexend
- **Cores base:** primária `#3456D9`, destaque `#FFB020`, sucesso `#12805F`, escola `#7247D1`, horário marcado `#0E7490`, fundo `#EEF2F7`, texto `#1C2440`.
- O design system completo (tokens) será documentado na etapa de preparação do código.
