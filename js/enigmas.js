/* Ilhas do Saber · enigmas educativos: charadas com pistas, contas com figuras, sequências, código secreto e letras embaralhadas */
/* nível|matéria|resposta|outras opções|pistas */
const ENIG=`0|Ciências|Sol|Lua,Lâmpada,Nuvem|Eu apareço de dia.;Eu aqueço a Terra.;Sou uma estrela.
0|Ciências|Chuva|Vento,Areia,Sombra|Eu caio do céu.;Encho rios e poças.;Para me evitar, usam guarda-chuva.
0|Ciências|Nariz|Orelha,Mão,Joelho|Fico no meio do rosto.;Ajudo a respirar.;Sinto o cheiro das flores.
0|Ciências|Abelha|Formiga,Peixe,Sapo|Tenho asas e listras.;Visito flores.;Faço mel.
0|Português|Livro|Bola,Copo,Sapato|Tenho folhas, mas não sou árvore.;Guardo histórias.;Você me abre para ler.
0|Matemática|Triângulo|Círculo,Quadrado,Retângulo|Sou uma figura plana.;Tenho pontas.;Tenho exatamente três lados.
0|Geografia|Mar|Deserto,Rua,Morro|Sou muito grande.;Tenho água salgada.;Tenho ondas e praias.
0|Educação Física|Corda|Peteca,Bola,Pipa|Sou comprida.;Duas pessoas podem me girar.;Você pula por cima de mim.
0|Arte|Verde|Roxo,Laranja,Rosa|Sou uma cor.;Apareço nas folhas.;Nasço da mistura de azul com amarelo.
0|Ciências|Sapo|Gato,Galinha,Cavalo|Quando nasci, eu era um girino.;Vivo perto da água.;Eu coaxo.
1|Ciências|Vapor de água|Gelo,Fumaça,Areia|Sou feito de água.;Apareço quando a chaleira ferve.;Sou a água em estado gasoso.
1|Ciências|Raiz|Flor,Fruto,Folha|Quase sempre fico escondida.;Seguro a planta no chão.;Puxo água do solo.
1|Ciências|Morcego|Coruja,Pinguim,Borboleta|Eu voo.;Saio à noite.;Sou um mamífero.
1|Geografia|Bússola|Relógio,Termômetro,Régua|Cabo na palma da mão.;Tenho uma agulha que se mexe.;Aponto para o norte.
1|Geografia|Ilha|Península,Montanha,Vale|Sou um pedaço de terra.;Posso ser grande ou pequena.;Tenho água por todos os lados.
1|História|Museu|Mercado,Hospital,Estádio|Guardo coisas antigas.;As pessoas me visitam para aprender.;Sou a casa da memória e das exposições.
1|Português|Dicionário|Gibi,Agenda,Receita|Estou cheio de palavras.;Sigo a ordem alfabética.;Explico o que cada palavra quer dizer.
1|Matemática|Relógio|Balança,Calendário,Régua|Tenho números em volta.;Trabalho sem parar.;Mostro as horas e os minutos.
1|Computação|Senha|Tela,Teclado,Mouse|Não devo ser contada a estranhos.;Protejo suas contas.;Você digita para entrar.
1|Inglês|Dog|Cat,Bird,Fish|Sou uma palavra em inglês.;O animal que eu nomeio late.;Começo com a letra D.
1|Arte|Flauta|Tambor,Violão,Chocalho|Sou um instrumento.;Sou comprida e tenho furos.;Você me toca soprando.
1|Ensino Religioso|Respeito|Pressa,Inveja,Preguiça|Sou uma atitude.;Aceito que as pessoas são diferentes.;Trato o outro como quero ser tratado.
2|Ciências|Fotossíntese|Respiração,Digestão,Evaporação|Acontece nas plantas.;Precisa de luz, água e gás carbônico.;Produz alimento e libera oxigênio.
2|Ciências|Coração|Pulmão,Estômago,Cérebro|Sou um músculo.;Não paro nem quando você dorme.;Bombeio o sangue.
2|Ciências|Eclipse do Sol|Arco-íris,Aurora,Maré|Acontece de vez em quando.;O dia escurece por alguns minutos.;A Lua passa na frente do Sol.
2|Geografia|Linha do Equador|Meridiano de Greenwich,Trópico de Câncer,Círculo Polar|Sou uma linha que ninguém vê.;Dou a volta na Terra.;Separo o hemisfério Norte do Sul.
2|Geografia|Amazônia|Caatinga,Pampa,Cerrado|Sou um bioma brasileiro.;Chove muito em mim.;Tenho a maior floresta tropical do mundo.
2|História|Abolição|Independência,República,Revolta|Sou um fato de 1888.;Fui fruto de muita luta.;Acabei legalmente com a escravidão no Brasil.
2|História|Fonte histórica|Lenda,Mapa do tempo,Calendário|Posso ser carta, foto ou objeto.;Quem estuda o passado me procura.;Dou pistas sobre como as pessoas viviam.
2|Português|Metáfora|Rima,Sinônimo,Onomatopeia|Sou uma figura de linguagem.;Comparo sem usar a palavra como.;Exemplo: aquele menino é um foguete.
2|Matemática|Número primo|Número par,Múltiplo,Fração|Sou um número natural maior que 1.;Não gosto de muitas divisões.;Só divido exato por 1 e por mim.
2|Matemática|Perímetro|Área,Volume,Ângulo|Sou uma medida.;Dou a volta na figura.;Sou a soma dos lados.
2|Computação|Algoritmo|Arquivo,Pixel,Antivírus|Posso estar numa receita.;Sigo uma ordem.;Sou uma sequência de passos para resolver algo.
2|Inglês|Library|Bakery,School,Park|Sou uma palavra em inglês.;É um lugar silencioso.;Lá você pega livros emprestados.
2|Arte|Mosaico|Escultura,Gravura,Colagem em tecido|Sou uma obra de arte.;Sou feita de muitos pedacinhos.;Uso peças pequenas de pedra, vidro ou cerâmica.
2|Educação Física|Cooperação|Competição,Velocidade,Equilíbrio|Apareço nos jogos em equipe.;Ninguém vence sozinho comigo.;Sou o ato de ajudar uns aos outros.`.split('\n').map(l=>{const [n,m,a,o,p]=l.split('|');return{n:+n,m,a,o:o.split(','),p:p.split(';')}});
const PALAVRAS=[[['bola','Serve para chutar.'],['gato','Mia.'],['casa','Lugar onde se mora.'],['flor','Enfeita o jardim.'],['pato','Nada e faz quá.'],['mesa','Onde se apoia o prato.']],[['escola','Lugar de aprender.'],['planta','Precisa de água e sol.'],['amigo','Quem brinca com você.'],['janela','Deixa entrar a luz.'],['floresta','Muitas árvores juntas.'],['planeta','A Terra é um.']],[['oceano','Imensidão de água salgada.'],['energia','Faz as coisas funcionarem.'],['cultura','Costumes e saberes de um povo.'],['triângulo','Tem três lados.'],['memória','Guarda lembranças.'],['república','Forma de governo do Brasil.']]];
const Enig={seen:[],kinds:['pistas','figuras','sequencia','codigo','letras']};
Enig.lv=y=>y<2?0:y<4?1:2;
Enig.make=(L,kind)=>{kind=kind||pick(Enig.kinds);const opts=a=>{const s=new Set([a]);while(s.size<4){const x=a+R(-6,6);if(x>=0)s.add(x)}return shuf([...s]).map(String)};
 if(kind==='pistas'){let P=ENIG.filter(e=>e.n===L&&!Enig.seen.includes(e.a));if(!P.length){Enig.seen=[];P=ENIG.filter(e=>e.n===L)}const e=pick(P);Enig.seen.push(e.a);return{kind,t:`${e.m}: quem sou eu?`,clues:e.p,opts:shuf([e.a,...e.o]),a:e.a}}
 if(kind==='figuras'){const [A,B,C]=shuf(['🍎','🐚','⭐','🐠','🌼','⚽']);const a=R(2,L?12:5),b=R(1,L?9:4),c=R(2,6);
  const lines=L===0?[`${A} + ${A} = ${2*a}`,`${A} + ${B} = ${a+b}`,`${B} = ?`]:L===1?[`${A} + ${A} = ${2*a}`,`${A} + ${B} = ${a+b}`,`${B} + ${B} + ${A} = ?`]:[`${A} × 3 = ${3*a}`,`${A} + ${B} = ${a+b}`,`${B} × ${C} = ${b*c}`,`${C} + ${A} × ${B} = ?`];
  const r=L===0?b:L===1?2*b+a:c+a*b;return{kind,t:'Descubra quanto vale cada figura',big:lines.join('<br>'),clues:[L<2?'Comece pela primeira linha.':'Comece pela primeira linha. Na última, multiplique antes de somar.',`${A} vale ${a}.`],opts:opts(r),a:String(r),say:'Descubra quanto vale cada figura.'}}
 if(kind==='sequencia'){let s,h;if(L===0){const p=R(1,2),x=R(1,6);s=[0,1,2,3,4].map(i=>x+i*p);h=`Some ${p} a cada passo.`}else if(L===1){const p=pick([3,4,5,10]),x=R(2,20),d=pick([1,-1]);s=[0,1,2,3,4].map(i=>(d>0?x:x+4*p)+d*i*p);h=`${d>0?'Some':'Tire'} ${p} a cada passo.`}else{const k=R(0,2),x=R(1,5);s=k===0?[0,1,2,3,4].map(i=>x*2**i):k===1?[0,1,2,3,4].map(i=>(x+i)**2):[x,x+1,x+3,x+6,x+10];h=k===0?'Cada número é o dobro do anterior.':k===1?'São números vezes eles mesmos.':'O que se soma aumenta de 1 em 1.'}
  const r=s[4];return{kind,t:'Qual número vem depois?',big:s.slice(0,4).join(' · ')+' · ?',clues:['Compare um número com o seguinte.',h],opts:opts(r),a:String(r),say:`Qual número vem depois de ${s.slice(0,4).join(', ')}?`}}
 const [w,dica]=pick(PALAVRAS[L]),W=w.toUpperCase(),base=c=>c.normalize('NFD')[0];
 if(kind==='codigo'){const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZ',code=[...W].map(c=>AB.indexOf(base(c))+1),used=[...new Set([...W].map(base))].sort();return{kind,t:'Código secreto: cada número é uma letra',big:`<span class="cod">${code.join(' - ')}</span><small>${used.map(c=>`${c}=${AB.indexOf(c)+1}`).join('  ')}</small>`,clues:['Troque cada número pela letra da tabela.',dica],tiles:[...W],a:W,say:'Decifre o código secreto.'}}
 return{kind:'letras',t:'Desembaralhe as letras',clues:[dica,`Começa com ${W[0]}.`],tiles:[...W],a:W,say:'Desembaralhe as letras. '+dica}};
/* janela do enigma: ganha mais conchas quem usa menos pistas */
Enig.open=(y,done,kind)=>{const E=Enig.make(Enig.lv(y),kind),b=$('box');let n=1,miss=0,typed=[],over=false;const tiles=E.tiles&&(()=>{let s=shuf(E.tiles.map((c,i)=>({c,i})));for(let k=0;k<9&&s.map(x=>x.c).join('')===E.a;k++)s=shuf(s);return s})();
 b.hidden=false;const el=b.firstElementChild;el.innerHTML=`<button class="fecha-e" data-f aria-label="${_('Fechar o enigma','Close the riddle')}">✕</button><h2>Enigma</h2><p class="et">${E.t}</p>${E.big?`<div class="big">${E.big}</div>`:''}<ul class="clues"></ul>${tiles?'<div class="slots" aria-live="polite"></div><div class="tiles"></div>':`<div class="opts">${E.opts.map(o=>`<button data-o>${o}</button>`).join('')}</div>`}<p class="fb" role="status"></p><div class="row"><button class="b w" data-h>${_('Mais uma pista','Another clue')}</button>${TTS?`<button class="b w" data-v>${_('Ouvir','Listen')}</button>`:''}<button class="b w" data-x>${_('Pular','Skip')}</button></div>`;
 const Q=s=>el.querySelector(s),fb=Q('.fb'),shown=()=>E.kind==='pistas'?E.clues.slice(0,n):E.clues.slice(0,n-1);
 const clues=()=>{Q('.clues').innerHTML=shown().map(c=>`<li>${c}</li>`).join('');Q('[data-h]').hidden=over||shown().length>=E.clues.length};
 const win=ok=>{over=true;const sh=ok?Math.max(2,5-(n-1)-miss):0;const k=norm(kid());if(ok){k.sh+=sh;k.en=(k.en||0)+1;save();[523,659,784,1047].forEach((f,i)=>tone(f,i*.08,.2))}fb.textContent=ok?_(`Você decifrou! Mais ${sh} conchas.`,`Solved! ${sh} more shells.`):_(`A resposta era: ${E.a}.`,`The answer was: ${E.a}.`);Q('.row').innerHTML=`<button class="b" data-c>${_('Continuar','Continue')}</button>`;Q('[data-c]').onclick=()=>{b.hidden=true;if(TTS)speechSynthesis.cancel();done(ok)};Q('[data-c]').focus();el.querySelectorAll('[data-o],.tiles button,.slots button').forEach(x=>x.disabled=true)};
 const draw=()=>{Q('.slots').innerHTML=E.tiles.map((_c,i)=>`<button data-s="${i}">${typed[i]?typed[i].c:''}</button>`).join('');Q('.tiles').innerHTML=tiles.map(t=>`<button data-l="${t.i}" ${typed.includes(t)?'disabled':''}>${t.c}</button>`).join('');
  el.querySelectorAll('[data-l]').forEach(x=>x.onclick=()=>{if(over)return;typed.push(tiles.find(t=>t.i===+x.dataset.l));tone(420+typed.length*40,0,.08,'sine',.1);draw();if(typed.length===E.tiles.length){if(typed.map(t=>t.c).join('')===E.a)win(true);else{miss++;tone(200,0,.2);fb.textContent=_('Ainda não. Tente outra ordem.','Not yet. Try another order.');typed=[];setTimeout(()=>{if(!over&&!b.hidden&&Q('.slots'))draw()},600)}}});
  el.querySelectorAll('[data-s]').forEach(x=>x.onclick=()=>{if(over)return;typed.splice(+x.dataset.s,1);draw()})};
 if(tiles)draw();el.querySelectorAll('[data-o]').forEach(x=>x.onclick=()=>{if(over)return;if(x.textContent===E.a){x.classList.add('ok');win(true)}else{miss++;x.disabled=true;x.classList.add('no');tone(200,0,.2);if(miss>=2)win(false);else fb.textContent=_('Não é essa. Pense mais um pouco.','Not that one. Think a bit more.')}});
 Q('[data-h]').onclick=()=>{n++;clues()};if(TTS)Q('[data-v]').onclick=()=>say([E.say||E.t,...shown()].join(' '));Q('[data-x]').onclick=Q('[data-f]').onclick=()=>{b.hidden=true;if(TTS)speechSynthesis.cancel();done(false)};clues()};
/* área dos enigmas na página */
Enig.panel=()=>{const k=norm(kid()),el=$('enig');if(!el)return;el.innerHTML=`<h3>${_('Caverna dos enigmas','Riddle cave')}</h3><p>${_(`Charadas, contas com figuras, sequências e códigos secretos. Você já decifrou ${k.en||0}.`,`Riddles, picture maths, sequences and secret codes (in Portuguese). You have solved ${k.en||0}.`)}</p><div class="row">${[['pistas',_('Quem sou eu?','Who am I?')],['figuras',_('Contas com figuras','Picture maths')],['sequencia',_('Sequências','Sequences')],['codigo',_('Código secreto','Secret code')],['letras',_('Letras embaralhadas','Scrambled letters')]].map(([v,t])=>`<button class="b w" data-enig="${v}">${t}</button>`).join('')}</div>`};
