/* Ilhas do Saber · "Descobrir": a criança mexe no conceito antes da tarefa (gancho, mexer, tentar, ponte) */
const Desc=(()=>{
let api,cur=null;
const el=()=>document.getElementById('desc');
const HIST=[['A maré espalhou tudo na Praia das Boias.','The tide scattered everything on Float Beach.'],['O farol apagou e o capitão precisa de ajuda.','The lighthouse went out and the captain needs help.'],['Os relógios da ilha pararam.','The island clocks have stopped.'],['O moinho não gira sem a resposta certa.','The windmill won’t turn without the right answer.'],['A confeitaria abre hoje e falta organizar os pedidos.','The bakery opens today and the orders are a mess.'],['O vulcão roncou: é preciso atravessar pelas plataformas.','The volcano rumbled: we must cross the platforms.'],['O telescópio perdeu as estrelas.','The telescope lost the stars.']];
/* erro que se espera em cada família de atividade: vira dica quando a criança erra */
const ERRO={quant:['Conte uma de cada vez, sem pular nenhuma.','Count one at a time, skipping none.'],comp:['Olhe primeiro as dezenas; se empatar, olhe as unidades.','Look at the tens first; if tied, look at the ones.'],ordem:['Ache o menor de todos, depois o próximo.','Find the smallest first, then the next one.'],conta:['Leia a pergunta de novo e veja se é para juntar, tirar ou repartir.','Read again: are we adding, taking away or sharing?'],ligar:['Comece pelo par que você tem certeza.','Start with the pair you are sure about.'],escolha:['Leia todas as opções antes de tocar.','Read every option before tapping.']};
const fam=k=>/^(cont|quantos|quan|acha)$/.test(k)?'quant':/^(compara|mais|fcomp|igual)$/.test(k)?'comp':/^(ord|ordem|ordem|tamanho|sol)$/.test(k)?'ordem':/^(par|cat)$/.test(k)?'ligar':/^(seq|soma|soma2|sub|sub2|mult|conta|solido|share|probm|soma3|expr|bal)$/.test(k)?'conta':'escolha';
const modelo=s=>s.k==='compara'&&!(s.o&&s.o.dec)?'jacare':s.k==='cake'||s.k==='fcomp'?'pizza':s.k==='place'&&!(s.o&&s.o.H)?'feixe':'';
const need=id=>{const k=kid();return!P.nodesc&&!(k.dsc&&k.dsc[id])&&!(k.s[id]&&k.s[id].n)};
const mark=id=>{const k=kid();(k.dsc=k.dsc||{})[id]=1;save()};
const hint=id=>_(...ERRO[fam(SK[id].k)]);
/* só dicas que ensinam algo; as genéricas não entram */
const especifica=id=>/^(quant|comp|ordem|ligar)$/.test(fam(SK[id].k))?hint(id):'';
const close=()=>{const e=el();e.hidden=true;e.innerHTML='';cur=null;if(window.speechSynthesis)speechSynthesis.cancel()};
function frame(step,body,speak){const e=el();e.hidden=false;e.innerHTML=`<header><button data-dx="sair">✕ <span>${_('Sair','Close')}</span></button><ol aria-label="${_('Passo','Step')} ${step} / 4">${[1,2,3,4].map(i=>`<li class="${i<=step?'on':''}"></li>`).join('')}</ol><button data-dx="pular">${_('Pular','Skip')} ⏭</button></header><main>${body}</main>`;e.scrollTop=0;api.say(speak)}
const talk=(t,pose='')=>`<div class="fala-d">${Hero.body(kid(),pose)}<p>${t}</p></div>`;
/* 1. gancho na história da ilha */
function open(id,mode){const s=SK[id];cur={id,mode};const h=_(...HIST[s.y]),t=_(`Vamos descobrir: ${sn(id)}.`,`Let’s discover: ${sn(id)}.`);
 frame(1,`<div class="cena-ilha">${Home.art(s.y)}</div><h2>${sn(id)}</h2>${talk(`${h} <b>${t}</b>`,'aceno')}<button class="b" data-dx="mexer">${_('Me mostra!','Show me!')}</button>`,h+' '+t)}
/* 2. conceito manipulável: primeiro mexe, depois dá o nome */
function play2(){const m=modelo(SK[cur.id]);if(!m)return exemplo();if(!cur.viu){cur.viu=1;return demo(m)}M[m]()}
/* demonstração animada das atividades de mexer: primeiro a criança assiste */
function demo(m){const d=s=>`style="--d:${s}s"`,t=_('Primeiro, assista','First, watch');let corpo,fala;
 if(m==='feixe'){fala=_('Dez varetas viram um feixe. Treze é um feixe de dez e três soltas.','Ten sticks make a bundle. Thirteen is one bundle of ten and three loose.');
  corpo=`<div class="demo-v"><div class="dez">${Array.from({length:10},(_x,i)=>`<i class="graveto" ${d((.3+i*.22).toFixed(2))}></i>`).join('')}<em ${d(2.9)}>10 = ${_('1 feixe','1 bundle')}</em></div><div class="tres">${[0,1,2].map(i=>`<i class="graveto" ${d((3.5+i*.3).toFixed(2))}></i>`).join('')}</div></div><p class="ex-resp" ${d(4.5)}>13 = ${_('1 dezena e 3 unidades','1 ten and 3 ones')}</p>`}
 else if(m==='jacare'){fala=_('Doze é maior que oito. A boca do sinal abre para o maior.','Twelve is greater than eight. The mouth of the sign opens to the bigger one.');
  corpo=`<div class="ex-seq"><i ${d(.5)}>12</i><i ${d(1.2)}>&gt;</i><i ${d(1.9)}>8</i></div><p class="ex-resp" ${d(2.6)}>${_('12 é maior que 8','12 is greater than 8')}</p><p class="ex-why" ${d(3.2)}>${_('A boca do sinal abre para o número maior.','The mouth of the sign opens to the bigger number.')}</p>`}
 else{fala=_('A pizza tem quatro partes iguais. Uma parte é um quarto.','The pizza has four equal parts. One part is one quarter.');
  corpo=`<div class="demo-p"><i ${d(1.4)}></i></div><p class="ex-resp" ${d(2.6)}>1/4</p><p class="ex-why" ${d(3.2)}>${_('1 parte pintada de 4 partes iguais.','1 coloured part out of 4 equal parts.')}</p>`}
 frame(2,`<h2>${t}</h2>${corpo}<button class="b ex-vai" ${d(m==='feixe'?5:3.6)} data-dx="vez">${_('Agora é a minha vez','Now it is my turn')}</button>`,`${t}. ${fala}`)}
/* exemplo resolvido, mostrado passo a passo antes de cobrar */
function exemplo(){const x=api.exemplo(cur.id);if(!x)return guided();const t=_('Olhe este exemplo resolvido','Watch this solved example');
 const seq=(String(x.why).match(/\d+(?:, \d+){2,}/)||[''])[0].split(', ').filter(Boolean).slice(0,8);let passo=0;const d=()=>`style="--d:${(.6+passo++*.55).toFixed(2)}s"`;
 let meio='';
 if(seq.length)meio=`<div class="ex-seq">${seq.map(n=>`<i ${d()}>${n}</i>`).join('')}</div>`;
 else if(x.op)meio=`<div class="ex-op">${x.op.O.map(o=>`<i class="${o===x.op.ans?'certa':''}">${esc(String(o))}</i>`).join('')}</div>`;
 if(x.op)passo+=2;
 const resp=x.num!==undefined?`<p class="ex-resp" ${d()}>${_('Resposta','Answer')}: <b>${mn(x.num)}</b></p>`:x.op?`<p class="ex-resp" ${d()}>${_('Resposta','Answer')}: <b>${esc(String(x.op.ans))}</b></p>`:'';
 const porque=`<p class="ex-why" ${d()}>${x.why}</p>`;
 frame(2,`<h2>${t}</h2><div class="ex-q">${x.text?`<small>${esc(x.text)}</small>`:''}<p>${x.p}</p></div>${meio}${resp}${porque}<button class="b ex-vai" ${d()} data-dx="tentar">${_('Agora eu tento','Now I try')}</button>`,`${t}. ${x.p} ${String(x.why).replace(/<[^>]+>/g,'')}`)}
const next=(txt,label)=>{const d=el().querySelector('.depois');d.innerHTML=`${talk(txt,'yay')}<button class="b" data-dx="${label==='mais'?'rodada':'tentar'}">${label==='mais'?_('Mais uma','One more'):_('Agora eu tento','Now I try')}</button>`;d.scrollIntoView({block:'nearest',behavior:'smooth'});api.say(txt.replace(/<[^>]+>/g,''));Hero.sfx.win();const b=d.getBoundingClientRect();Hero.fly(b.left+40,b.top,3)};
const blocos=n=>`<span class="blocos" aria-hidden="true">${'<i class="d"></i>'.repeat(n/10|0)}${'<i class="u"></i>'.repeat(n%10)}</span>`;
let round=0;
const M={
 jacare(){const P2=[[26,16],[9,14]][round],[a,b]=P2,big=Math.max(a,b);
  frame(2,`<h2>${_('Qual baú o capitão deve abrir?','Which chest should the captain open?')}</h2><p class="sub">${_('O jacaré é guloso: ele abre a boca para o maior. Toque no baú que ele deve comer.','The crocodile is greedy: it opens its mouth to the bigger one. Tap the chest it should eat.')}</p><div class="jacare"><button data-bau="${a}" aria-label="${_('Baú com','Chest with')} ${a}"><b>🧰 ${a}</b>${blocos(a)}</button><span class="croc" aria-hidden="true"><svg viewBox="0 0 64 80"><g class="inf"><path d="M6 40H58q5 6-2 9L24 58Q6 58 6 40Z" fill="#2f9e44"/><path d="M28 41l4-6 4 6zM42 41l4-6 4 6z" fill="#fff"/></g><g class="sup"><path d="M6 40Q4 22 24 23L57 31q7 3 1 9Z" fill="#37b24d"/><path d="M34 39l4 6 4-6zM48 39l4 6 4-6z" fill="#fff"/><circle cx="21" cy="23" r="8" fill="#37b24d"/><circle cx="22" cy="22" r="5" fill="#fff"/><circle cx="23" cy="22" r="2.6" fill="#073b4c"/><circle cx="52" cy="31" r="2" fill="#1b6e30"/></g></svg></span><button data-bau="${b}" aria-label="${_('Baú com','Chest with')} ${b}"><b>🧰 ${b}</b>${blocos(b)}</button></div><div class="depois"></div>`,_('O jacaré abre a boca para o maior. Qual baú ele deve comer?','The crocodile opens its mouth to the bigger one. Which chest?'));
  el().querySelectorAll('[data-bau]').forEach((btn,i)=>btn.onclick=()=>{const v=+btn.dataset.bau,c=el().querySelector('.croc');if(cur.ok)return;
   if(v===big){cur.ok=1;c.className='croc '+(i?'dir':'esq')+' nhac';btn.classList.add('certo');const sg=a>b?'>':'<';next(_(`Isso se chama <b>${a>b?'maior que':'menor que'}</b>: <b class="sinal">${a} ${sg} ${b}</b>. A boca do sinal abre para o maior.`,`This is called <b>${a>b?'greater than':'less than'}</b>: <b class="sinal">${a} ${sg} ${b}</b>. The mouth of the sign opens to the bigger one.`),round?'':'mais')}
   else{Hero.sfx.trip();btn.classList.remove('treme');void btn.offsetWidth;btn.classList.add('treme');api.say(_('Ele quer mais! Compare as barrinhas de dez.','It wants more! Compare the ten bars.'))}})},
 pizza(){const[n,k]=[[2,1],[4,3]][round];let cortes=1;const sel=new Set();
  const draw=()=>{const p=el().querySelector('.pizza');if(cortes===1){p.innerHTML=`<button class="corta" aria-label="${_('Cortar a pizza','Cut the pizza')}"><svg viewBox="-55 -55 110 110"><circle r="50" fill="#e8a23d"/><circle r="43" fill="#ffd36b"/><g fill="#d8412f"><circle cx="-18" cy="-12" r="7"/><circle cx="16" cy="-18" r="7"/><circle cx="12" cy="16" r="7"/><circle cx="-14" cy="20" r="7"/></g></svg><b>✂️ ${_('Toque para cortar','Tap to cut')}</b></button>`;p.firstChild.onclick=()=>{cortes=n;Hero.sfx.hit();draw()};return}
   const pt=a=>[Math.sin(a)*50,-Math.cos(a)*50];p.innerHTML=`<svg viewBox="-58 -58 116 116">${Array.from({length:n},(_x,i)=>{const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n,[x1,y1]=pt(a),[x2,y2]=pt(b),m=(a+b)/2;return `<path class="fatia ${sel.has(i)?'on':''}" tabindex="0" role="button" aria-pressed="${sel.has(i)}" aria-label="${_('Fatia','Slice')} ${i+1}" data-f="${i}" d="M0 0L${x1} ${y1}A50 50 0 0 1 ${x2} ${y2}Z" transform="translate(${Math.sin(m)*4} ${-Math.cos(m)*4})"/>`}).join('')}</svg><button class="b w" data-dx="servir">${_('Servir','Serve')}</button>`;
   p.querySelectorAll('.fatia').forEach(f=>{const t=()=>{const i=+f.dataset.f;sel.has(i)?sel.delete(i):sel.add(i);Hero.sfx.jump();draw()};f.onclick=t;f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}}})};
  frame(2,`<h2>${_('Hora do lanche!','Snack time!')}</h2><p class="sub">${_(`Corte a pizza em ${n} partes iguais e pegue ${k}.`,`Cut the pizza into ${n} equal parts and take ${k}.`)}</p><div class="pizza"></div><div class="depois"></div>`,_(`Corte a pizza em ${n} partes iguais e pegue ${k}.`,`Cut the pizza into ${n} equal parts and take ${k}.`));draw();
  cur.serve=()=>{if(cur.ok)return;if(sel.size===k){cur.ok=1;next(_(`Você pegou ${k} de ${n} partes iguais. Isso se escreve <b class="sinal">${k}/${n}</b>: ${k} é o <b>numerador</b> e ${n} o <b>denominador</b>.`,`You took ${k} of ${n} equal parts. We write <b class="sinal">${k}/${n}</b>: ${k} is the <b>numerator</b> and ${n} the <b>denominator</b>.`),round?'':'mais')}else{Hero.sfx.trip();api.say(_(`Você tem ${sel.size}. Precisa de ${k}.`,`You have ${sel.size}. You need ${k}.`))}}},
 feixe(){const n=[14,23][round];let soltas=n,dez=0,cesta=0;
  const draw=()=>{const b=el().querySelector('.feixe');b.innerHTML=`<div class="bandeja"><small>${_('soltas','loose')}: ${soltas}</small><div>${Array.from({length:soltas},()=>`<button class="vara" aria-label="${_('Juntar uma vareta','Add one stick')}"></button>`).join('')}</div></div><div class="bandeja amarrar"><small>${_('na mão','in hand')}: ${cesta}/10</small><div>${'<i class="vara"></i>'.repeat(cesta)}</div></div><div class="bandeja"><small>${_('feixes de 10','bundles of 10')}: ${dez}</small><div>${'<i class="molho">10</i>'.repeat(dez)}</div></div>`;
   b.querySelectorAll('button.vara').forEach(v=>v.onclick=()=>{if(soltas<=0)return;soltas--;cesta++;tone(300+cesta*60,0,.08);if(cesta===10){cesta=0;dez++;Hero.sfx.open()}draw();if(!cur.ok&&dez===(n/10|0)&&soltas+cesta===n%10){cur.ok=1;next(_(`Cada feixe é uma <b>dezena</b>. Aqui há ${dez} ${dez>1?'dezenas':'dezena'} e ${n%10} unidades: <b class="sinal">${n}</b>.`,`Each bundle is a <b>ten</b>. Here are ${dez} ${dez>1?'tens':'ten'} and ${n%10} ones: <b class="sinal">${n}</b>.`),round?'':'mais')}})};
  frame(2,`<h2>${_(`${n} varetas para a ponte`,`${n} sticks for the bridge`)}</h2><p class="sub">${_('Toque nas varetas. Quando juntar 10, elas viram um feixe.','Tap the sticks. Ten of them make a bundle.')}</p><div class="feixe"></div><div class="depois"></div>`,_('Toque nas varetas. Quando juntar dez, elas viram um feixe.','Tap the sticks. Ten of them make a bundle.'));draw()}};
