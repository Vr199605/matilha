/* Ilhas do Saber · "Como você quer aprender hoje?", rotas por tela e botão Início */
const Home=(()=>{
const set=s=>new Set(s.split(' '));
/* mecânica de cada tipo de atividade: cada modo mostra só as habilidades que combinam com ele */
const PICK=set('quantos acha vizinho mais igual soma form posicao alto peso padrao diferente compara lados dias graf meses fcomp angtipo valor fsoma retas prob regra quizdec mista triang razao quad probp fig2'),
NUM=set('seq sub completa soma3 dobro metade soma2 prob1 regua sub2 mult solido troco conv conta share probm fig tempo perreg mmc pot expr bal fnum areatri vol volform vel media abs intconta raiz pctn desc circ areapar eq valexp mediana'),
TXT=set('par lac txt'),
JOG=set('cont place hora din coleta reta cake sim grid angmed mdc int prop plano par cat form posicao alto peso mais igual diferente padrao'),
DES=set('ord sol ordem tamanho padrao diferente regra seq mmc mdc bal eq expr pot'),
quiz=k=>PICK.has(k)||NUM.has(k)||TXT.has(k);
const MODES={
 jogar:{i:'🎮',c:'#ff6452',n:['Quero aprender jogando','Learn by playing'],d:['Arraste, guarde, sirva e toque.','Drag, store, serve and tap.'],f:k=>JOG.has(k)},
 quiz:{i:'❓',c:'#3fa7ff',n:['Quero um quiz','Give me a quiz'],d:['Escolha a resposta certa.','Pick the right answer.'],f:quiz},
 desafio:{i:'🧩',c:'#7a6ff0',n:['Quero um desafio','Give me a challenge'],d:['Ordem, lógica e enigmas.','Order, logic and riddles.'],f:k=>DES.has(k)},
 ouvir:{i:'🎧',c:'#35bf8f',n:['Quero ouvir e responder','Listen and answer'],d:['Eu leio a pergunta para você.','I read the question to you.'],f:quiz},
 treinar:{i:'✏️',c:'#ffc93c',n:['Quero treinar','I want to practise'],d:['Escolha uma coisa para praticar.','Choose one thing to practise.'],f:()=>true},
 ilhas:{i:'🏝️',c:'#ff9f43',n:['Quero explorar as ilhas','Explore the islands'],d:['Passeie pelo mapa.','Wander around the map.']}};
let api,cur=null;
/* habilidades de um modo, no ano e na matéria escolhidos */
const list=(m,y,u)=>Object.keys(SK).filter(i=>SK[i].y===y&&(u<0?shows(kid(),SK[i].u,y):SK[i].u===u)&&MODES[m].f(SK[i].k));
const subs=(m,y)=>SUB.map((_,u)=>u).filter(u=>shows(kid(),u,y)&&list(m,y,u).length);
const mem=()=>{const k=kid();return k.hm||(k.hm={y:k.hist[0]&&SK[k.hist[0].id]?SK[k.hist[0].id].y:1,u:-1})};
const route=()=>location.hash.startsWith('#/')?location.hash.slice(2):location.hash?'ilhas':'';
const resumeCard=()=>{const r=kid().resume;if(!r)return '';const n=r.diag?8:r.boss?8:10,at=Math.min(n,(r.boss?r.okc:r.i)+1),nm=r.diag?_('Descobrir minha ilha','Find my island'):r.boss?_('Desafio final','Final challenge'):sn(r.id);return `<div class="res"><button class="go" data-resume>▶ ${_('Continuar','Continue')}: <b>${esc(nm)}</b> <small>${at} ${_('de','of')} ${n}</small></button><button class="x" data-forget aria-label="${_('Esquecer','Dismiss')}">✕</button></div>`};
const top=()=>`<div class="hbar"><button data-hlang>${LG==='pt'?'PT':'EN'}</button><button data-hwho>${face2(kid(),kid().hat)}<span>${esc(kname())}</span></button></div>`;
function render(){cur=location.hash;const el=$('home'),r=route(),on=r===''||(r in MODES&&r!=='ilhas');document.body.classList.toggle('home',on);el.hidden=!on;if(!on)return;
 if(r===''){el.innerHTML=`<div class="in">${top()}<div class="ask">${face2(kid(),kid().hat)}<h1>${_('Como você quer aprender hoje?','How do you want to learn today?')}</h1></div>${resumeCard()}<div class="modes">${Object.entries(MODES).map(([id,m])=>`<button class="mode" style="--c:${m.c}" data-go="${id}"><i aria-hidden="true">${m.i}</i><b>${_(...m.n)}</b><small>${_(...m.d)}</small></button>`).join('')}</div><div class="foot"><button data-diag>🧭 ${_('Descobrir minha ilha','Find my island')}</button><button data-adult>${_('Responsáveis','Parents')}</button></div></div>`;return}
 const m=MODES[r],M0=mem();let y=M0.y,u=M0.u;yr=y;const S=subs(r,y);if(u>=0&&!S.includes(u))u=-1;const ids=list(r,y,u);
 el.innerHTML=`<div class="in">${top()}<div class="ask"><i class="big" aria-hidden="true">${m.i}</i><h1>${_(...m.n)}</h1></div>
 <div class="chips" role="group" aria-label="${_('Ano','Grade')}">${YEARS.map((a,i)=>`<button data-hy="${i}" aria-pressed="${i===y}">${_(...a.n)}</button>`).join('')}</div>
 <div class="chips" role="group" aria-label="${_('Matéria','Subject')}"><button data-hu="-1" aria-pressed="${u<0}">${_('Todas','All')}</button>${S.map(i=>`<button data-hu="${i}" aria-pressed="${u===i}">${subn(i)}</button>`).join('')}</div>
 ${ids.length?`<button class="b surprise" data-rand>🎲 ${_('Surpresa!','Surprise me!')}</button>`:`<p class="none">${_('Ainda não há atividade deste tipo neste ano. Escolha outro ano.','No activity of this kind for this grade yet. Choose another grade.')}</p>`}
 ${r==='desafio'?`<button class="b w surprise" data-enig="${'charada'}">🗝️ ${_('Resolver um enigma','Solve a riddle')}</button>`:''}
 <div class="list">${ids.map(i=>`<button class="sk${done(kid(),i)?' dn':''}" data-play="${i}"><span>${sn(i)}</span><small>${subn(SK[i].u)}${done(kid(),i)?' · ✔':''}</small></button>`).join('')}</div></div>`}
const go=r=>{const h='#/'+r;if(location.hash!==h)history.pushState(null,'',h);cur=h;render()};
/* sorteia uma habilidade do modo, de preferência ainda não concluída */
const rand=(m,y,u,not)=>{const a=list(m,y,u).filter(i=>i!==not),b=a.filter(i=>!done(kid(),i));return pick(b.length?b:a.length?a:list(m,y,u))};
const ask=(t,p,yes,no,onYes,onNo)=>{const b=$('ask2');b.hidden=false;b.innerHTML=`<div><h2>${t}</h2><p>${p}</p><div class="row"><button class="b" data-no>${no}</button><button class="b w" data-yes>${yes}</button></div></div>`;b.querySelector('[data-no]').onclick=()=>{b.hidden=true;onNo&&onNo()};b.querySelector('[data-yes]').onclick=()=>{b.hidden=true;onYes()};b.querySelector('[data-no]').focus()};
/* sair de uma atividade pede confirmação; o ponto onde parou fica guardado */
function leaveTo(r){const stay=()=>{history.pushState(null,'','#/atividade');cur='#/atividade'};
 const out=()=>{api.exit();go(r);if(r==='ilhas')api.map()};
 if(!api.busy()){out();return}
 ask(_('Quer sair?','Leave now?'),_('Seu progresso fica salvo.','Your progress is saved.'),_('Sair','Leave'),_('Continuar jogando','Keep playing'),()=>{api.keep();out()},()=>{if(location.hash!=='#/atividade')stay()})}
function nav(){const h=location.hash;if(h===cur)return;cur=h;$('ask2').hidden=true;const r=route();
 if(api.playing()){if(r!=='atividade')leaveTo(r);return}
 if(r==='atividade'){history.replaceState(null,'','#/');cur='#/'}
 render();if(route()==='ilhas')api.map()}
function click(e){const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.id==='inicio'){if($('ask2').hidden===false)return;$('box').hidden=true;if(api.playing())return leaveTo('');if(api.resting())api.exit();go('');return}
 if(d.go!==undefined){go(d.go);if(d.go==='ilhas')api.map()}
 else if(d.hy!==undefined){mem().y=+d.hy;save();render()}else if(d.hu!==undefined){mem().u=+d.hu;save();render()}
 else if(d.play)api.play(d.play,route());
 else if(d.rand!==undefined){const m=route(),M0=mem();api.play(rand(m,M0.y,subs(m,M0.y).includes(M0.u)?M0.u:-1),m)}
 else if(d.resume!==undefined)api.resume();else if(d.forget!==undefined){delete kid().resume;save();render()}
 else if(d.diag!==undefined)api.diag();
 else if(d.adult!==undefined){go('ilhas');api.map();$('responsaveis').scrollIntoView()}
 else if(d.hlang!==undefined){$('lang').click();render()}else if(d.hwho!==undefined)$('who').click()}
function init(a){api=a;addEventListener('popstate',nav);addEventListener('hashchange',nav);addEventListener('click',click);
 if(route()==='atividade')history.replaceState(null,'','#/');cur=location.hash;render()}
return{init,go,render,route,list,rand,MODES}})();
