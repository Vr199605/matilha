/* Ilhas do Saber · telas, rotas, barra fixa, portas dos modos e trilhas */
const Home=(()=>{
const set=s=>new Set(s.split(' '));
/* mecânica de cada tipo de atividade: cada modo mostra só as habilidades que combinam com ele */
const PICK=set('quantos acha vizinho mais igual soma form posicao alto peso padrao diferente compara lados dias graf meses fcomp angtipo valor fsoma retas prob regra quizdec mista triang razao quad probp fig2'),
NUM=set('seq sub completa soma3 dobro metade soma2 prob1 regua sub2 mult solido troco conv conta share probm fig tempo perreg mmc pot expr bal fnum areatri vol volform vel media abs intconta raiz pctn desc circ areapar eq valexp mediana'),
TXT=set('par lac txt'),
JOG=set('cont place hora din coleta reta cake sim grid angmed mdc int prop plano par cat form posicao alto peso mais igual diferente padrao'),
ORD=set('ord sol ordem tamanho'),
DES=set('ord sol ordem tamanho padrao diferente regra seq mmc mdc bal eq expr pot'),
quiz=k=>PICK.has(k)||NUM.has(k)||TXT.has(k);
const MODES={
 jogar:{i:'🎮',c:'#1fb8a6',n:['Quero aprender jogando','Learn by playing'],d:['Arraste, guarde e sirva.','Drag, store and serve.'],f:k=>JOG.has(k)},
 quiz:{i:'❓',c:'#7a6ff0',n:['Quero um quiz','Give me a quiz'],d:['Tempo, vidas e combo!','Timer, hearts and combo!'],f:quiz},
 desafio:{i:'🧩',c:'#f08a24',n:['Quero um desafio','Give me a challenge'],d:['Siga o mapa do tesouro.','Follow the treasure map.'],f:k=>DES.has(k)},
 ilhas:{i:'🏝️',c:'#3fa7ff',n:['Quero explorar as ilhas','Explore the islands'],d:['Passeie pela trilha.','Walk the trail.']},
 ouvir:{i:'🎧',c:'#35bf8f',n:['Quero ouvir e responder','Listen and answer'],d:['Eu leio para você.','I read it to you.'],f:quiz},
 treinar:{i:'✏️',c:'#e0a400',n:['Quero treinar','I want to practise'],d:['Escolha e pratique.','Pick and practise.'],f:()=>true}};
const ICO=['🔢','📖','🏛️','🔬','🌍','🗣️','🎨','⚽','🕊️','💻'];
/* desenho da mecânica: arrastar, ordenar, digitar, escolher ou montar */
const mec=k=>{const s=(d)=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#062c38" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
 if(k==='par'||k==='cat')return s('<rect x="3" y="3" width="9" height="9" rx="2"/><path d="M9 15q4 6 11 0m0 0v-5m0 5h-5"/>');
 if(ORD.has(k))return s('<path d="M4 20v-5M10 20v-10M16 20V5M21 20h-19"/>');
 if(NUM.has(k))return s('<path d="M9 3 7 21M17 3l-2 18M3 9h18M3 15h18"/>');
 if(PICK.has(k)||TXT.has(k))return s('<circle cx="12" cy="12" r="9"/><path d="m7 12 4 4 6-8"/>');
 return s('<rect x="3" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/><rect x="8" y="3" width="8" height="8" rx="1"/>')};
/* mini-cenas das portas */
const sea='<rect width="160" height="84" fill="#bfe9ff"/><path d="M0 56q20-8 40 0t40 0 40 0 40 0v28H0z" fill="#35c8dc"/>',isl=(x,y,w)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${w*.28}" fill="#ffdf94"/><ellipse cx="${x}" cy="${y-5}" rx="${w*.75}" ry="${w*.18}" fill="#74d968"/>`;
const CENA={
 jogar:`${sea}${isl(80,66,56)}<g class="bal"><rect x="50" y="37" width="24" height="24" rx="5" fill="#ff6452"/><rect x="77" y="37" width="24" height="24" rx="5" fill="#3fa7ff"/><rect x="64" y="14" width="24" height="24" rx="5" fill="#ffc93c"/><g fill="#fff" font-size="15" font-weight="800" text-anchor="middle"><text x="62" y="55">1</text><text x="89" y="55">2</text><text x="76" y="32">3</text></g></g>`,
 quiz:`${sea}${isl(80,70,48)}<g class="bal"><circle cx="80" cy="35" r="28" fill="#ff6452"/><circle cx="80" cy="35" r="20" fill="#fff"/><circle cx="80" cy="35" r="12" fill="#7a6ff0"/><circle cx="80" cy="35" r="4" fill="#ffc93c"/><path d="M80 35 116 8m0 0-3 11m3-11-11 1" stroke="#062c38" stroke-width="4" fill="none" stroke-linecap="round"/></g>`,
 desafio:`${sea}${isl(80,68,58)}<g class="bal"><path d="M52 42q28-30 56 0z" fill="#b8742f"/><rect x="52" y="42" width="56" height="24" rx="4" fill="#8a4f1d"/><path d="M52 44h56M80 28v38" stroke="#ffc93c" stroke-width="5"/><rect x="73" y="39" width="14" height="13" rx="3" fill="#ffc93c"/></g><path d="m122 56 14 14m0-14-14 14" stroke="#e8402f" stroke-width="5" stroke-linecap="round"/>`,
 ilhas:`${sea}${isl(36,62,28)}${isl(128,50,24)}<path d="M44 52q30-34 76-10" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="2 9" stroke-linecap="round"/><g class="bal"><path d="M62 62h46l-9 13H71z" fill="#e07a48"/><path d="M84 60V26l22 30z" fill="#fff"/><path d="M82 60V34L66 56z" fill="#ff6452"/></g>`,
 ouvir:`${sea}${isl(80,68,48)}<g class="bal"><path d="M54 50V40a26 26 0 0 1 52 0v10" fill="none" stroke="#062c38" stroke-width="7"/><rect x="46" y="42" width="17" height="25" rx="8" fill="#ff6452"/><rect x="97" y="42" width="17" height="25" rx="8" fill="#ff6452"/></g><g fill="#062c38" font-size="20"><text x="22" y="30">♪</text><text x="126" y="34">♫</text></g>`,
 treinar:`${sea}${isl(80,68,48)}<g class="bal"><path d="m56 62 4-17 40-38 13 13-40 38z" fill="#ffc93c" stroke="#062c38" stroke-width="3"/><path d="m56 62 4-17 13 13z" fill="#ffe0b0"/></g><path d="m124 24 4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ff6452"/>`};
const door=id=>{const m=MODES[id];return `<button class="mode" style="--c:${m.c}" data-go="${id}"><svg class="cena" viewBox="0 0 160 84" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${CENA[id]}</svg><b>${_(...m.n)}</b><small>${_(...m.d)}</small></button>`};
const phones='<path d="M24 56V46a26 26 0 0 1 52 0v10" fill="none" stroke="#062c38" stroke-width="6"/><rect x="16" y="48" width="13" height="22" rx="6" fill="#ff6452"/><rect x="71" y="48" width="13" height="22" rx="6" fill="#ff6452"/></svg>';
const mk=(extra='👋',hp)=>{let f=face2(kid(),kid().hat);if(hp)f=f.replace('</svg>',phones);return `<span class="mk">${f}${extra?`<i aria-hidden="true">${extra}</i>`:''}</span>`};
let api,cur=null,shown=null,open=false,more=false;
const list=(m,y,u)=>Object.keys(SK).filter(i=>SK[i].y===y&&(u<0?shows(kid(),SK[i].u,y):SK[i].u===u)&&MODES[m].f(SK[i].k));
const subs=(m,y)=>SUB.map((_,u)=>u).filter(u=>shows(kid(),u,y)&&list(m,y,u).length);
const mem=()=>{const k=kid();return k.hm||(k.hm={y:k.hist[0]&&SK[k.hist[0].id]?SK[k.hist[0].id].y:1,u:-1})};
const route=()=>location.hash.startsWith('#/')?location.hash.slice(2):location.hash?'painel':'';
const hits=()=>okAll(kid()),left=()=>5-hits()%5;
const premio=()=>`<div class="premio">${_(`Faltam ${pl(left(),'acerto','acertos')} para o próximo prêmio: +5 conchas 🐚`,`${pl(left(),'more right answer','more right answers')} to your next prize: +5 shells 🐚`)}<span>${[0,1,2,3,4].map(i=>`<i class="${i<hits()%5?'on':''}"></i>`).join('')}</span></div>`;
/* barra fixa do jogo */
function topbar(){const k=kid();$('who2').innerHTML=`${face2(k,k.hat)}<span class="nm">${esc(kname())}</span>`;$('who2').setAttribute('aria-label',_('Jogadores','Players'));
 $('tnv').innerHTML=`⭐ ${_('Nv','Lv')} ${lvl(k.p)}`;$('tsh').innerHTML=`🐚 ${k.sh}`;$('tsq').innerHTML=`🔥 ${streak(norm(k))}`;$('tsq').title=_('dias seguidos','days in a row');
 $('tmt').textContent=P.mute?'🔇':'🔊';$('tmt').setAttribute('aria-label',P.mute?_('Ligar o som','Turn sound on'):_('Desligar o som','Turn sound off'));$('tlg').textContent=LG==='pt'?'PT':'EN';$('tlg').hidden=route()!=='';
 $('marcos').innerHTML=[0,1,2,3,4].map(i=>`<i class="${i<hits()%5?'on':''}"></i>`).join('');$('inicio').querySelector('span').textContent=_('Início','Home')}
const resumeCard=()=>{const r=kid().resume;if(!r)return '';const n=r.diag?8:r.boss?8:10,at=Math.min(n,(r.boss?r.okc:r.i)+1),nm=r.diag?_('Descobrir minha ilha','Find my island'):r.boss?_('Desafio final','Final challenge'):sn(r.id);return `<div class="res"><button class="go" data-resume>▶ ${_('Continuar','Continue')}: <b>${esc(nm)}</b> <small>${at} ${_('de','of')} ${n}</small></button><button class="x" data-forget aria-label="${_('Esquecer','Dismiss')}">✕</button></div>`};
/* estrelas de uma habilidade e de uma ilha */
const stars=id=>{const n=nota(kid(),id);return done(kid(),id)?n>=9?3:n>=7?2:1:0},est=n=>`<span class="est" role="img" aria-label="${n} ${_('de 3 estrelas','of 3 stars')}">${'★'.repeat(n)}<u>${'★'.repeat(3-n)}</u></span>`;
const islStars=y=>{const ids=Object.keys(SK).filter(i=>SK[i].y===y&&shows(kid(),SK[i].u,y)),d=ids.filter(i=>done(kid(),i)).length;return d===0?0:d===ids.length?3:d>=ids.length/2?2:1};
const tried=y=>Object.keys(kid().s).some(i=>SK[i]&&SK[i].y===y&&kid().s[i].n);
const nextOf=ids=>ids.find(i=>!done(kid(),i));
const card=(i,nx)=>{const s=SK[i],n=stars(i);return `<button class="card" style="--c:${hex(SUB[s.u][2])}" data-play="${i}"><span class="ic">${ICO[s.u]}${mec(s.k)}</span><span>${i===nx&&!(kid().s[i]||{}).n?`<span class="selo">${_('Novo','New')}</span>`:''}<b>${sn(i)}</b><small>${subn(s.u)}</small>${n?est(n):''}</span></button>`};
/* caminho em zigue-zague: os pontos ficam dentro da tela em qualquer largura */
const path=(pts,h)=>`<svg viewBox="0 0 100 ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${pts.map((p,i)=>i?`C${pts[i-1][0]} ${(pts[i-1][1]+p[1])/2} ${p[0]} ${(pts[i-1][1]+p[1])/2} ${p[0]} ${p[1]}`:`M${p[0]} ${p[1]}`).join('')}"/></svg>`;
const trail=(ids,cls='')=>{const G0=116,pts=ids.map((_,i)=>[[22,50,78,50][i%4],62+i*G0]),h=ids.length*G0+20,nx=nextOf(ids);return `<div class="feito">${ids.filter(i=>done(kid(),i)).length} ${_('de','of')} ${ids.length} ${_('fases concluídas','stages completed')}</div><div class="trilha ${cls}" style="height:${h}px">${path(pts,h)}${ids.map((i,n)=>{const s=SK[i],st=stars(i),x=pts[n][0],side=x>50?'dir':'esq';return `<div class="fase ${side} ${i===nx?'atual':''}" style="left:${x}%;top:${pts[n][1]}px;--c:${done(kid(),i)?'#ffc93c':hex(SUB[s.u][2])}"><button data-play="${i}" aria-label="${esc(sn(i))}">${done(kid(),i)?'⭐':cls?(i===nx?'❌':ICO[s.u]):ICO[s.u]}</button><span class="rot">${i===nx&&!(kid().s[i]||{}).n?`<span class="selo">${_('Novo','New')}</span><br>`:''}${sn(i)}${st?est(st):''}</span></div>`}).join('')}</div>`};
/* ilhas do mapa, da Pré-escola ao 6º ano */
const MARCO=['🧸','🗼','🕰️','🌾','🎂','🌋','🔭'];
const island=(y,cy)=>`<svg viewBox="0 0 200 110" aria-hidden="true"><ellipse cx="100" cy="86" rx="92" ry="21" fill="#e8fbff" opacity=".7"/><path d="M18 74q10 30 82 30t82-30z" fill="#e8a765"/><ellipse cx="100" cy="74" rx="82" ry="22" fill="#ffdf94"/><ellipse cx="100" cy="68" rx="64" ry="15" fill="${hex(YEARS[y].c)}"/><text x="100" y="62" font-size="46" text-anchor="middle">${MARCO[y]}</text><text x="48" y="70" font-size="22">🌴</text><text x="134" y="70" font-size="18">🌳</text></svg>`;
const mapa=()=>{const G0=170,cy=mem().y,pts=YEARS.map((_,i)=>[i%2?66:34,80+i*G0]),h=7*G0;return `<div class="atalhos"><button data-sec="missoes">🎯 ${_('Missões','Missions')}</button><button data-sec="enig">🗝️ ${_('Enigmas','Riddles')}</button><button data-sec="recompensas">🎁 ${_('Prêmios','Rewards')}</button><button data-sec="ranking">🏆 Ranking</button></div><div class="trilha" style="height:${h}px">${path(pts,h)}${YEARS.map((_y,i)=>{const lock=i>cy&&!tried(i);return `<button class="ilha ${lock?'fechada':''}" style="left:${pts[i][0]}%;top:${pts[i][1]}px" data-ilha="${i}" aria-label="${esc(yi(i))}, ${yn(i)}${lock?', '+_('trancada','locked'):''}">${island(i,cy)}<span class="rot">${yn(i)}${est(islStars(i))}</span>${lock?'<span class="cad" aria-hidden="true">🔒</span>':''}${i===cy?`<span class="aqui">${face2(kid(),kid().hat)}<span>⛵ ${_('Você está aqui','You are here')}</span></span>`:''}</button>`}).join('')}</div>`};
const chips=(r,y,u,S)=>`<div class="chips" role="group" aria-label="${_('Ano','Grade')}">${YEARS.map((a,i)=>`<button data-hy="${i}" aria-pressed="${i===y}">${_(...a.n)}</button>`).join('')}</div><div class="chips" role="group" aria-label="${_('Matéria','Subject')}">${S.map(i=>`<button data-hu="${i}" aria-pressed="${u===i}">${ICO[i]} ${subn(i)}</button>`).join('')}</div>`;
/* ano e matéria do perfil; os filtros ficam escondidos atrás de "Trocar" */
const pickSub=(m,y)=>{const S=subs(m,y),u=mem().u;return[S,S.includes(u)?u:S.includes(P.sub)?P.sub:S[0]??-1]};
const trocar=(r,y,u,S)=>`<div class="chips"><button data-trocar aria-expanded="${open}">${yn(y)}${u>=0?' · '+ICO[u]+' '+subn(u):''} · <b>${_('Trocar','Change')} ▾</b></button></div>${open?chips(r,y,u,S):''}`;
function render(anim){cur=location.hash;const el=$('home'),r=route(),il=/^ilha\/[0-6]$/.test(r),on=r===''||(r in MODES)||il,nova=shown!==r;shown=r;
 document.body.classList.toggle('home',on);document.body.classList.toggle('painel',r==='painel');document.body.classList.toggle('atHome',r==='');el.hidden=!on;$('bg').hidden=!on;document.body.dataset.th=il?'ilhas':r;topbar();
 if(!on){if(nova&&r!=='painel')open=false;return}
 if(nova){open=false}let h='';const M0=mem();
 if(r===''){h=`<div class="ask">${mk()}<h1>${_('Como você quer aprender hoje?','How do you want to learn today?')}</h1></div>${resumeCard()}<div class="modes">${['jogar','quiz','desafio','ilhas'].map(door).join('')}</div><button id="mais" data-more aria-expanded="${more}">${_('Mais jeitos de brincar','More ways to play')} ${more?'▴':'▾'}</button>${more?`<div class="modes more">${['ouvir','treinar'].map(door).join('')}</div>`:''}${premio()}<div class="foot"><button data-diag>🧭 ${_('Descobrir minha ilha','Find my island')}</button><button data-sec="responsaveis">${_('Responsáveis','Parents')}</button></div>`}
 else if(r==='ilhas')h=`<div class="ask">${mk('⛵')}<h1>${_('Explore as ilhas','Explore the islands')}</h1></div>${mapa()}`;
 else if(il){const y=+r.slice(5),S=subs('treinar',y),u=S.includes(M0.u)?M0.u:S.includes(P.sub)?P.sub:S[0];h=`<div class="ask">${mk()}<h1>${yi(y)}</h1></div><div class="chips">${S.map(i=>`<button data-hu="${i}" aria-pressed="${u===i}">${ICO[i]} ${subn(i)}</button>`).join('')}</div>${trail(list('treinar',y,u))}<button class="b surprise" data-boss="${y}">${norm(kid()).crown[y]?'👑 ':'🏆 '}${_('Desafio final da ilha','Island final challenge')}</button><div class="atalhos"><button data-go="ilhas">🗺️ ${_('Voltar ao mapa','Back to the map')}</button></div>`}
 else{const m=MODES[r],y=M0.y,[S,u]=pickSub(r,y),ids=u<0?[]:list(r,y,u);yr=y;const none=`<p class="none">${_('Ainda não há atividade deste tipo neste ano. Toque em Trocar.','No activity of this kind for this grade yet. Tap Change.')}</p>`;
  const head=r==='ouvir'?`<div class="ask">${mk('',1)}<h1>${_(...m.n)}</h1></div><button class="gigante" data-falar aria-label="${_('Ouvir as instruções','Hear the instructions')}">🔊</button>`:`<div class="ask">${mk(m.i)}<h1>${_(...m.n)}</h1></div>`;
  const rnd=t=>`<button class="b surprise" data-rand>${t}</button>`;
  h=head+trocar(r,y,u,S)+(!ids.length?none:r==='jogar'?trail(ids):r==='desafio'?`${trail(ids,'tesouro')}<button class="b w surprise" data-enig="charada">🗝️ ${_('Resolver um enigma','Solve a riddle')}</button>`:`${rnd(r==='quiz'?'⏱️ '+_('Começar rodada!','Start a round!'):'🎲 '+_('Surpresa!','Surprise me!'))}<div class="list">${ids.map(i=>card(i,nextOf(ids))).join('')}</div>`)}
 el.innerHTML=`<div class="in${anim===false||!nova?' parado':''}">${h}</div>`;if(nova){el.scrollTop=0;scrollTo(0,0)}
 if(nova&&r==='ilhas'){const a=el.querySelector(`[data-ilha="${M0.y}"]`);if(a&&M0.y>1)a.scrollIntoView({block:'center'})}}
const go=r=>{const h='#/'+r;if(location.hash!==h)history.pushState(null,'',h);cur=h;render()};
const section=s=>{go('painel');const e=$(s);e&&e.scrollIntoView()};
const rand=(m,y,u,not)=>{const a=list(m,y,u).filter(i=>i!==not),b=a.filter(i=>!done(kid(),i));return pick(b.length?b:a.length?a:list(m,y,u))};
const ask=(t,p,yes,no,onYes,onNo)=>{const b=$('ask2');b.hidden=false;b.innerHTML=`<div><h2>${t}</h2><p>${p}</p><div class="row"><button class="b" data-no>${no}</button><button class="b w" data-yes>${yes}</button></div></div>`;b.querySelector('[data-no]').onclick=()=>{b.hidden=true;onNo&&onNo()};b.querySelector('[data-yes]').onclick=()=>{b.hidden=true;onYes()};b.querySelector('[data-no]').focus()};
/* sair de uma atividade pede confirmação; o ponto onde parou fica guardado */
function leaveTo(r){const stay=()=>{history.pushState(null,'','#/atividade');cur='#/atividade'};const out=()=>{api.exit();shown=null;go(r)};
 if(!api.busy()){out();return}
 ask(_('Quer sair?','Leave now?'),_('Seu progresso fica salvo.','Your progress is saved.'),_('Sair','Leave'),_('Continuar jogando','Keep playing'),()=>{api.keep();out()},()=>{if(location.hash!=='#/atividade')stay()})}
function nav(){const h=location.hash;if(h===cur)return;cur=h;$('ask2').hidden=true;const r=route();
 if(api.playing()){if(r!=='atividade')leaveTo(r);return}
 if(r==='atividade'){history.replaceState(null,'','#/');cur='#/'}render()}
function click(e){const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.id==='inicio'){if($('ask2').hidden===false)return;$('box').hidden=true;if(api.playing())return leaveTo('');if(api.resting())api.exit();go('');return}
 if(b.id==='who2')return $('who').click();if(b.id==='tmt'){document.querySelector('.mute').click();topbar();return}if(b.id==='tlg'){$('lang').click();render(false);return}
 if(d.go!==undefined)go(d.go);
 else if(d.more!==undefined){more=!more;render(false);if(more)$('mais').scrollIntoView({block:'center'})}
 else if(d.trocar!==undefined){open=!open;render(false)}
 else if(d.ilha!==undefined){const y=+d.ilha,enter=()=>{mem().y=y;save();go('ilha/'+y)};if(y>mem().y&&!tried(y))ask(_('Essa ilha está trancada','This island is locked'),_(`Ela abre quando você chegar ao ${yn(y)}. Quer ir para lá agora?`,`It opens when you reach ${yn(y)}. Do you want to go there now?`),_('Ir mesmo assim','Go anyway'),_('Voltar','Back'),enter);else go('ilha/'+y)}
 else if(d.sec)section(d.sec)
 else if(d.hy!==undefined){mem().y=+d.hy;save();render(false)}else if(d.hu!==undefined){mem().u=+d.hu;P.sub=+d.hu;save();render(false)}
 else if(d.play){const r=route();api.play(d.play,r.startsWith('ilha/')?'':r)}
 else if(d.rand!==undefined){const m=route(),y=mem().y;api.play(rand(m,y,pickSub(m,y)[1]),m)}
 else if(d.falar!==undefined)api.say(_('Escolha um cartão. Eu vou ler cada pergunta para você.','Choose a card. I will read each question to you.'));
 else if(d.resume!==undefined)api.resume();else if(d.forget!==undefined){delete kid().resume;save();render(false)}
 else if(d.diag!==undefined)api.diag()}
function init(a){api=a;addEventListener('popstate',nav);addEventListener('hashchange',nav);addEventListener('click',click);
 let tick=0;$('home').addEventListener('scroll',()=>{if(tick)return;tick=1;requestAnimationFrame(()=>{tick=0;$('bg').style.setProperty('--s',$('home').scrollTop+'px')})},{passive:true});
 if(route()==='atividade')history.replaceState(null,'','#/');cur=location.hash;render()}
return{init,go,render,route,list,rand,topbar,MODES}})();
