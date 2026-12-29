# Matilha

Jogo de plataforma 3D para praticar matemática, da pré-escola ao 6º ano, em português e inglês.

A criança corre, pula, junta conchas e passa por portões respondendo a desafios de matemática em 3D, com o lobinho Tito.

## O que tem

- 132 habilidades em 7 ilhas, uma por ano escolar
- Modo Aventura (fases de plataforma) e modo Treino (só os desafios)
- Dificuldade fácil, média, difícil ou automática
- Ranking semanal e total
- Relatório em PDF com desempenho, pontos fortes, pontos de melhoria e plano de prática

## Como rodar

Não há instalação nem etapa de build. Na pasta do projeto:

```
python3 -m http.server 8000
```

Depois abra http://localhost:8000. É preciso internet, porque o Three.js, o jsPDF e as fontes da tela vêm de CDN.

## Arquivos

| Arquivo | Conteúdo |
| --- | --- |
| `index.html` | Estrutura e estilos das telas |
| `js/engine.js` | Materiais, mar, céu, Tito e ilhas |
| `js/skills.js` | Currículo e geradores de perguntas |
| `js/run.js` | Fases de plataforma |
| `js/report.js` | Análise do desempenho e PDF |
| `js/app.js` | Telas, progresso, prática e ranking |
| `js/fonts.js` | Fontes usadas no PDF |

## Progresso e ranking

Fora do Claude, o progresso fica salvo só no navegador (localStorage) e o ranking compara os jogadores do mesmo aparelho. O ranking geral e a cópia na nuvem usam recursos da página publicada no Claude e precisam de um banco de dados próprio para funcionar em outro site.

## Créditos

Three.js (MIT), jsPDF (MIT), fontes Bagel Fat One e Figtree (SIL Open Font License).
