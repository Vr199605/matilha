# Ilhas do Saber

Jogo interativo para estudar todas as matérias da pré-escola ao 6º ano, em português e inglês.

A criança liga pares, arrasta cartões para caixas, coloca em ordem, completa frases e manipula peças de Matemática.

## O que tem

- 531 habilidades em 7 ilhas, uma por ano escolar: 132 de Matemática, 128 de Português, 79 de História, 42 de Ciências, 38 de Geografia, 28 de Inglês, 27 de Arte, 21 de Educação Física, 15 de Ensino Religioso e 21 de Computação
- Tela inicial "Como você quer aprender hoje?": jogar, quiz, desafio, ouvir, treinar e explorar, cada um com endereço próprio (`#/quiz`, `#/desafio`…)
- Tutorial inicial pulável, com avatar (animal, cor e chapéu) e escolha do ano; o botão "?" repete
- Personagem que anda pela trilha, comemora, tropeça e fala; conchas espalhadas e dois segredos por trilha
- "Descobrir" antes da primeira tarefa de cada habilidade: história, objeto para mexer, 2 tentativas sem perda e ponte para a fase. Comparar (jacaré), frações (pizza) e dezenas (feixes) têm objeto próprio; as demais usam um cartão montado com a história da ilha e a própria atividade
- Chefão em cada ilha, com barra de vida e abertura da ilha seguinte
- Poderes: escudo de coração, dica, mais tempo e ímã de conchas
- Barra fixa de jogo (Início, avatar, nível, conchas, sequência, som) com marcos de 5 acertos
- Cenário vivo (céu, nuvens, ondas e areia) com cor por modo, parado quando o aparelho pede menos movimento
- Portas ilustradas na tela inicial e mapa em trilha, com estrelas e cadeado nas ilhas futuras
- Quiz com cronômetro (só dá bônus), 3 vidas, combo e pódio; jogar e desafio como trilha de fases
- Botão Início em todas as telas; ao sair no meio, confirma e permite continuar depois
- Tarefas de 10 desafios, com três níveis de dificuldade e um enigma surpresa no meio
- Descanso de 2 minutos ao fim de cada tarefa, com quatro jogos: bolhas, surfe, torre e pares
- Rede pública ou particular, matérias ligadas ou desligadas, modo leve e folha de atividades para imprimir
- Desafio final em cada ilha, passaporte, baú do dia e combos
- Enigmas educativos (charadas, contas com figuras, sequências, código secreto e letras embaralhadas), nas tarefas e na Caverna dos Enigmas
- Níveis, missões diárias, conquistas e roupas
- Painel dos responsáveis: cursos, notas, evolução, pendências, lições marcadas e certificados em PDF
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
| `index.html` | Página de apresentação, com perguntas frequentes e contato |
| `jogar.html` | O jogo: estrutura e estilos das telas |
| `js/juntos.js` | Estudar juntos e aviso de mudança de fase |
| `js/engine.js` | Materiais, mar, céu e ilhas |
| `js/skills.js` | Currículo e perguntas de Matemática |
| `js/port.js` | Currículo de Português, uma habilidade por linha |
| `js/hist.js` | Currículo de História, em português e inglês |
| `js/ciencias-geo.js` | Ciências e Geografia |
| `js/linguagens.js` | Inglês, Arte, Educação Física, Ensino Religioso e Computação |
| `js/enigmas.js` | Enigmas educativos |
| `js/extras.js` | Desafio final, passaporte, baú, rede de ensino e folha para imprimir |
| `js/subjects.js` | Objetos 3D e perguntas de Português e História |
| `css/game.css` | Cenário, barra fixa, portas, trilhas, quiz e atividade |
| `js/hero.js` | Personagem, chefões, sons e músicas |
| `js/fase.js` | Pista da fase, economia de conchas, poderes e botões das peças |
| `js/descobrir.js` | Etapa "Descobrir" |
| `js/tutor.js` | Tutorial inicial |
| `js/home.js` | Tela inicial por jeito de aprender, rotas e botão Início |
| `js/play.js` | Atividades de tocar e arrastar |
| `js/relax.js` | Jogos de descanso |
| `js/progress.js` | Notas, cursos, certificados, missões e conquistas |
| `js/parents.js` | Painel dos responsáveis e certificado |
| `js/report.js` | Análise do desempenho e PDF |
| `js/app.js` | Telas, progresso, prática e ranking |
| `js/fonts.js` | Fontes usadas no PDF |

