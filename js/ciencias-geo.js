/* Ciências (u=3) e Geografia (u=4), Pré ao 6º ano. Uma habilidade por linha: ano|área|tipo|nome|nome em inglês|dados */
const CIE=String.raw`
0|CV|par|Meu corpo e os sentidos|My body and senses|Olhos=Servem para ver;Ouvidos=Servem para ouvir;Nariz=Serve para sentir cheiros;Língua=Ajuda a sentir os sabores;Pele=Sente o quente e o frio
0|CV|cat|Animais e plantas|Animals and plants|Animal:cachorro,borboleta,peixe,galinha,sapo/Planta:mangueira,roseira,capim,cacto,girassol
0|CT|cat|O céu de dia e de noite|The sky by day and night|Aparece de dia:sol,céu claro,sombra bem forte/Aparece de noite:estrelas,céu escuro,coruja voando
0|CM|cat|Quente e frio|Hot and cold|Quente:fogo,sopa fumegando,ferro ligado,sol do meio-dia/Frio:gelo,sorvete,neve,água da geladeira
0|CV|ord|Como a planta cresce|How a plant grows|Toque na ordem em que acontece.::Semente>Broto>Planta>Flor>Fruto
0|CV|cat|Hábitos de higiene|Hygiene habits|Cuida da saúde:lavar as mãos,escovar os dentes,tomar banho,cortar as unhas/Faz mal à saúde:comer com a mão suja,dividir a escova de dentes,beber água suja
1|CM|par|De que são feitos os objetos|What objects are made of|Janela=Vidro;Cadeira escolar antiga=Madeira;Panela=Metal;Garrafa de refrigerante=Plástico;Caderno=Papel
1|CM|cat|Descarte e reciclagem|Recycling|Lixo reciclável:garrafa PET,lata de alumínio,jornal,pote de vidro/Lixo orgânico:casca de banana,resto de comida,borra de café,folhas secas
1|CV|par|Partes do corpo|Body parts|Cabeça=Onde ficam os olhos e a boca;Joelho=Dobra no meio da perna;Cotovelo=Dobra no meio do braço;Tronco=Onde ficam o peito e a barriga;Pescoço=Liga a cabeça ao tronco
1|CV|cat|Somos diferentes|We are different|Atitude de respeito:brincar com todos,ouvir o colega,elogiar o desenho,incluir quem usa cadeira de rodas/Atitude de desrespeito:colocar apelido,rir do cabelo de alguém,deixar o colega de fora
1|CT|cat|Atividades do dia e da noite|Day and night activities|Maioria das pessoas faz de dia:ir à escola,almoçar,jogar bola no sol/Maioria das pessoas faz de noite:dormir,jantar,ver as estrelas
1|CT|ord|Os momentos do dia|Parts of the day|Toque na ordem do dia.::Amanhecer>Meio-dia>Entardecer>Noite
2|CM|par|Propriedades dos materiais|Properties of materials|Vidro=Transparente e quebra fácil;Borracha=Elástica;Metal=Conduz bem o calor;Esponja=Absorve água;Plástico=Impermeável e leve
2|CM|cat|Prevenção de acidentes|Staying safe at home|Seguro:pedir ajuda a um adulto,brincar longe do fogão,guardar os brinquedos/Perigoso:mexer em tomada,beber produto de limpeza,brincar com fósforo,subir na janela
2|CV|par|Partes da planta|Parts of a plant|Raiz=Prende a planta e puxa água;Caule=Sustenta e leva a seiva;Folha=Faz o alimento da planta;Flor=Participa da reprodução;Fruto=Protege as sementes
2|CV|cat|Animais do nosso convívio|Animals around us|Animal doméstico:cachorro,gato,galinha,vaca/Animal silvestre:onça,jacaré,tamanduá,arara solta na mata
2|CV|lac|Do que a planta precisa|What plants need|A planta precisa de água e de _ para viver=luz/plástico/barulho;Quem puxa a água do solo é a _=raiz/flor/fruta;Sem água a planta _=murcha/engorda/anda
2|CT|lac|O Sol e as sombras|The Sun and shadows|O Sol aparece pela manhã no lado _=leste/oeste/de baixo;Ao meio-dia a sombra fica mais _=curta/comprida/colorida;No fim da tarde o Sol se põe no lado _=oeste/leste/de cima
3|CM|cat|De onde vem o som|Sources of sound|Produz som:violão,tambor,sino,apito/Não produz som sozinho:pedra parada,livro fechado,almofada
3|CM|par|Luz e materiais|Light and materials|Vidro limpo=A luz atravessa quase toda;Parede=A luz não atravessa;Papel vegetal=Deixa passar parte da luz;Espelho=Reflete a luz;Prisma=Separa a luz em cores
3|CM|cat|Cuidados com ouvidos e olhos|Ear and eye care|Protege:volume baixo no fone,óculos de sol,descansar os olhos da tela/Prejudica:som muito alto,olhar direto para o Sol,enfiar objeto no ouvido
3|CV|cat|Grupos de animais|Animal groups|Mamífero:baleia,morcego,cavalo/Ave:pinguim,galinha,beija-flor/Peixe:tubarão,sardinha,piranha/Réptil:cobra,jabuti,lagarto
3|CV|ord|Ciclos de vida|Life cycles|Toque na ordem do ciclo de vida.::Ovo>Lagarta>Casulo>Borboleta;Ovo>Girino>Sapo jovem>Sapo adulto
3|CT|par|A Terra e o céu|Earth and sky|Terra=Planeta onde vivemos, quase esférico;Sol=Estrela que ilumina o dia;Lua=Satélite natural da Terra;Solo=Camada onde se planta;Oceano=Cobre a maior parte do planeta
4|CM|cat|Transformações dos materiais|Changes in materials|Dá para desfazer:derreter gelo,congelar suco,dissolver sal na água/Não dá para desfazer:queimar papel,cozinhar um ovo,assar um bolo
4|CM|par|Misturas e separação|Mixtures and separation|Filtração=Separa o pó de café do líquido;Catação=Separa pedrinhas do feijão com a mão;Peneiração=Separa areia fina de pedras;Evaporação=Obtém o sal da água do mar;Ímã=Retira pregos da serragem
4|CV|par|Cadeias alimentares|Food chains|Produtor=Faz o próprio alimento, como as plantas;Consumidor=Come plantas ou animais;Decompositor=Desfaz restos, como fungos;Herbívoro=Come só plantas;Carnívoro=Come outros animais
4|CV|par|Microrganismos|Microorganisms|Levedura=Faz a massa do pão crescer;Lactobacilo=Ajuda a fazer iogurte;Vírus=Causa a gripe;Vacina=Prepara o corpo para se defender;Sabão=Ajuda a tirar germes das mãos
4|CT|par|Pontos cardeais e tempo|Directions and time|Leste=Lado em que o Sol nasce;Oeste=Lado em que o Sol se põe;Bússola=Aponta para o norte;Gnômon=Haste que marca as horas pela sombra;Calendário=Organiza dias, meses e anos
4|CT|ord|Fases da Lua|Moon phases|Toque nas fases da Lua em ordem, a partir da Lua nova.::Nova>Crescente>Cheia>Minguante
5|CM|par|Estados físicos da água|States of water|Fusão=Do sólido para o líquido;Solidificação=Do líquido para o sólido;Vaporização=Do líquido para o gasoso;Condensação=Do gasoso para o líquido;Sublimação=Do sólido direto para o gasoso
5|CM|cat|Consumo consciente|Responsible consumption|Ajuda o ambiente:fechar a torneira,apagar a luz,reutilizar potes,separar o lixo/Prejudica o ambiente:jogar óleo na pia,queimar lixo,banho muito demorado,desmatar
5|CV|par|Sistemas do corpo|Body systems|Digestório=Transforma o alimento em nutrientes;Respiratório=Troca gás oxigênio e gás carbônico;Circulatório=Leva o sangue pelo corpo;Urinário=Filtra o sangue e produz urina;Nervoso=Comanda o corpo
5|CV|cat|Alimentação equilibrada|Balanced diet|Fontes de vitaminas:laranja,cenoura,couve,mamão/Fontes de proteínas:feijão,ovo,peixe,frango/Consumir com moderação:refrigerante,salgadinho,bala,biscoito recheado
5|CT|par|Constelações e movimentos|Sky movements|Rotação=Giro da Terra que dura um dia;Translação=Volta em torno do Sol que dura um ano;Constelação=Grupo de estrelas vistas como figura;Telescópio=Aumenta a visão de astros distantes;Cruzeiro do Sul=Ajuda a achar o sul
5|CM|ord|Ciclo da água|Water cycle|Toque na ordem do ciclo da água.::Evaporação>Formação de nuvens>Chuva>Água nos rios e no solo
6|CM|cat|Misturas homogêneas e heterogêneas|Types of mixture|Homogênea:água e sal,água e álcool,ar filtrado,água e açúcar dissolvido/Heterogênea:água e óleo,água e areia,feijão com pedras,granito
6|CM|cat|Transformação química|Chemical change|Transformação química:ferrugem,fruta apodrecendo,vela queimando,bolo assando/Transformação física:gelo derretendo,papel rasgado,copo quebrado,sal dissolvendo
6|CV|par|A célula|The cell|Célula=Unidade básica dos seres vivos;Núcleo=Guarda o material genético;Membrana=Controla o que entra e sai;Citoplasma=Onde ficam as organelas;Tecido=Conjunto de células parecidas
6|CV|par|Sistema nervoso e visão|Nervous system and sight|Cérebro=Interpreta as informações;Neurônio=Célula que transmite impulsos;Retina=Recebe a imagem no fundo do olho;Miopia=Dificuldade de ver de longe;Hipermetropia=Dificuldade de ver de perto
6|CT|par|Camadas da Terra|Layers of the Earth|Crosta=Camada externa e sólida;Manto=Camada intermediária e muito quente;Núcleo=Centro, rico em ferro e níquel;Atmosfera=Camada de gases ao redor;Rocha sedimentar=Onde se formam muitos fósseis
6|CT|lac|Dia, noite e estações|Day, night and seasons|O dia e a noite acontecem por causa da _ da Terra=rotação/translação/forma da Lua;As estações dependem da inclinação do _ e da translação=eixo/mar/satélite;Uma volta em torno do Sol dura cerca de _ dias=365/30/100
`;
const GEO=String.raw`
0|GS|cat|Lugares que eu conheço|Places I know|Fica dentro de casa:cama,fogão,sofá,chuveiro/Fica na rua:semáforo,poste,ponto de ônibus,calçada
0|GR|cat|Em cima e embaixo|Above and below|Está no céu:nuvem,pássaro voando,arco-íris/Está no chão:pedra,formiga,tapete
0|GN|cat|Natureza ou feito por pessoas|Natural or made by people|Natureza:rio,montanha,árvore,praia/Feito por pessoas:ponte,prédio,carro,estrada
0|GN|cat|Sol e chuva|Sun and rain|Uso quando chove:guarda-chuva,capa,galocha/Uso no sol forte:boné,protetor solar,óculos escuros
0|GT|par|Onde se trabalha|Where people work|Hospital=Onde o médico trabalha;Escola=Onde a professora ensina;Fazenda=Onde o agricultor planta;Padaria=Onde se faz o pão
1|GS|par|Minha casa e minha escola|Home and school|Moradia=Lugar onde se mora;Vizinhança=Pessoas e casas em volta;Pátio=Área aberta da escola;Biblioteca=Sala de livros;Praça=Lugar público de lazer
1|GS|cat|Brincadeiras em cada lugar|Play spaces|Boa para lugar aberto:pipa,pega-pega,futebol/Boa para dentro de casa:dominó,quebra-cabeça,jogo da memória
1|GC|cat|Ritmos da natureza|Rhythms of nature|Muda no verão chuvoso:rios cheios,chão molhado,plantas verdes/Muda em época de seca:rios baixos,poeira no ar,folhas secas
1|GR|par|Representar lugares|Drawing places|Desenho do trajeto=Mostra o caminho de casa à escola;Maquete=Miniatura de um lugar;Legenda=Explica os símbolos;Planta baixa=Lugar visto de cima
1|GN|cat|Cuidar do lugar|Caring for places|Cuida:jogar lixo na lixeira,plantar uma muda,economizar água/Estraga:pichar o muro,arrancar plantas,jogar lixo no rio
2|GS|par|O bairro e sua gente|The neighbourhood|Migrante=Quem se mudou de um lugar para outro;Comércio=Lugar de comprar e vender;Posto de saúde=Atende quem precisa de cuidado;Associação de moradores=Grupo que busca melhorias;Feira=Venda de alimentos na rua
2|GC|cat|Transportes|Transport|Terrestre:ônibus,trem,bicicleta/Aquático:barco,balsa,navio/Aéreo:avião,helicóptero,balão
2|GC|cat|Comunicação|Communication|Usado há muito tempo:carta,telegrama,rádio de válvula/Usado muito hoje:mensagem no celular,videochamada,correio eletrônico
2|GT|cat|Trabalho no dia e na noite|Work by day and night|Atividade do campo:plantar milho,ordenhar vaca,colher café/Atividade da cidade:dirigir metrô,atender em loja,consertar semáforo
2|GN|cat|Uso do solo e da água|Using soil and water|Uso responsável:regar no fim da tarde,consertar vazamento,adubar com composto/Uso prejudicial:queimar o pasto,jogar veneno no rio,cortar a mata da nascente
3|GS|cat|Campo e cidade|Country and city|Mais comum no campo:plantações,pastagens,sítios/Mais comum na cidade:prédios altos,trânsito intenso,shopping
3|GS|par|Povos e comunidades tradicionais|Traditional communities|Indígenas=Povos originários do território;Quilombolas=Comunidades descendentes de quilombos;Ribeirinhos=Vivem à beira dos rios;Caiçaras=Comunidades do litoral do Sudeste e do Sul;Extrativistas=Coletam produtos da natureza
3|GT|par|Da matéria-prima ao produto|From raw material to product|Leite=Vira queijo;Trigo=Vira farinha;Algodão=Vira tecido;Cana-de-açúcar=Vira açúcar;Argila=Vira tijolo
3|GR|par|Símbolos do mapa|Map symbols|Linha azul=Rio;Área verde=Vegetação ou parque;Avião=Aeroporto;Cruz=Hospital ou posto de saúde;Escala=Relação entre o mapa e o real
3|GN|cat|Os três R|The three Rs|Reduzir:usar menos sacolas,imprimir menos/Reutilizar:usar pote de vidro de novo,doar roupa/Reciclar:enviar latas à coleta,transformar papel usado
3|GN|par|Paisagens e suas marcas|Landscapes|Morro=Elevação pequena do relevo;Planície=Terreno baixo e plano;Nascente=Onde o rio começa;Erosão=Desgaste do solo;Desmatamento=Retirada da vegetação
4|GS|par|Território e cultura|Territory and culture|Município=Tem prefeito e vereadores;Estado=Tem governador;País=Tem presidente no caso do Brasil;Fronteira=Limite entre territórios;Terra indígena=Território reconhecido de um povo originário
4|GS|cat|Matrizes culturais|Cultural roots|Herança indígena:comer tapioca,dormir em rede,palavras como abacaxi/Herança africana:samba,capoeira,palavras como moleque/Herança europeia:língua portuguesa,festa junina de origem cristã
4|GC|cat|Regiões do Brasil|Regions of Brazil|Norte:Amazonas,Pará,Acre/Nordeste:Bahia,Ceará,Pernambuco/Centro-Oeste:Goiás,Mato Grosso/Sudeste:Minas Gerais,São Paulo/Sul:Paraná,Santa Catarina
4|GT|cat|Setores da economia|Economic sectors|Agropecuária e extrativismo:plantar soja,pescar,criar gado/Indústria:montar carros,fabricar tecido,refinar petróleo/Comércio e serviços:vender roupas,dar aula,transportar passageiros
4|GR|par|Orientação nos mapas|Reading maps|Norte=Costuma ficar no alto do mapa;Nordeste=Fica entre o norte e o leste;Sudoeste=Fica entre o sul e o oeste;Imagem de satélite=Foto da Terra vista do espaço;Título=Diz o assunto do mapa
4|GN|cat|Áreas protegidas|Protected areas|Ajuda a conservar:parque nacional,reserva extrativista,mata ciliar/Ameaça a natureza:garimpo ilegal,queimada,caça
5|GS|lac|População|Population|A contagem oficial da população do Brasil se chama _=censo/eleição/safra;Quem vem de outro país morar aqui é um _=imigrante/turista/eleitor;A saída do campo para a cidade se chama êxodo _=rural/urbano/escolar
5|GC|par|Redes e cidades|Networks and cities|Metrópole=Grande cidade que influencia uma região;Urbanização=Crescimento da população nas cidades;Rodovia=Via para carros e caminhões;Porto=Lugar de embarque de navios;Conurbação=Cidades que cresceram até se juntar
5|GT|par|Tecnologia e trabalho|Technology and work|Mecanização=Máquinas no lugar de trabalho manual;Automação=Sistemas que funcionam quase sozinhos;Hidrelétrica=Gera energia com a água;Parque eólico=Gera energia com o vento;Painel solar=Gera energia com a luz
5|GR|cat|Tipos de mapa|Kinds of map|Mapa físico:relevo,rios,altitude/Mapa político:estados,capitais,fronteiras
5|GN|cat|Poluição|Pollution|Poluição do ar:fumaça de fábrica,gás de escapamento/Poluição da água:esgoto sem tratamento,óleo derramado/Poluição sonora:buzina constante,som muito alto
6|GS|par|Paisagem e transformação|Changing landscapes|Paisagem=Tudo o que a vista alcança em um lugar;Lugar=Espaço com que se tem ligação;Espaço geográfico=Espaço transformado pela sociedade;Agente natural=Vento, chuva e rios;Agente humano=Pessoas que constroem e desmatam
6|GC|par|A Terra em sistemas|Earth systems|Litosfera=Parte sólida externa;Hidrosfera=Conjunto das águas;Atmosfera=Camada de gases;Biosfera=Onde existe vida;Bacia hidrográfica=Área drenada por um rio e afluentes
6|GR|par|Coordenadas e escala|Coordinates and scale|Latitude=Distância em graus até o Equador;Longitude=Distância em graus até Greenwich;Paralelo=Linha paralela ao Equador;Meridiano=Linha que liga os polos;Escala 1:100=1 cm vale 1 m
6|GN|cat|Biomas do Brasil|Brazilian biomes|Amazônia:vitória-régia,floresta muito úmida/Caatinga:mandacaru,clima semiárido/Cerrado:pequi,árvores de tronco torto/Pantanal:tuiuiú,planície alagável
6|GN|cat|Clima e tempo|Climate and weather|Tempo (momento):hoje choveu cedo,agora faz calor/Clima (longo prazo):o sertão é semiárido,a Amazônia é equatorial úmida
6|GT|cat|Fontes de energia|Energy sources|Renovável:solar,eólica,biomassa/Não renovável:petróleo,carvão mineral,gás natural
`;
