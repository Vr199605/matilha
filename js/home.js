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
const mk=(extra='👋',hp)=>`<span class="mk">${Hero.body(kid(),extra==='👋'?'aceno':'')}${hp?`<svg class="fones" viewBox="0 0 100 90" aria-hidden="true">${phones}`:''}${extra&&extra!=='👋'?`<i aria-hidden="true">${extra}</i>`:''}</span>`;
let api,cur=null,shown=null,open=false,more=false;
const list=(m,y,u)=>Object.keys(SK).filter(i=>SK[i].y===y&&(u<0?shows(kid(),SK[i].u,y):SK[i].u===u)&&MODES[m].f(SK[i].k));
const subs=(m,y)=>SUB.map((_,u)=>u).filter(u=>shows(kid(),u,y)&&list(m,y,u).length);
const mem=()=>{const k=kid();return k.hm||(k.hm={y:k.hist[0]&&SK[k.hist[0].id]?SK[k.hist[0].id].y:1,u:-1})};
const route=()=>location.hash.startsWith('#/')?location.hash.slice(2):location.hash?'painel/'+location.hash.slice(1):'';
const hits=()=>okAll(kid()),left=()=>5-hits()%5;
const premio=()=>`<div class="premio">${_(`Série de 5 acertos`,`Streak of 5`)}<span>${[0,1,2,3,4].map(i=>`<i class="${i<hits()%5?'on':''}"></i>`).join('')}</span></div>`;
/* barra fixa do jogo */
function topbar(){const k=kid();$('who2').innerHTML=`${Pers.rosto(k)}${Pers.usa(k)}<span class="nm">${esc(kname())}</span>`;$('who2').setAttribute('aria-label',_('Jogadores','Players'));
 $('tnv').innerHTML=`${Ico('estrela')} ${_('Nv','Lv')} ${lvl(k.p)}`;$('tsh').innerHTML=`${Ico('concha')} ${k.sh}`;$('tsq').innerHTML=`${Ico('fogo')} ${streak(norm(k))}`;$('tsq').title=_('dias seguidos','days in a row');
 $('tho').innerHTML=`${Ico('coracao')} 5`;$('tho').title=_('corações da lição','lesson hearts');$('tmeta').innerHTML=Trilha.anel(k);$('tmeta').setAttribute('aria-label',_(`Meta do dia: ${k.dg.n} de ${Meta.META} acertos`,`Daily goal: ${k.dg.n} of ${Meta.META} right answers`));
 $('tmt').innerHTML=Ico(P.mute?'mudo':'som');$('tmt').setAttribute('aria-label',P.mute?_('Ligar o som','Turn sound on'):_('Desligar o som','Turn sound off'));$('tlg').textContent=LG==='pt'?'PT':'EN';$('tlg').hidden=route()!=='';$('ajuda').hidden=route()!==''&&route()!=='ilhas';$('tho').hidden=$('tmeta').hidden=route()!=='';$('tnv').hidden=route()==='';
 $('marcos').innerHTML=[0,1,2,3,4].map(i=>`<i class="${i<hits()%5?'on':''}"></i>`).join('');$('inicio').querySelector('span').textContent=_('Início','Home')}