/* 3. tentativa guiada: perguntas de verdade, sem relógio e sem vidas */
function guided(){const{id,mode}=cur,e=el();e.hidden=true;e.innerHTML='';api.guided(id,mode)}
/* 4. ponte para a fase */
function bridge(id,mode){cur={id,mode};mark(id);const k=kid();(k.desc=k.desc||{})[id]=Date.now();save();const t=_('Você já sabe o truque. Vamos à fase!','You know the trick. On to the stage!');
 frame(4,`<div class="cena-ilha">${Home.art(SK[id].y)}</div>${talk(t,'yay')}<button class="b" data-dx="fase">${_('Vamos!','Let’s go!')} ▶</button>`,t);Hero.sfx.win()}
function init(a){api=a;el().addEventListener('click',e=>{const b=e.target.closest('[data-dx]');if(!b||!cur)return;const d=b.dataset.dx,{id,mode}=cur;
 if(d==='sair')return close();if(d==='pular'){mark(id);close();return api.start(id,mode)}
 if(d==='mexer'){round=0;cur.ok=0;play2()}else if(d==='vez')play2();else if(d==='rodada'){round=1;cur.ok=0;play2()}else if(d==='tentar')guided();else if(d==='servir')cur.serve();else if(d==='fase'){close();api.start(id,mode)}});
 addEventListener('popstate',()=>{if(!el().hidden)close()})}
return{init,need,open,bridge,hint,especifica,close,mark,modelo}})();