## Economia de conchas

+2 por acerto, +3 se for rápido, +3, +5 ou +8 nos combos de 3, 5 e 8, +5 a cada 5 acertos e +50 ao vencer um chefão. A regra aparece na loja.

## Progresso e ranking

Uma habilidade é concluída com nota 6 ou mais em uma tarefa. A nota é a média das três últimas tarefas.

Fora do Claude, o progresso fica salvo só no navegador (localStorage) e o ranking compara os jogadores do mesmo aparelho. O ranking geral e a cópia na nuvem usam recursos da página publicada no Claude e precisam de um banco de dados próprio para funcionar em outro site.

## Créditos

Three.js (MIT), jsPDF (MIT), fontes Bagel Fat One e Figtree (SIL Open Font License).

## Currículo

Os conteúdos foram organizados pelos temas da BNCC (e do complemento de Computação), da pré-escola ao 6º ano. Eles ainda não foram conferidos habilidade por habilidade com o documento oficial nem revisados por professores. Ciências, Geografia, Inglês, Arte, Educação Física, Ensino Religioso e Computação têm perguntas em português.

## Trilha, lições curtas e mecânicas novas

- A tela inicial é a trilha da ilha, com o botão **Continuar**. Os modos antigos aparecem como paradas na trilha.
- `js/trilha.js`: trilha, meta do dia, coroas, revisão espaçada, desafio do dia, evento da semana, álbum e acessórios.
- `js/mec.js`: lições curtas (parear, classificar, traçar, falar, ouvir e montar, sequência, memória, história, ciência, mapa e ordem).
- `css/trilha.css`: aparência da trilha e das lições.
- O microfone só liga depois que um adulto autoriza. O reconhecimento de voz do navegador pode enviar o áudio para o fabricante do navegador. Há sempre a opção sem microfone.

## Arte, animação e som (tudo desenhado por código)

- `js/mundo.js`: cenário em camadas com paralaxe, uma paleta por ilha; liga o modo leve em aparelho fraco ou lento.
- `js/juice.js`: partículas em um único canvas, transição de ondas, entrada do chefão e celebrações.
- `js/som.js`: trilhas e efeitos sintetizados (WebAudio), volume limitado, respeita o botão de mudo.
- `js/icones.js`, `js/vivo.js`, `css/arte.css`: ícones no mesmo traço, expressões e olhar do personagem.

Ainda usam emoji: figuras dentro das atividades, figurinhas do álbum e alguns cartões.

## Personagens oficiais

Imagens em `public/personagens/` (WebP com transparência, larguras 256, 512 e 1024; rostos em 128). `js/pers.js` escolhe o tamanho, carrega só quando o personagem aparece, troca de pose e volta ao desenho antigo se um arquivo falhar. Capitão e capitã têm as mesmas cinco poses (parado, correndo, pulando, comemorando, tropeçando). Chapéus e acessórios aparecem no bichinho que acompanha o explorador.

## Fundos por tela

- `public/fundos/fundo-<cena>-{800,1280,1920}.webp`: arquipélago (mapa, álbum, carregamento) e as 7 ilhas (trilha, atividade, chefão), além de Missões, Conquistas/álbum, Responsáveis, Prêmios, Ranking e Habilidades. A versão 800 é um recorte vertical para celular em pé.
- `public/fundos/ilha-<ilha>.webp`: miniaturas do mapa.
- `js/fundo.js` escolhe o tamanho, carrega só a ilha atual e a próxima e faz a transição suave. Se a imagem falhar, fica o cenário desenhado.

## Os dez exploradores

`Pers.LISTA` em `js/pers.js` reúne capitão, capitã, explorador 3 a 6 e exploradora 3 a 6 (`k.pg` no perfil). A escolha aparece na primeira entrada, em Jogadores e no álbum, com apelido escolhido por figuras. Só capitão e capitã têm poses desenhadas. Os outros oito reagem com movimento elástico sobre a imagem, e a exploradora em cadeira de rodas rola e balança, sem pular nem tombar. Quem entra no ranking geral publica também qual explorador usa.