const resumeCard=()=>{const r=kid().resume;if(!r)return '';const n=r.diag?8:r.boss?8:10,at=Math.min(n,(r.boss?r.okc:r.i)+1),nm=r.diag?_('Descobrir minha ilha','Find my island'):r.boss?_('Desafio final','Final challenge'):sn(r.id);return `<div class="res"><button class="go" data-resume>▶ ${_('Continuar','Continue')}: <b>${esc(nm)}</b> <small>${at} ${_('de','of')} ${n}</small></button><button class="x" data-forget aria-label="${_('Esquecer','Dismiss')}">✕</button></div>`};
/* estrelas de uma habilidade e de uma ilha */
const stars=id=>{const n=nota(kid(),id);return done(kid(),id)?n>=9?3:n>=7?2:1:0},est=n=>`<span class="est" role="img" aria-label="${n} ${_('de 3 estrelas','of 3 stars')}">${'★'.repeat(n)}<u>${'★'.repeat(3-n)}</u></span>`;
const islStars=y=>{const ids=Object.keys(SK).filter(i=>SK[i].y===y&&shows(kid(),SK[i].u,y)),d=ids.filter(i=>done(kid(),i)).length;return d===0?0:d===ids.length?3:d>=ids.length/2?2:1};
const islProg=y=>{const ids=Object.keys(SK).filter(i=>SK[i].y===y&&shows(kid(),SK[i].u,y)),d=ids.filter(i=>done(kid(),i)).length;return _(`${d} de ${ids.length} fases feitas`,`${d} of ${ids.length} stages done`)};
const tried=y=>Object.keys(kid().s).some(i=>SK[i]&&SK[i].y===y&&kid().s[i].n);
const nextOf=ids=>ids.find(i=>!done(kid(),i));
const card=(i,nx)=>{const s=SK[i],n=stars(i);return `<button class="card" style="--c:${hex(SUB[s.u][2])}" data-play="${i}"><span class="ic">${ICO[s.u]}${mec(s.k)}</span><span>${i===nx&&!(kid().s[i]||{}).n?`<span class="selo">${_('Novo','New')}</span>`:''}<b>${sn(i)}</b><small>${subn(s.u)}</small>${n?est(n):''}</span></button>`};
/* caminho em zigue-zague: os pontos ficam dentro da tela em qualquer largura */
const path=(pts,h)=>`<svg viewBox="0 0 100 ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${pts.map((p,i)=>i?`C${pts[i-1][0]} ${(pts[i-1][1]+p[1])/2} ${p[0]} ${(pts[i-1][1]+p[1])/2} ${p[0]} ${p[1]}`:`M${p[0]} ${p[1]}`).join('')}"/></svg>`;
/* cenário de cada ilha: enfeites que se mexem */
const DECO=[['🛟','🦀','🐚'],['🗼','🌊','⚓'],['⚙️','🕰️','⚙️'],['🌾','🌻','🎡'],['🧁','🍭','🍰'],['🌋','🔥','🪨'],['🔭','🪐','✨']],ANIM=[['boia','anda','boia'],['boia','anda','boia'],['gira','pendulo','gira'],['pendulo','boia','gira'],['boia','pendulo','boia'],['boia','anda','boia'],['boia','gira','anda']];
const got=()=>kid().got||(kid().got={});
const trail=(ids,y,cls='')=>{const G0=116,n=ids.length,pts=ids.map((_,i)=>[[22,50,78,50][i%4],78+i*G0]),end=[50,78+n*G0],all=[...pts,end],h=n*G0+170,nx=nextOf(ids),here=nx?ids.indexOf(nx):n;
 const shells=all.slice(1).map((p,i)=>{const key=y+':'+ids[i];return got()[key]?'':`<span class="moeda" data-seg="${i}" data-k="${key}" style="left:${(p[0]+all[i][0])/2}%;top:${(p[1]+all[i][1])/2}px" aria-hidden="true">🐚</span>`}).join('');
 const deco=ids.map((_,i)=>i%2?'':`<span class="deco ${ANIM[y][(i/2)%3]}" style="${pts[i][0]<50?'right:4%':'left:4%'};top:${pts[i][1]+62}px" aria-hidden="true">${DECO[y][(i/2)%3]}</span>`).join('');
 const sec=(k,icon,x,t,lbl)=>got()[y+':'+k]?'':`<button class="segredo" data-sg="${k}" style="left:${x};top:${t}px" aria-label="${lbl}">${icon}</button>`;
 return `<div class="feito">${ids.filter(i=>done(kid(),i)).length} ${_('de','of')} ${n} ${_('fases concluídas','stages completed')}</div><div class="trilha ${cls}" data-mundo="${y}" style="height:${h}px">${path(all,h)}<span class="largada">🚩 ${_('Largada','Start')}</span>${deco}${shells}${sec('palm','🌴','2%',Math.min(h-200,190),_('Palmeira','Palm tree'))}${n>3?sec('bau','🪨','84%',Math.min(h-200,420),_('Pedra suspeita','Suspicious rock')):''}${ids.map((i,m)=>{const s=SK[i],st=stars(i),x=pts[m][0],side=x>50?'dir':'esq';return `<div class="fase ${side} ${i===nx?'atual':''}" data-pos="${m}" style="left:${x}%;top:${pts[m][1]}px;--c:${done(kid(),i)?'#ffc93c':hex(SUB[s.u][2])}"><button data-play="${i}" aria-label="${_('Fase','Stage')} ${m+1}: ${esc(sn(i))}">${done(kid(),i)?'⭐':cls&&i===nx?'❌':ICO[s.u]}</button><span class="rot">${i===nx&&!(kid().s[i]||{}).n?`<span class="selo">${_('Novo','New')}</span> `:''}<em>${_('Fase','Stage')} ${m+1}${(m+1)%5===0?' · ⚑':''}</em>${sn(i)}${st?est(st):''}</span></div>`}).join('')}<button class="chefe-no" data-boss="${y}" style="left:50%;top:${end[1]}px">${Hero.boss(y)}<b>🏁 ${norm(kid()).crown[y]?'👑 ':''}${_(...Hero.BOSS[y].n)}</b><small>${_('Desafio final da ilha','Island final challenge')}</small></button><span class="andarilho" data-at="${here}" style="left:${all[here][0]}%;top:${all[here][1]}px">${Hero.body(kid())}<span class="balao">${here<n?_('Aqui é a próxima!','Next one is here!'):_('Falta o chefão!','Only the boss left!')}</span></span></div>`};
