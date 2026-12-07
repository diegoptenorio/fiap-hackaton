# Rumo · Documentação

> Hackathon da Pós-Graduação FIAP · tema **Parenting Tools**: ferramentas para a família acompanhar e gamificar a rotina de crianças e adolescentes (6 a 18 anos) da FIAP School.

<p>
<img src="prototipo/telas/aluno-02-mapa.png" width="200" alt="Mapa do dia">
<img src="prototipo/telas/aluno-10-tarefa-guiada.png" width="200" alt="Tarefa guiada">
<img src="prototipo/telas/responsaveis-06-painel-da-semana.png" width="200" alt="Painel da semana">
<img src="prototipo/telas/responsaveis-07-fila-de-confirmacao.png" width="200" alt="Fila de confirmação">
</p>

## O produto em uma frase

O aluno vê o dia como um **mapa da casa**, faz as tarefas em **etapas guiadas** e troca pontos por **experiências em família**. Os responsáveis acompanham a semana, aprovam com um toque e ajustam a rotina, **sem punição**: a motivação vem de habilidades e conquistas.

## Diferenciais frente ao mercado

| Problema do mercado (briefing) | Como o Rumo responde |
|---|---|
| Usa punição | Nenhuma funcionalidade tira pontos; pedir ajuda não afeta nada; "Conversar sobre" no lugar de "recusar" |
| Recompensa só em pontos | 4 habilidades (Autocuidado, Organização, Estudos, Colaboração em casa) e conquistas por constância |
| Acessibilidade ausente | Preferências por criança: 4 tamanhos de texto, alto contraste, fonte para dislexia, modo simples, baixo estímulo; Lista como alternativa acessível ao mapa |
| Escola fora do app | Agenda da FIAP School no mesmo painel, no mapa (área "Lá fora") e nos alertas |

## Onde está cada coisa

| Documento | Conteúdo |
|---|---|
| [Regras de negócio](produto/regras-de-negocio.md) | O que o app faz. Requisitos do briefing (RN-xx) e decisões do grupo |
| [Diretrizes de UX e acessibilidade](produto/diretrizes-ux-acessibilidade.md) | Como o app precisa ser para quem usa (UX-xx) |
| [Regras técnicas](produto/regras-tecnicas.md) | Stack, arquitetura, qualidade e entrega (RT-xx) |
| [Telas](telas.md) | Galeria com as 49 telas do protótipo, por fluxo |
| [Rastreabilidade](rastreabilidade.md) | Onde cada requisito é atendido (tela → código → teste) |
| [Plano de desenvolvimento](plano-de-desenvolvimento.md) | Fases, entregas e o que cortar se o tempo apertar |
| [Protótipo navegável](prototipo/index.html) | Protótipos HTML: aluno (mobile), responsáveis (mobile) e Web |

## Protótipo

Os protótipos são páginas HTML estáticas em [`prototipo/`](prototipo/). Para ver com as fontes corretas, abra no navegador com internet ou ative o **GitHub Pages** do repositório apontando para a pasta `docs/`; o endereço fica `https://<usuario>.github.io/<repositorio>/prototipo/`.

As imagens em [`prototipo/telas/`](prototipo/telas/) são geradas a partir dos HTMLs. Os scripts que geram os protótipos estão em [`prototipo/fonte/`](prototipo/fonte/): `gen2.py` (aluno), `gen_pais.py` (responsáveis) e `gen_web.py` (Web).

## Entrega

- Repositório público no GitHub (este).
- Vídeo de até 15 minutos explicando cada decisão e funcionalidade ligada aos requisitos. A [matriz de rastreabilidade](rastreabilidade.md) serve de roteiro.
