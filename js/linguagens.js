/* Inglês (u=5), Arte (u=6), Educação Física (u=7), Ensino Religioso (u=8) e Computação (u=9) */
const ING=String.raw`
0|IO|par|Cumprimentos|Greetings|Hello=Olá;Goodbye=Tchau;Good morning=Bom dia;Good night=Boa noite;Thank you=Obrigado
0|IV|par|Cores|Colours|Red=Vermelho;Blue=Azul;Yellow=Amarelo;Green=Verde;Pink=Rosa
0|IV|par|Animais|Animals|Dog=Cachorro;Cat=Gato;Fish=Peixe;Bird=Pássaro;Horse=Cavalo
1|IV|par|Números até 5|Numbers to five|One=Um;Two=Dois;Three=Três;Four=Quatro;Five=Cinco
1|IV|par|Família|Family|Mother=Mãe;Father=Pai;Sister=Irmã;Brother=Irmão;Grandmother=Avó
1|IV|par|Material escolar|School things|Book=Livro;Pencil=Lápis;Bag=Mochila;Chair=Cadeira;Eraser=Borracha
1|IO|par|Na sala de aula|In class|Sit down=Sente-se;Stand up=Levante-se;Listen=Escute;Open your book=Abra o livro
2|IV|par|Partes do corpo|Body parts|Head=Cabeça;Hand=Mão;Foot=Pé;Mouth=Boca;Eye=Olho
2|IV|par|Comidas|Food|Apple=Maçã;Bread=Pão;Milk=Leite;Rice=Arroz;Egg=Ovo
2|IV|cat|Grupos de palavras|Word groups|Animals:lion,duck,cow/Food:banana,cheese,cake/Colours:black,white,orange
2|IO|lac|Apresentar-se|Introducing yourself|My _ is Ana=name/old/from;I am seven years _=old/name/big;How _ you?=are/is/am
3|IV|par|Dias da semana|Days of the week|Monday=Segunda-feira;Tuesday=Terça-feira;Friday=Sexta-feira;Saturday=Sábado;Sunday=Domingo
3|IV|par|A casa|The house|Kitchen=Cozinha;Bedroom=Quarto;Bathroom=Banheiro;Living room=Sala;Garden=Jardim
3|IG|lac|Verbo to be|The verb to be|I _ a student=am/is/are;She _ my friend=is/am/are;They _ happy=are/is/am;It _ a dog=is/are/am
3|IO|par|Perguntas úteis|Useful questions|What is your name?=Qual é o seu nome?;How old are you?=Quantos anos você tem?;Where are you from?=De onde você é?;How are you?=Como você está?
4|IV|par|Profissões|Jobs|Teacher=Professor;Nurse=Enfermeiro;Farmer=Agricultor;Cook=Cozinheiro;Driver=Motorista
4|IV|ord|Meses do ano|Months|Toque nos meses em ordem.::January>February>March>April;May>June>July>August;September>October>November>December
4|IG|lac|Can e have|Can and have|A bird _ fly=can/is/has;I _ two brothers=have/has/am;She _ a red bike=has/have/is
4|IC|par|Inglês no mundo|English around the world|United Kingdom=Capital Londres;United States=Capital Washington;Canada=Fala inglês e francês;Australia=Fica na Oceania
5|IG|lac|Presente simples|Present simple|He _ football every day=plays/play/playing;We _ to school by bus=go/goes/going;She _ like onions=doesn't/don't/isn't;_ you like music?=Do/Does/Are
5|IG|par|Preposições de lugar|Prepositions of place|In=Dentro;On=Em cima, apoiado;Under=Embaixo;Behind=Atrás;Between=Entre
5|IV|ord|Rotina diária|Daily routine|Toque na ordem de um dia comum.::wake up>have breakfast>go to school>have dinner>go to bed
5|IC|cat|Palavras do inglês no dia a dia|English words we use|Tecnologia:mouse,download,online/Esporte:gol (goal),surf,skate
6|IG|lac|Presente contínuo|Present continuous|I am _ a book=reading/read/reads;They are _ now=playing/play/plays;She _ cooking=is/are/am;Look! It is _=raining/rain/rains
6|IG|par|Pronomes possessivos|Possessive adjectives|My=Meu;Your=Seu (de você);His=Dele;Her=Dela;Our=Nosso
6|IO|par|Verbos de ação|Action verbs|Run=Correr;Read=Ler;Write=Escrever;Swim=Nadar;Sleep=Dormir
6|IC|lac|Língua franca|A global language|O inglês usado entre falantes de línguas diferentes é uma língua _=franca/morta/secreta;No Reino Unido e nos Estados Unidos o sotaque é _=diferente/igual em toda parte/proibido
6|IV|cat|Tipos de texto em inglês|Texts in English|Recipe (receita):mix,flour,oven/Weather report (tempo):sunny,rainy,cloudy/Invitation (convite):party,date,place
`;
const ART=String.raw`
0|AV|cat|Desenhar, pintar e modelar|Draw, paint and model|Serve para pintar:pincel,tinta,guache/Serve para modelar:argila,massinha/Serve para desenhar:lápis de cor,giz de cera
0|AM|cat|Som e silêncio|Sound and silence|Som forte:trovão,tambor,sirene/Som fraco:sussurro,folha caindo,relógio de pulso
0|AT|par|Faz de conta|Make-believe|Máscara=Muda o rosto do personagem;Fantoche=Boneco que ganha vida na mão;Fantasia=Roupa de personagem;Palco=Lugar onde se apresenta
1|AV|par|Cores|Colours|Vermelho com amarelo=Laranja;Azul com amarelo=Verde;Azul com vermelho=Roxo;Branco com vermelho=Rosa
1|AM|cat|Instrumentos musicais|Instruments|Corda:violão,violino,cavaquinho/Sopro:flauta,trompete,clarinete/Percussão:pandeiro,tambor,triângulo
1|AD|cat|O corpo que dança|The dancing body|Movimento rápido:pular,girar correndo,bater os pés depressa/Movimento lento:balançar devagar,abaixar bem devagar,esticar os braços com calma
1|AT|cat|Expressões no teatro|Acting feelings|Alegria:sorriso,pulos,olhos brilhando/Tristeza:ombros caídos,choro,cabeça baixa
2|AV|par|Elementos da imagem|Elements of an image|Ponto=Menor marca no papel;Linha=Caminho de um ponto;Forma=Figura fechada;Textura=Sensação de liso ou áspero;Cor=Vermelho, azul e outras
2|AM|par|Propriedades do som|Properties of sound|Altura=Som grave ou agudo;Intensidade=Som forte ou fraco;Duração=Som curto ou longo;Timbre=Diferencia um instrumento de outro
2|AD|par|Danças do Brasil|Brazilian dances|Frevo=Dança de Pernambuco com sombrinha;Carimbó=Dança do Pará;Samba de roda=Tradição da Bahia;Quadrilha=Dança das festas juninas
2|AI|cat|Onde a arte acontece|Where art happens|Lugar de arte:museu,teatro,galeria,praça com artistas/Profissão da arte:pintora,ator,bailarino,músico
3|AV|par|Tipos de obra|Kinds of artwork|Escultura=Obra com volume;Pintura=Tinta sobre superfície;Fotografia=Imagem captada pela câmera;Grafite=Arte feita em muros com autorização;Colagem=União de recortes
3|AM|cat|Jeitos de fazer música|Making music|Usa a voz:coral,canto,parlenda cantada/Usa o corpo:palmas,estalar os dedos,sapateado
3|AT|par|Quem faz o teatro|Theatre people|Ator=Interpreta o personagem;Diretor=Coordena a encenação;Figurinista=Cria as roupas;Cenógrafo=Cria o cenário;Plateia=Quem assiste
3|AI|par|Patrimônio artístico|Artistic heritage|Cerâmica marajoara=Arte antiga da Ilha de Marajó;Cordel=Folheto de versos com xilogravura;Bumba meu boi=Festa com música, dança e teatro;Renda de bilro=Artesanato tecido com bastõezinhos
4|AV|par|Artistas do Brasil|Brazilian artists|Tarsila do Amaral=Pintou Abaporu;Candido Portinari=Pintou Guerra e Paz;Aleijadinho=Esculpiu os Profetas em Congonhas;Heitor dos Prazeres=Pintor e sambista
4|AM|par|Música brasileira|Brazilian music|Heitor Villa-Lobos=Compôs as Bachianas Brasileiras;Luiz Gonzaga=Conhecido como Rei do Baião;Chiquinha Gonzaga=Pioneira compositora e maestrina;Pixinguinha=Mestre do choro
4|AD|cat|Espaço na dança|Space in dance|Níveis do corpo:alto,médio,baixo/Direções:frente,trás,lado/Formações:roda,fila,pares
4|AI|cat|Arte e tecnologia|Art and technology|Arte feita com tecnologia:animação digital,fotografia,videoclipe/Arte feita só com as mãos e materiais:escultura de argila,desenho a carvão,bordado
5|AV|par|Estilos e movimentos|Styles and movements|Modernismo=Marcou a Semana de 1922;Barroco=Muito presente nas igrejas de Ouro Preto;Arte rupestre=Pinturas em paredes de rocha;Abstracionismo=Não representa figuras reconhecíveis;Arte indígena=Grafismos com sentidos próprios de cada povo
5|AM|par|Elementos da música|Elements of music|Ritmo=Organização dos sons no tempo;Melodia=Sequência de notas que se canta;Harmonia=Notas tocadas juntas;Partitura=Música escrita;Pulsação=Batida constante
5|AT|ord|Montar uma peça|Staging a play|Toque na ordem de preparar uma peça.::Escolher a história>Dividir os personagens>Ensaiar>Apresentar
5|AI|cat|Direito de autor|Authorship|Atitude correta:citar quem criou,pedir permissão,criar a própria versão/Atitude incorreta:assinar obra alheia,vender cópia sem autorização
6|AV|par|Linguagem visual|Visual language|Perspectiva=Cria sensação de profundidade;Contraste=Diferença marcante entre claro e escuro;Simetria=Lados que se espelham;Instalação=Obra que ocupa um espaço;Curadoria=Escolha e organização de uma exposição
6|AM|ord|Notas musicais|Musical notes|Toque nas notas em ordem.::Dó>Ré>Mi>Fá>Sol>Lá>Si
6|AD|cat|Gêneros de dança|Dance genres|Dança popular brasileira:maracatu,forró,samba/Outros gêneros:balé clássico,hip-hop,tango
6|AT|par|Jeitos de encenar|Ways of staging|Monólogo=Um ator fala sozinho em cena;Diálogo=Conversa entre personagens;Improviso=Cena criada na hora;Mímica=Encenação sem palavras;Roteiro=Texto que guia a cena
`;
const EDF=String.raw`
0|EB|cat|Brincadeiras com o corpo|Movement games|Usa mais as pernas:pular corda,correr,amarelinha/Usa mais as mãos:bola de gude,cinco marias,passa-anel
0|EG|cat|Movimentos do corpo|Body movements|Pernas:chutar,saltar,pedalar/Braços:arremessar,abraçar,remar
1|EB|par|Brincadeiras populares|Traditional games|Pega-pega=Um corre para tocar os outros;Esconde-esconde=Um conta e os outros se escondem;Amarelinha=Pula-se em casas riscadas;Cabra-cega=Brinca-se de olhos vendados;Peteca=Bate-se com a mão para não cair
1|ED|cat|Ritmos e cantigas|Songs and rhythms|Brincadeira cantada:ciranda,escravos de jó,roda cotia/Brincadeira sem música:dama,pique-bandeira,queimada
1|EG|cat|Cuidado ao brincar|Playing safely|Atitude segura:beber água,esperar a vez,amarrar o tênis/Atitude perigosa:empurrar na escada,brincar perto da rua,subir no muro
2|EB|par|Jogos da nossa cultura|Games of our culture|Queimada=Acertar o adversário com a bola;Pique-bandeira=Pegar a bandeira do outro time;Corrida de saco=Saltar dentro de um saco;Cabo de guerra=Puxar a corda em equipe
2|EE|cat|Esportes de marca e precisão|Measured and target sports|Marca (tempo ou distância):corrida,natação,salto em distância/Precisão (acertar o alvo):tiro com arco,boliche,bocha
2|EG|par|Ginástica geral|General gymnastics|Cambalhota=Rolar o corpo para a frente;Estrela=Apoiar as mãos e passar as pernas por cima;Avião=Equilibrar em um pé só;Ponte=Arquear o corpo com mãos e pés no chão
3|EE|cat|Tipos de esporte|Kinds of sport|Campo e taco:beisebol,críquete/Rede ou parede:vôlei,tênis,peteca/Invasão:futebol,basquete,handebol
3|ED|par|Danças do Brasil e do mundo|Dances|Frevo=Pernambuco;Carimbó=Pará;Tango=Argentina;Flamenco=Espanha;Vanerão=Sul do Brasil
3|EL|cat|Lutas com respeito|Martial arts and respect|Regra de boa luta:cumprimentar o colega,parar quando pedem,não machucar/É briga e não luta:bater com raiva,xingar,atacar quem não quer
4|EE|par|Regras dos esportes|Sport rules|Futebol=Só o goleiro pega com as mãos na área;Vôlei=Até três toques por equipe;Basquete=Pontua-se na cesta;Handebol=Joga-se a bola com as mãos;Atletismo=Reúne corridas, saltos e arremessos
4|EB|cat|Jogos de matriz indígena e africana|Indigenous and African games|Origem indígena:peteca,corrida com tora,arco e flecha/Origem africana:mancala,capoeira (também luta)
4|EL|par|Lutas do Brasil e do mundo|Martial arts|Capoeira=Luta afro-brasileira com berimbau;Huka-huka=Luta de povos do Xingu;Judô=Criado no Japão;Sumô=Luta japonesa em um círculo;Taekwondo=Criado na Coreia
5|EE|par|Fair play e inclusão|Fair play|Fair play=Jogar limpo e respeitar;Árbitro=Faz cumprir as regras;Paralimpíada=Jogos para atletas com deficiência;Goalball=Esporte com guizo na bola para pessoas cegas;Bocha paralímpica=Modalidade de precisão adaptada
5|EG|par|Capacidades do corpo|Physical abilities|Força=Vencer uma resistência;Flexibilidade=Amplitude dos movimentos;Resistência=Manter o esforço por mais tempo;Agilidade=Mudar de direção com rapidez;Equilíbrio=Manter o corpo estável
5|ED|cat|Danças de salão e urbanas|Ballroom and street dance|Dança de salão:forró,bolero,valsa/Dança urbana:breaking,popping,passinho
6|EE|cat|Tipos de esporte|Sport categories|Técnico-combinatório:ginástica artística,nado artístico,skate/Rede ou parede:badminton,squash,tênis de mesa/Invasão:futsal,rúgbi,hóquei
6|EG|cat|Saúde e atividade física|Health and exercise|Ajuda a saúde:aquecer antes,beber água,dormir bem,caminhar/Atrapalha a saúde:ficar horas parado,treinar com dor forte,não se hidratar
6|EA|cat|Práticas de aventura|Adventure activities|Urbana:skate,parkour,patins/Na natureza:trilha,rapel,canoagem
6|EL|lac|Valores nas lutas|Values in martial arts|Antes e depois da luta, os atletas se _=cumprimentam/ignoram/provocam;A capoeira é jogada dentro de uma _=roda/piscina/quadra de tênis
`;
const REL=String.raw`
0|RI|cat|Eu e o outro|Me and others|Gesto de carinho:abraçar com permissão,dividir,cuidar/Gesto que magoa:empurrar,zombar,excluir
0|RM|par|Sentimentos|Feelings|Alegria=Quando algo bom acontece;Saudade=Falta de quem está longe;Medo=Quando algo parece perigoso;Gratidão=Vontade de agradecer
1|RI|cat|Semelhantes e diferentes|Alike and different|Atitude de respeito:ouvir a crença do colega,perguntar com educação,esperar a vez/Atitude de desrespeito:rir da roupa religiosa,debochar da oração,proibir o colega de falar
1|RM|lac|Convivência|Living together|Cada pessoa tem um nome e uma _ própria=história/nota/senha;Respeitar o outro é aceitar que ele pode ser _=diferente/invisível/menor
2|RI|cat|Acolher e cuidar|Welcoming and caring|Cuidado com pessoas:visitar os avós,consolar um amigo,ajudar em casa/Cuidado com a natureza:regar plantas,não maltratar animais,juntar o lixo
2|RM|par|Símbolos e memórias|Symbols and memories|Fotografia=Guarda a lembrança de um momento;Aliança=Símbolo de compromisso;Bandeira=Símbolo de um país ou grupo;Festa=Celebra algo importante;Alimento=Pode ter sentido especial em celebrações
3|RM|par|Lugares sagrados|Sacred places|Igreja=Espaço de culto cristão;Mesquita=Espaço de oração muçulmano;Sinagoga=Espaço de reunião judaico;Terreiro=Espaço de religiões afro-brasileiras;Templo budista=Espaço de meditação e prática
3|RC|cat|Práticas celebrativas|Celebrations|Momento de celebrar:nascimento,casamento,colheita/Forma de celebrar:cantar,dançar,partilhar comida
4|RM|par|Textos e tradições|Texts and traditions|Bíblia=Livro sagrado do cristianismo;Alcorão=Livro sagrado do islamismo;Torá=Texto sagrado do judaísmo;Tradição oral=Sabedoria passada pela fala, como em povos indígenas e africanos
4|RI|par|Líderes e funções|Religious leaders|Padre=Líder na Igreja Católica;Pastor=Líder em igrejas evangélicas;Rabino=Mestre no judaísmo;Imã=Conduz a oração no islamismo;Ialorixá=Mãe de santo em religiões afro-brasileiras
4|RC|lac|Liberdade de crença|Freedom of belief|No Brasil a Constituição garante a liberdade de _=crença/furto/poluição;Ofender alguém por sua religião é _=intolerância/educação/direito;Quem não tem religião também deve ser _=respeitado/excluído/obrigado a ter
5|RC|par|Narrativas e mitos|Sacred stories|Mito=Narrativa que explica origens;Rito=Ação repetida com sentido especial;Símbolo=Sinal que representa uma ideia;Oralidade=Transmissão pela fala;Ancestral=Antepassado respeitado
5|RI|cat|Diálogo entre pessoas|Dialogue|Favorece a paz:escutar,informar-se antes de julgar,cooperar/Gera conflito:espalhar boato,impor a própria crença,zombar
6|RC|par|Escritos e ensinamentos|Scriptures and teachings|Vedas=Textos antigos do hinduísmo;Tripitaka=Coleção de textos budistas;Evangelhos=Narram a vida de Jesus;Alcorão=Revelação para os muçulmanos;Torá=Cinco primeiros livros da tradição judaica
6|RM|cat|Ética nas tradições e filosofias|Shared values|Valor de convivência:solidariedade,justiça,compaixão,honestidade/Contrário à convivência:violência,preconceito,mentira,ganância
`;
const COMP=String.raw`
0|OM|cat|Aparelhos digitais|Digital devices|Usa eletricidade ou bateria:celular,tablet,computador,televisão/Não usa:livro de papel,bola,giz,bambolê
0|OP|ord|Passo a passo|Step by step|Toque na ordem certa.::Pegar a escova>Colocar a pasta>Escovar os dentes>Enxaguar a boca;Abrir a torneira>Molhar as mãos>Ensaboar>Enxaguar
1|OP|ord|Algoritmos do dia a dia|Everyday algorithms|Toque na ordem do algoritmo.::Pegar o pão>Abrir o pão>Passar o recheio>Comer;Acordar>Vestir o uniforme>Ir para a escola
1|OP|cat|Organizar objetos|Sorting objects|Redondo:bola,moeda,roda/Com cantos:dado,caixa,livro
1|OM|par|Partes do computador|Computer parts|Tela=Mostra as imagens;Teclado=Serve para escrever;Mouse=Move a seta;Alto-falante=Emite o som;Câmera=Capta imagens
1|OC|cat|Segurança na internet|Staying safe online|Pode fazer:pedir ajuda a um adulto,parar se algo assustar/Não deve fazer:contar o endereço a estranhos,enviar foto a desconhecido,passar a senha
2|OP|par|Instruções e padrões|Instructions and patterns|Algoritmo=Passos para resolver algo;Padrão=Algo que se repete;Repetição=Fazer o mesmo várias vezes;Erro (bug)=Passo que sai errado;Depurar=Achar e corrigir o erro
2|OM|cat|Entrada e saída|Input and output|Entrada de dados:teclado,microfone,câmera/Saída de dados:tela,impressora,caixa de som
2|OC|cat|Tempo de tela|Screen time|Uso saudável:fazer pausas,combinar horários,brincar fora da tela/Uso que faz mal:tela na hora de dormir,não largar na refeição
3|OP|lac|Condições|Conditions|Se chover, _ o guarda-chuva=leve/coma/apague;Repita 4 vezes: andar e virar. O robô desenha um _=quadrado/triângulo/círculo;Para somar 1 cinco vezes, usamos uma _=repetição/condição falsa/senha
3|OM|par|Dados e arquivos|Data and files|Arquivo=Informação salva com um nome;Pasta=Guarda arquivos;Dado=Informação que se registra;Senha=Protege o acesso;Internet=Rede que liga computadores no mundo
3|OC|cat|Senhas fortes|Strong passwords|Senha fraca:123456,o próprio nome,data de aniversário/Cuidado correto:não contar a colegas,misturar letras e números
4|OP|par|Lógica|Logic|Sequência=Passos um após o outro;Condição=Decide o que fazer;Laço=Repete um trecho;Variável=Guarda um valor que pode mudar;Verdadeiro ou falso=Resposta de uma condição
4|OM|par|Hardware e software|Hardware and software|Hardware=Partes físicas do aparelho;Software=Programas e aplicativos;Sistema operacional=Controla o aparelho;Memória=Guarda dados;Processador=Executa as instruções
4|OC|cat|Fontes confiáveis|Reliable sources|Ajuda a confiar:autor identificado,data,outras fontes dizem o mesmo/Sinal de alerta:título exagerado,pede para repassar já,sem autor
5|OP|par|Organização de dados|Organising data|Lista=Itens em ordem;Tabela=Dados em linhas e colunas;Grafo=Pontos ligados por linhas;Entrada=O que o programa recebe;Saída=O que o programa devolve
5|OM|lac|Como a informação vira bits|Bits|O computador representa informações com _ e 1=0/2/9;Cada 0 ou 1 é chamado de _=bit/pixel de tinta/senha;Uma imagem na tela é formada por _=pixels/sílabas/parafusos
5|OC|cat|Cidadania digital|Digital citizenship|Atitude ética:pedir permissão para postar foto,citar a fonte,denunciar agressão a um adulto/Cyberbullying:espalhar apelido,expor foto para humilhar,excluir e ofender em grupo
6|OP|par|Decompor problemas|Decomposing problems|Decomposição=Dividir em partes menores;Abstração=Focar no que importa;Reconhecer padrões=Ver o que se repete;Algoritmo=Descrever a solução em passos;Generalização=Usar a solução em casos parecidos
6|OM|par|Redes|Networks|Servidor=Computador que oferece serviços;Roteador=Distribui a conexão;Protocolo=Regras de comunicação;Nuvem=Arquivos guardados em servidores;Criptografia=Embaralha dados para proteger
6|OC|cat|Inteligência artificial e privacidade|AI and privacy|Uso responsável:conferir a resposta da IA,proteger dados pessoais,dizer quando usou IA/Uso arriscado:copiar sem ler,enviar documentos a qualquer site,acreditar em toda imagem
`;