/* o personagem caminha de fase em fase até a escolhida, pegando as conchas do caminho */
let andando=0;
function walk(to,then){const t=$('home').querySelector('.trilha[data-mundo]'),w=t&&t.querySelector('.andarilho');if(!w)return then();if(andando)return;
 const at=+w.dataset.at,pos=i=>t.querySelector(`[data-pos="${i}"]`)||t.querySelector('.chefe-no'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(at===to||calm){return then()}andando=1;const dir=to>at?1:-1,steps=Math.abs(to-at),ms=Math.max(70,Math.min(260,1100/steps));let i=at,k=0;const h=w.querySelector('.heroi');h.classList.add('run');w.querySelector('.balao').hidden=true;
 const step=()=>{if(!w.isConnected){andando=0;return}if(i===to){andando=0;h.classList.remove('run');Hero.act(h,'jump',500);return setTimeout(then,260)}
  const seg=dir>0?i:i-1;i+=dir;const p=pos(i);w.style.transitionDuration=ms+'ms';w.style.left=p.style.left;w.style.top=p.style.top;if(k++%2===0)Hero.sfx.jump();
  const c=t.querySelector(`.moeda[data-seg="${seg}"]`);if(c){got()[c.dataset.k]=1;kid().sh+=1;const r=c.getBoundingClientRect();c.remove();Hero.fly(r.left,r.top,1);save();topbar()}
  const el=$('home'),r=w.getBoundingClientRect(),m=el.getBoundingClientRect();if(r.top>m.top+m.height*.6||r.top<m.top+m.height*.2)el.scrollBy({top:r.top-m.top-m.height*.45,behavior:'smooth'});setTimeout(step,ms)};step()}
function secret(b){const k=b.dataset.sg,y=+b.closest('.trilha').dataset.mundo,key=y+':'+k,n=k==='palm'?5:10;if(got()[key])return;got()[key]=1;kid().sh+=n;save();topbar();b.classList.add('achou');Hero.sfx.open();const r=b.getBoundingClientRect();Hero.fly(r.left,r.top,5);setTimeout(()=>{b.textContent=k==='palm'?'🐚':'🎁'},200);
 toast(k==='palm'?_(`Atrás da palmeira: ${n} conchas!`,`Behind the palm: ${n} shells!`):_(`Baú secreto: ${n} conchas!`,`Secret chest: ${n} shells!`));setTimeout(()=>b.remove(),1600)}
/* ilhas do mapa, da Pré-escola ao 6º ano: cada uma com a sua silhueta */
const ART=[
 `<g class="boia"><circle cx="100" cy="44" r="22" fill="#fff" stroke="#ff6452" stroke-width="11" stroke-dasharray="17 17"/></g><path d="M48 70V34" stroke="#8a4f1d" stroke-width="5"/><path d="M48 34q-26 0-30 16 18-6 30-2 12-4 30 2-4-16-30-16z" fill="#2f9e44"/><path d="M150 68l-6-30h22z" fill="#3fa7ff"/>`,
 `<path d="M86 72l7-58h14l7 58z" fill="#fff"/><path d="M90 40h20v12H89zM92 22h16v8H91z" fill="#ff6452"/><path d="M90 14h20L100 2z" fill="#083f4f"/><circle cx="100" cy="12" r="5" fill="#ffc93c"/><path class="facho" d="M104 12 190 0v30z" fill="#ffe9a0" opacity=".7"/><circle cx="56" cy="62" r="14" fill="#2f9e44"/>`,
 `<path d="M76 72V18h48v54z" fill="#d9a05f"/><path d="M70 20l30-20 30 20z" fill="#8a3b2b"/><circle cx="100" cy="34" r="15" fill="#fff" stroke="#083f4f" stroke-width="3"/><path d="M100 34V24m0 10h8" stroke="#083f4f" stroke-width="3" stroke-linecap="round"/><g class="pendulo" style="transform-origin:100px 52px"><path d="M100 52v14" stroke="#083f4f" stroke-width="3"/><circle cx="100" cy="68" r="6" fill="#ffc93c"/></g><circle class="gira" cx="44" cy="56" r="14" fill="none" stroke="#8896a8" stroke-width="9" stroke-dasharray="7 4"/>`,
 `<path d="M84 72l6-42h20l6 42z" fill="#fff6e8"/><path d="M88 32l12-14 12 14z" fill="#c9702a"/><g class="gira" style="transform-origin:100px 32px"><path d="M100 32 74 8l8-7zM100 32l26-24-8-7zM100 32l26 24-8 7zM100 32 74 56l8 7z" fill="#e8c15a"/></g><path d="M30 72V52m10 20V48m10 24V54m100 18V50m10 22V56" stroke="#e8a825" stroke-width="5" stroke-linecap="round"/>`,
 `<path d="M62 72V46h76v26z" fill="#f7b267"/><path d="M58 46q10-12 14 0 8 12 14 0 8-12 14 0 8 12 14 0 8-12 14 0 8 10 14 0V36H58z" fill="#ff9ec2"/><path d="M74 36V22h52v14z" fill="#fff6e8"/><circle cx="100" cy="14" r="8" fill="#e8402f"/><g class="boia"><circle cx="34" cy="46" r="14" fill="#ff6452" stroke="#fff" stroke-width="5" stroke-dasharray="8 8"/><path d="M34 60v14" stroke="#fff" stroke-width="4"/></g><circle cx="168" cy="56" r="14" fill="none" stroke="#c9702a" stroke-width="10"/>`,
 `<path d="M36 74 82 14h36l46 60z" fill="#8a5a44"/><path d="M82 14h36l8 12q-8 14-14 2-6 18-14 0-8 16-14 0z" fill="#ff6452"/><g class="boia"><circle cx="92" cy="6" r="7" fill="#ffb300"/><circle cx="110" cy="2" r="5" fill="#ff6452"/></g>`,
 `<path d="M66 72V44h68v28z" fill="#cfd8e8"/><path d="M62 46a38 34 0 0 1 76 0z" fill="#7a8db0"/><path d="M96 14 138-2l6 14-38 20z" fill="#083f4f"/><g class="pisca-e" fill="#ffc93c"><circle cx="32" cy="24" r="4"/><circle cx="50" cy="44" r="3"/><circle cx="166" cy="36" r="4"/></g><path d="M90 72V58h20v14z" fill="#083f4f"/>`];
const island=y=>`<svg viewBox="0 -4 200 114" aria-hidden="true"><ellipse cx="100" cy="88" rx="96" ry="20" fill="#e8fbff" opacity=".7"/><path d="M14 76q12 30 86 30t86-30z" fill="${['#e8a765','#9a8f86','#b98a58','#c79a4e','#d98a8a','#6e4a3c','#7d88a8'][y]}"/><ellipse cx="100" cy="76" rx="86" ry="21" fill="${['#ffe29a','#c9e59a','#ffdf94','#f4d96a','#ffd3e2','#a9745a','#c3cde8'][y]}"/>${ART[y]}</svg>`;
const mapa=()=>{const G0=204,cy=mem().y,pts=YEARS.map((_,i)=>[i%2?66:34,80+i*G0]),h=7*G0;return `<div class="atalhos"><button data-sec="missoes">${Ico('alvo')} ${_('Missões','Missions')}</button><button data-sec="enig">${Ico('ajuda')} ${_('Enigmas','Riddles')}</button><button data-sec="recompensas">${Ico('presente')} ${_('Prêmios','Rewards')}</button><button data-sec="ranking">${Ico('medalha')} Ranking</button></div><div class="trilha" style="height:${h}px">${path(pts,h)}${YEARS.map((_y,i)=>{const lock=i>cy&&!tried(i)&&!norm(kid()).crown[i-1];return `<button class="ilha ${lock?'fechada':''} ${i===cy?'atual':''}" style="left:${pts[i][0]}%;top:${pts[i][1]}px" data-ilha="${i}" aria-label="${esc(yi(i))}, ${yn(i)}${lock?', '+_('recomendado terminar as anteriores antes','finishing the earlier ones first is recommended'):''}"><span class="cena-ilha">${island(i)}<img src="public/fundos/ilha-${Fundo.ILHAS[i]}.webp" alt="${esc(yi(i))}" loading="lazy" onerror="this.remove()"></span><span class="rot">${esc(yi(i))}<small>${yn(i)}</small><small class="prog">${islProg(i)}</small>${lock?`<small class="depois">${_('Recomendado mais tarde','Recommended later')}</small>`:''}</span>${i===cy?`<span class="aqui">${Hero.body(kid(),'aceno')}<span>${_('Você está aqui','You are here')}</span></span>`:''}</button>`}).join('')}</div>`};
const chips=(r,y,u,S)=>`<div class="chips" role="group" aria-label="${_('Ano','Grade')}">${YEARS.map((a,i)=>`<button data-hy="${i}" aria-pressed="${i===y}">${_(...a.n)}</button>`).join('')}</div><div class="chips" role="group" aria-label="${_('Matéria','Subject')}">${S.map(i=>`<button data-hu="${i}" aria-pressed="${u===i}">${ICO[i]} ${subn(i)}</button>`).join('')}</div>`;
/* ano e matéria do perfil; os filtros ficam escondidos atrás de "Trocar" */
const pickSub=(m,y)=>{const S=subs(m,y),u=mem().u;return[S,S.includes(u)?u:S.includes(P.sub)?P.sub:S[0]??-1]};
const trocar=(r,y,u,S)=>`<div class="chips"><button data-trocar aria-expanded="${open}">${yn(y)}${u>=0?' · '+ICO[u]+' '+subn(u):''} · <b>${_('Trocar','Change')} ▾</b></button></div>${open?chips(r,y,u,S):''}`;
function render(anim){cur=location.hash;const el=$('home'),r=route(),il=/^ilha\/[0-6]$/.test(r),on=r===''||(r in MODES)||il,nova=shown!==r;shown=r;
 document.body.classList.toggle('home',on);document.body.classList.toggle('painel',r.startsWith('painel'));document.body.classList.toggle('atHome',r==='');el.hidden=!on;$('bg').hidden=!on;document.body.dataset.th=il?'ilhas':r;document.body.dataset.ilha=il?r.slice(5):r===''?mem().y:'';document.body.dataset.sec=r.startsWith('painel/')?r.slice(7):'';topbar();if(r==='painel/responsaveis'){if(!document.body.classList.contains('pais-ok'))Trava.pedir(()=>document.body.classList.add('pais-ok'),()=>go(''))}else{document.body.classList.remove('pais-ok');Trava.fechar()}if(il||r==='ilhas')Hero.music(il?+r.slice(5):mem().y);else if(r!=='atividade')Hero.music(-1);
 if(!on){if(nova&&r.startsWith('painel'))quests();if(nova&&r.startsWith('painel'))scrollTo(0,0);if(nova&&!r.startsWith('painel'))open=false;return}
 if(nova){open=false}let h='';const M0=mem();
 if(r===''||il){if(il){mem().y=+r.slice(5);history.replaceState(null,'','#/');cur='#/';shown=null;save();return render(anim)}h=Trilha.render(mem().y)}
 else if(r==='ilhas')h=`<div class="ask"><h1>${_('Explore as ilhas','Explore the islands')}</h1></div>${mapa()}`;
 else{const m=MODES[r],y=M0.y,[S,u]=pickSub(r,y),ids=u<0?[]:list(r,y,u);yr=y;const none=`<p class="none">${_('Ainda não há atividade deste tipo neste ano. Toque em Trocar.','No activity of this kind for this grade yet. Tap Change.')}</p>`;
  const head=r==='ouvir'?`<div class="ask">${mk('',1)}<h1>${_(...m.n)}</h1></div><button class="gigante" data-falar aria-label="${_('Ouvir as instruções','Hear the instructions')}">🔊</button>`:`<div class="ask">${mk(m.i)}<h1>${_(...m.n)}</h1></div>`;
  const rnd=t=>`<button class="b surprise" data-rand>${t}</button>`;
  h=head+trocar(r,y,u,S)+(!ids.length?none:r==='jogar'?trail(ids,y):r==='desafio'?`${trail(ids,y,'tesouro')}<button class="b w surprise" data-enig="charada">🗝️ ${_('Resolver um enigma','Solve a riddle')}</button>`:`${rnd(r==='quiz'?'⏱️ '+_('Começar rodada!','Start a round!'):'🎲 '+_('Surpresa!','Surprise me!'))}<div class="list">${ids.map(i=>card(i,nextOf(ids))).join('')}</div>`)}
 el.innerHTML=`<div class="in${anim===false||!nova?' parado':''}">${h}</div>`;if(nova){el.scrollTop=0;scrollTo(0,0)}
 if(r===''){Trilha.rola(el,!nova);$('tmeta').innerHTML=Trilha.anel(kid());$('tsh').innerHTML=`${Ico('concha')} ${kid().sh}`}
 if(nova&&r==='ilhas'){const a=el.querySelector(`[data-ilha="${M0.y}"]`);if(a&&M0.y>1)a.scrollIntoView({block:'center'})}}
const go=r=>{const h='#/'+r;if(location.hash!==h)history.pushState(null,'',h);cur=h;render()};
const section=s=>{go('painel/'+(s==='enig'?'missoes':s));if(s==='enig'){const e=$('enig');e&&e.scrollIntoView({block:'center'})}};
const rand=(m,y,u,not)=>{const a=list(m,y,u).filter(i=>i!==not),b=a.filter(i=>!done(kid(),i));return pick(b.length?b:a.length?a:list(m,y,u))};
const ask=(t,p,yes,no,onYes,onNo)=>{const b=$('ask2');b.hidden=false;b.innerHTML=`<div><h2>${t}</h2><p>${p}</p><div class="row"><button class="b" data-no>${no}</button><button class="b w" data-yes>${yes}</button></div></div>`;b.querySelector('[data-no]').onclick=()=>{b.hidden=true;onNo&&onNo()};b.querySelector('[data-yes]').onclick=()=>{b.hidden=true;onYes()};b.querySelector('[data-no]').focus()};
/* antes da rodada: diz qual é a habilidade e deixa trocar */
const anunciar=(id,m)=>{const box=$('ask2');box.hidden=false;box.innerHTML=`<div><p>${_('Rodada de hoje','This round')}</p><h2>${sn(id)}</h2><p>${subn(SK[id].u)} · ${yn(SK[id].y)}</p><div class="row"><button class="b w" data-o>🎲 ${_('Outra','Another')}</button><button class="b" data-s>▶ ${_('Começar','Start')}</button></div><div class="row"><button class="b w" data-v>${_('Voltar','Back')}</button><button class="b w" data-d>💡 ${_('Descobrir antes','Discover first')}</button></div></div>`;api.say(_(`Rodada de ${sn(id)}.`,`Round: ${sn(id)}.`));const q=s=>box.querySelector(s);q('[data-s]').onclick=()=>{box.hidden=true;api.play(id,m)};q('[data-o]').onclick=()=>anunciar(rand(m,SK[id].y,SK[id].u,id),m);q('[data-v]').onclick=()=>box.hidden=true;q('[data-d]').onclick=()=>{box.hidden=true;Desc.open(id,m)};q('[data-s]').focus()};
/* sair de uma atividade pede confirmação; o ponto onde parou fica guardado */
function leaveTo(r){const stay=()=>{history.pushState(null,'','#/atividade');cur='#/atividade'};const out=()=>{api.exit();shown=null;go(r)};
 if(!api.busy()){out();return}
 ask(_('Quer sair?','Leave now?'),_('Seu progresso fica salvo.','Your progress is saved.'),_('Sair','Leave'),_('Continuar jogando','Keep playing'),()=>{api.keep();out()},()=>{if(location.hash!=='#/atividade')stay()})}
function nav(){const h=location.hash;if(h===cur)return;cur=h;$('ask2').hidden=true;const r=route();
 if(api.playing()){if(r!=='atividade')leaveTo(r);return}
 if(r==='atividade'){history.replaceState(null,'','#/');cur='#/'}render()}
function click(e){const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.id==='inicio'){if($('ask2').hidden===false)return;$('box').hidden=true;if(api.playing())return leaveTo('');if(api.resting())api.exit();go('');return}
 if(b.id==='ajuda'||b.id==='mochila')return;if(d.sg)return secret(b);if(d.boss!==undefined){if(b.closest('.trilha'))walk(+b.closest('.trilha').querySelectorAll('.fase').length,()=>api.boss(+d.boss));return}if(b.id==='who2')return $('who').click();if(b.id==='tmt'){document.querySelector('.mute').click();topbar();return}if(b.id==='tlg'){$('lang').click();render(false);return}
 if(d.go!==undefined)go(d.go);
 else if(d.more!==undefined){more=!more;render(false);if(more)$('mais').scrollIntoView({block:'center'})}
 else if(d.trocar!==undefined){open=!open;render(false)}
 else if(d.ilha!==undefined){const y=+d.ilha,enter=()=>{mem().y=y;mem().u=-1;save();go('')};if(y>mem().y&&!tried(y))ask(_('Recomendado terminar antes','Finish the earlier ones first'),_(`Esta ilha é do ${yn(y)}. O melhor é terminar as ilhas anteriores antes, mas você pode visitar.`,`This island is for ${yn(y)}. It is best to finish the earlier islands first, but you can visit.`),_('Visitar','Visit'),_('Voltar','Back'),enter);else enter()}
 else if(d.sec)section(d.sec)
 else if(d.hy!==undefined){mem().y=+d.hy;save();render(false)}else if(d.hu!==undefined){mem().u=+d.hu;P.sub=+d.hu;save();render(false)}
 else if(d.play){const r=route(),go2=()=>api.play(d.play,r.startsWith('ilha/')?'':r),f=b.closest('.fase');f?walk(+f.dataset.pos,go2):go2()}
 else if(d.rand!==undefined){const m=route(),y=mem().y;anunciar(rand(m,y,pickSub(m,y)[1]),m)}
 else if(d.falar!==undefined)api.say(_('Escolha um cartão. Eu vou ler cada pergunta para você.','Choose a card. I will read each question to you.'));
 else if(d.resume!==undefined)api.resume();else if(d.forget!==undefined){delete kid().resume;save();render(false)}
 else if(d.diag!==undefined)api.diag()}
function init(a){api=a;addEventListener('popstate',nav);addEventListener('hashchange',nav);addEventListener('click',click);
 let tick=0;$('home').addEventListener('scroll',()=>{if(tick)return;tick=1;requestAnimationFrame(()=>{tick=0;$('bg').style.setProperty('--s',$('home').scrollTop+'px')})},{passive:true});
 if(route()==='atividade')history.replaceState(null,'','#/');cur=location.hash;render()}
return{init,go,render,route,list,rand,topbar,art:island,MODES}})();
