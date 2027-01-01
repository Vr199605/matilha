/* Ilhas do Saber · trilha única (tela principal), meta do dia, revisão, desafio do dia, evento da semana e álbum */
/* cartões de escolha do explorador, usados no tutorial e no álbum */
const escolha=k=>`<div class="quem" role="group" aria-label="${_('Personagem','Character')}">${Pers.LISTA.map(g=>`<button data-pg="${g}" aria-pressed="${Pers.quem(k)===g}">${Pers.heroi({pg:g})}<b>${_(...Pers.ROTULO[g])}</b></button>`).join('')}</div>`;
/* apelido por figuras: nada de digitar nem de dado pessoal */
const APELIDOS=[['estrela','Estrela','Star'],['concha','Concha','Shell'],['raio','Raio','Flash'],['fogo','Foguinho','Spark'],['coroa','Coroa','Crown'],['bandeira','Bandeira','Flag']];
const apelidos=k=>`<div class="apelidos" role="group" aria-label="${_('Apelido','Nickname')}"><p>${_('Meu apelido:','My nickname:')} <b class="apelido-atual">${esc(k.n)}</b></p>${APELIDOS.map(([i,p,e])=>`<button data-nm="${_(p,e)}" aria-pressed="${k.n===_(p,e)}">${Ico(i)}<small>${_(p,e)}</small></button>`).join('')}</div>`;
/* marca a escolha sem redesenhar a tela (a grade não volta ao topo) */
const marca=(raiz,attr,v)=>raiz.querySelectorAll(`[data-${attr}]`).forEach(x=>x.setAttribute('aria-pressed',x.dataset[attr]===v))
const Meta=(()=>{
const META=15;
const dia=()=>dkey(),soma=(k,n)=>{const d=new Date();d.setDate(d.getDate()+n);return dkey(d)};
const prep=k=>{k.sp=k.sp||{};k.cr=k.cr||{};k.rv=k.rv||{};k.dd=k.dd||{};k.ev=k.ev||{};k.fig=k.fig||[];k.fz=k.fz||{};if(!k.dg||k.dg.d!==dia())k.dg={d:dia(),n:0};return k};
/* cada resposta conta para a meta; erro entra na revisão dos próximos dias */
function answer(ok,id){const k=prep(norm(kid()));if(ok){k.dg.n++;k.log[dia()]=k.log[dia()]||{};if(k.dg.n===META){toast(_('Meta do dia cumprida!','Daily goal reached!'));Hero.sfx.win()}}
 else if(id&&SK[id])k.rv[id]={due:soma(k,1),n:0}}
/* congelamento: um único dia perdido por semana não quebra a sequência */
function congela(){const k=prep(norm(kid())),d=n=>soma(k,-n);if(!k.log[d(1)]&&!k.fz[d(1)]&&(k.log[d(2)]||k.fz[d(2)])&&!Object.keys(k.fz).some(x=>x>d(7))){k.fz[d(1)]=1;save();toast(_('🧊 Congelamento usado: sua sequência continua!','🧊 Streak freeze used: your streak goes on!'))}}
const vencidas=k=>Object.keys(prep(k).rv).filter(i=>SK[i]&&k.rv[i].due<=dia()&&shows(k,SK[i].u,SK[i].y));
/* figurinhas: seis bichos por ilha */
const FIG=['🦀🐢🐬🦩🐙🐠','🦭🐳🦞🐡🦑🪼','🦉🐿️🦔🐌🦫🦦','🐓🐑🐄🐎🐖🦚','🐝🦋🐞🐇🦌🐘','🦎🐊🐍🦂🦇🐉','🦄🦖🦕👾🐧🐺'].map(s=>[...new Intl.Segmenter('pt',{granularity:'grapheme'}).segment(s)].map(x=>x.segment));
const figura=(k,y)=>{const f=FIG[y].find(e=>!k.fig.includes(e));if(f){k.fig.push(f);return f}return ''};
const coroas=k=>Object.keys(prep(k).cr).length+Object.values(k.sp).filter(v=>v===2).length;
const ACESS=[['laco','🎀',['Laço','Bow'],1],['oculos','🕶️',['Óculos escuros','Sunglasses'],2],['capa','🦸',['Capa de {herói|heroína}','Hero cape'],4],['balao','🎈',['Balão','Balloon'],6],['coroa','👑',['Coroa dourada','Golden crown'],10]];
/* fim de uma lição ou tarefa: nó concluído, coroa, figurinha */
function fim({y,key,id,perfeita,acerto,jaFeito}){const k=prep(norm(kid()));let coroa=false,msg=[];const antes=coroas(k);
 if(key){const v=k.sp[key]||0;k.sp[key]=v&&perfeita?2:Math.max(v,1);coroa=k.sp[key]===2&&v!==2}
 if(id){if(jaFeito&&perfeita&&!k.cr[id]){k.cr[id]=1;coroa=true}const r=k.rv[id];if(r){if(acerto>=.8){r.n++;if(r.n>=3)delete k.rv[id];else r.due=soma(k,[1,3,7][r.n])}else r.due=soma(k,1)}}
 const f=figura(k,y);if(f){msg.push(_(`Figurinha nova no álbum: ${f}`,`New sticker in your album: ${f}`))}
 if(coroa){msg.push(_('👑 Coroa de domínio!','👑 Mastery crown!'));const n=coroas(k),a=ACESS.find(a=>a[3]>antes&&a[3]<=n);if(a)msg.push(_(`Você desbloqueou: ${a[2][0]} ${a[1]}`,`You unlocked: ${a[2][1]} ${a[1]}`))}
 bump(k,{node:1,...(key?{esp:1}:{})});save();return{coroa,msg:msg.join('<br>')}}
return{escolha:k=>escolha(k),apelidos:k=>apelidos(k),marca,answer,congela,vencidas,fim,prep,FIG,ACESS,coroas,META,soma}})();

const Trilha=(()=>{
const ESP=[['par','🔗','#3fa7ff',['Pares rápidos','Quick pairs']],['classe','🗂️','#f08a24',['Classificar','Sort it']],['ouvir','🎧','#35bf8f',['Ouvir e montar','Listen and build']],['quiz','❓','#7a6ff0',['Quiz','Quiz']],['traco','✍️','#ff6452',['Traçar','Trace']],['falar','🎤','#d9468f',['Falar','Speak']],['seq','🔁','#1fb8a6',['Sequência','Sequence']],['desafio','🧩','#c9702a',['Desafio','Challenge']],['memoria','🧠','#8a63d2',['Memória','Memory']],['historia','📖','#e0a400',['História','Story']],['ciencia','🧪','#2f9e44',['Laboratório','Lab']],['mapa','🗺️','#2b7bbf',['Mapa e tempo','Map and time']],['ouve','👂','#35a5bf',['Ouvir e responder','Listen and answer']],['treinar','✏️','#b88600',['Treino livre','Free practice']]];
const MECICO={par:'🤝',cat:'🗂️',ord:'📶',sol:'🔤',lac:'✏️',txt:'📰'};
const CUID=['#ff6452','#d9468f','#c9702a','#2f9e44','#2b7bbf','#7a6ff0','#e0a400','#1f9d70','#8a63d2','#3a6ea5'];
const FALAS=[['Um passinho por dia leva longe!','One small step a day goes far!'],['Errar faz parte: eu tropeço também.','Mistakes are fine: I trip too.'],['Vamos buscar mais uma estrela?','Shall we get one more star?'],['Leia com calma, sem pressa.','Read calmly, no rush.'],['Você está ficando fera!','You are getting really good!'],['Conte nos dedos, vale sim!','Count on your fingers, it is fine!'],['Hoje é um bom dia para descobrir.','Today is a good day to discover.']];
const EVENTOS=[[['Semana do Oceano','Ocean Week'],'🌊','🐋',['ciencia','par','ouvir']],[['Semana das Frações','Fraction Week'],'🍕','🍕',['par','seq','historia']],[['Semana do Espaço','Space Week'],'🚀','🪐',['memoria','seq','classe']],[['Semana da Floresta','Forest Week'],'🌳','🦜',['classe','ciencia','mapa']]];
let api;
const semana=()=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return dkey(d)};
const evento=()=>EVENTOS[Math.floor(new Date(semana()+'T12:00').getTime()/6048e5)%EVENTOS.length];
const faltaDia=()=>{const n=new Date(),m=new Date(n);m.setHours(24,0,0,0);const min=Math.ceil((m-n)/6e4);return `${Math.floor(min/60)} h ${min%60} min`};
/* desafio do dia: o mesmo sorteio para todos do mesmo ano na mesma data */
const comSemente=(s,f)=>{let a=[...s].reduce((h,c)=>Math.imul(h^c.charCodeAt(0),16777619)>>>0,2166136261);const old=Math.random;Math.random=()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};try{return f()}finally{Math.random=old}};
const ano=()=>{const k=kid();return(k.hm||(k.hm={y:1,u:-1})).y};
const materia=y=>{const S=SUB.map((_x,u)=>u).filter(u=>shows(kid(),u,y)&&ids(y,u).length),u=(kid().hm||{}).u;return S.includes(u)?u:S[0]??0};
const ids=(y,u)=>Object.keys(SK).filter(i=>SK[i].y===y&&SK[i].u===u);
/* nós da trilha: duas fases e um nó especial, até o chefão */
function nos(y,u){const k=Meta.prep(norm(kid())),L=ids(y,u),out=[];let e=(y*3+u)%ESP.length;
 /* quiz e desafio revisam só o que veio antes, para nunca concluir uma fase ainda não jogada */
 const usa=(t,i)=>!(t==='traco'&&y>2)&&!((t==='quiz'||t==='desafio'||t==='ouve')&&!sorteio(t,y,u,i));
 L.forEach((id,i)=>{out.push({t:'fase',id,feito:done(k,id),coroa:!!k.cr[id]});if(i%2===1||i===L.length-1){let n=0;while(!usa(ESP[e%ESP.length][0],i)&&n++<ESP.length)e++;const s=ESP[e++%ESP.length],key=`${y}:${u}:${i}`;out.push({t:s[0],s,key,feito:!!k.sp[key],coroa:k.sp[key]===2})}});
 /* mini-chefão na fase 5 da trilha; quem já passou desse ponto não volta atrás */
 if(out.length>5){const p=4,key=`${y}:${u}:mini`;out.splice(p,0,{t:'mini',key,ids:out.slice(0,p).filter(n=>n.t==='fase').map(n=>n.id),feito:!!k.sp[key]})}
 let atual=out.findIndex(n=>!n.feito);if(atual<0)atual=out.length;out.forEach((n,i)=>n.aberto=n.feito||i<=atual);
 const fases=out.filter(n=>n.t==='fase'),pronto=fases.filter(n=>n.feito).length>=Math.ceil(fases.length*.7)||!!k.crown[y];
 const meta=Math.ceil(fases.length*.7);let c=0;const abre=out.findIndex(n=>n.t==='fase'&&++c===meta)+1;
 return{L:out,atual,chefe:{aberto:pronto,abre,falta:Math.max(0,meta-fases.filter(n=>n.feito).length)}}}
function sorteio(t,y,u,ate){const m=t==='ouve'?'ouvir':t,f=Home.MODES[m].f;const a=ids(y,u).slice(0,ate+1).filter(i=>f(SK[i].k));return a.length?a[0]:null}
const nomeNo=n=>n.t==='fase'?sn(n.id):n.t==='mini'?_('Mini-chefão','Mini boss'):_(...n.s[3]);
const corNo=n=>n.t==='fase'?CUID[SK[n.id].u]:n.t==='mini'?'#c0392b':n.s[2];
const icoNo=n=>{if(n.t==='mini')return Ico('coracao');if(n.t!=='fase')return Ico(n.t==='mapa'?'mapab':n.t);const k=SK[n.id].k;return Ico({par:'par',cat:'classe',ord:'seq',sol:'traco',lac:'lapis',txt:'historia'}[k]||'m'+SK[n.id].u)};
/* abre um nó */
function abrir(n,y){if(n.t==='fase'){delete kid().pend;return api.play(n.id)}
 if(n.t==='mini')return api.boss(y,n);
 if(n.t==='treinar'){kid().hm.y=y;Meta.fim({y,key:n.key,perfeita:false,acerto:1});return Home.go('treinar')}
 if(n.t==='quiz'||n.t==='desafio'||n.t==='ouve'){const m=n.t==='ouve'?'ouvir':n.t,[,uu,ate]=n.key.split(':').map(Number),id=pick(ids(y,uu).slice(0,ate+1).filter(i=>Home.MODES[m].f(SK[i].k)));kid().pend={key:n.key,y,id};save();return api.play(id,m,true)}
 Mec.abrir({tipo:n.t,itens:Mec.itens(n.t,y),onFim:r=>Meta.fim({y,key:n.key,perfeita:r.perfeita,acerto:1})})}
function licaoEspecial(tipo){const y=ano(),k=Meta.prep(norm(kid()));
 if(tipo==='dia'){const itens=comSemente(dkey()+':'+y+':'+LG,()=>['par','seq','historia','classe'].flatMap(t=>Mec.itens(t,y).slice(0,t==='historia'||t==='seq'?2:1)));return Mec.abrir({itens,onFim:r=>{const n=!k.dd[dkey()];k.dd[dkey()]=r.perfeita?2:k.dd[dkey()]||1;if(n)k.sh+=10;const x=Meta.fim({y,perfeita:r.perfeita,acerto:1});x.msg=(n?_('🏅 Medalha do dia e mais 10 conchas!','🏅 Daily medal and 10 more shells!')+'<br>':'')+x.msg;return x}})}
 const ev=evento(),w=semana(),itens=ev[3].flatMap(t=>Mec.itens(t,y).slice(0,2));Mec.abrir({itens,onFim:r=>{const n=!k.ev[w];k.ev[w]=ev[2];if(n)k.sh+=15;const x=Meta.fim({y,perfeita:r.perfeita,acerto:1});x.msg=(n?_(`Lembrança do evento ${ev[2]} no álbum e mais 15 conchas!`,`Event keepsake ${ev[2]} in your album and 15 more shells!`)+'<br>':'')+x.msg;return x}})}
/* anel da meta do dia */
const anel=k=>{const p=Math.min(1,Meta.prep(k).dg.n/Meta.META),C=(2*Math.PI*15).toFixed(1);return `<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" fill="#fff" stroke="#d3e6ea" stroke-width="5"/><circle cx="18" cy="18" r="15" fill="none" stroke="#2fbf71" stroke-width="5" stroke-dasharray="${(p*C).toFixed(1)} ${C}" transform="rotate(-90 18 18)"/></svg><b>${p>=1?'✓':k.dg.n}</b>`};
function render(y){const k=Meta.prep(norm(kid())),u=materia(y),T0=nos(y,u),L=T0.L,cur=L[T0.atual],G0=132,hoje=dkey(),ev=evento(),w=semana();
 const nova=!!k.visto&&k.visto!==hoje;k.visto=hoje;
 const rev=Meta.vencidas(k)[0];
 const pts=L.map((_n,i)=>[[50,27,50,73][i%4],70+i*G0]),fimy=70+L.length*G0,all=[...pts,[50,fimy]],h=fimy+120;
 const path=`<svg viewBox="0 0 100 ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${all.map((p,i)=>i?`C${all[i-1][0]} ${(all[i-1][1]+p[1])/2} ${p[0]} ${(all[i-1][1]+p[1])/2} ${p[0]} ${p[1]}`:`M${p[0]} ${p[1]}`).join('')}"/></svg>`;
 const fala=nova?_('Que bom te ver de novo! 🎉','Great to see you again! 🎉'):_(...FALAS[new Date().getDate()%FALAS.length]);
 const masc=i=>`<button class="mora" style="${pts[i]&&pts[i][0]>50?'right':'left'}:calc(50% + 42px)" data-fala aria-label="${_('Mascote: ouvir a frase do dia','Mascot: hear today’s line')}">${Hero.body(kid(),nova?'yay':'aceno')}<span>${fala}</span></button>`;
 const no=(n,i)=>{const est=n.feito?n.t==='fase'?Math.max(1,(x=>x>=9?3:x>=7?2:1)(nota(k,n.id)||6)):3:0;return `<div class="ponto ${i===T0.atual?'atual':''} ${n.aberto?'':'preso'} ${n.t==='fase'?'':'esp'} ${n.feito?'ok':''}" style="left:${pts[i][0]}%;top:${pts[i][1]}px;--c:${corNo(n)}"><button data-no="${i}" aria-label="${esc(nomeNo(n))}${n.aberto?'':', '+_('trancado','locked')}${n.coroa?', '+_('com coroa','crowned'):''}">${n.aberto?icoNo(n):Ico('cadeado')}${n.coroa?`<em>${Ico('coroa')}</em>`:''}</button><span><b class="nf">${_('Fase','Stage')} ${i+1}</b>${esc(nomeNo(n))}${est?`<small aria-hidden="true">${Ico('estrela').repeat(est)}</small>`:''}</span>${i===T0.atual?masc(i):''}</div>`};
 const missoes=today(k).map(m=>`<li class="${m.got?'ok':''}"><span>${Ico(m.got?'estrela':'alvo')} ${m.t}</span><b>${Math.min(m.v,m.n)}/${m.n}</b></li>`).join('');
 const med=k.dd[hoje];
 const html=`<div class="trl" data-ano="${y}">
 <div class="unid" style="--c:${CUID[u]}"><button data-go="ilhas" aria-label="${_('Trocar de ilha no mapa','Change island on the map')}">${Ico('mapa')}</button><div><b>${yi(y)}</b><small>${_('Fase','Stage')} ${Math.min(T0.atual+1,L.length)}/${L.length} · ${yn(y)} · ${subn(u)}</small></div><button data-mat aria-expanded="false">${_('Matéria','Subject')} ▾</button><div class="atalhos-t"><button data-jt="ajuda"><i class="qi" aria-hidden="true">?</i> ${_('Como jogar','How to play')}</button><button data-jt="abrir">👨‍👩‍👧 ${_('Estudar juntos','Study together')}</button></div>${Juntos.cartao()}</div>
 <div class="mats" hidden>${SUB.map((_x,i)=>i).filter(i=>shows(k,i,y)&&ids(y,i).length).map(i=>`<button data-hu="${i}" aria-pressed="${i===u}">${subn(i)}</button>`).join('')}</div>
 <div class="cartoes"><button class="cart dia" data-esp="dia"><b>${Ico(med?'medalha':'raio')}</b><span>${_('Desafio do dia','Daily challenge')}<small>${med?_('Volta em ','Back in ')+faltaDia():_('Vale medalha','Win a medal')}</small></span></button><button class="cart semana" data-esp="ev"><b>${Ico('presente')}</b><span>${_(...ev[0])}<small>${k.ev[w]?_('Lembrança ganha ','Keepsake won ')+k.ev[w]:_('Ganhe a lembrança ','Win the keepsake ')+ev[2]}</small></span></button></div>
 <details class="miss"><summary>${Ico('alvo')} ${_('Missões de hoje','Today’s missions')} <b>${today(k).filter(m=>m.got).length}/3</b></summary><ul>${missoes}</ul></details>
 ${rev?`<button class="resgate" data-rev="${rev}">${Ico('presente')}<span><b>${_('Missão surpresa','Surprise mission')}</b><small>${esc(sn(rev))}</small></span></button>`:''}
 <div class="caminho" style="height:${h}px">${path}${L.map(no).join('')}<div class="ponto chefe ${T0.chefe.aberto?'':'preso'} ${k.crown[y]?'ok':''}" style="left:50%;top:${fimy}px;--c:#c0392b"><button data-chefe aria-label="${_('Chefão da ilha','Island boss')}${T0.chefe.aberto?'':', '+_('trancado','locked')}">${Hero.boss(y)}${T0.chefe.aberto?'':`<i class="tranca">${Ico('cadeado')}</i>`}${k.crown[y]?`<em>${Ico('coroa')}</em>`:''}</button><span>${_(...Hero.BOSS[y].n)}${T0.chefe.aberto?'':`<small class="portao">${_(`Abre depois da fase ${T0.chefe.abre}`,`Opens after stage ${T0.chefe.abre}`)}</small>`}</span>${T0.atual>=L.length?masc(L.length):''}</div></div>
 <div class="atalhos"><button data-album>${Ico('album')}${_('Álbum','Album')}</button><button data-sec="conquistas">${Ico('medalha')}${_('Conquistas','Badges')}</button><button data-go="treinar">${Ico('lapis')}${_('Treinar','Practise')}</button><button data-sec="responsaveis">${_('Responsáveis','Parents')}</button></div></div>
 <div class="doca"><button class="continuar" data-cont>▶ ${_('Continuar','Continue')}<small>${esc(k.resume?_('de onde você parou','where you left off'):cur?nomeNo(cur):_('Chefão da ilha','Island boss'))}</small></button><nav aria-label="${_('Menu','Menu')}">${[['missoes','alvo',_('Missões','Missions')],['recompensas','presente',_('Prêmios','Prizes')],['ranking','estrela',_('Ranking','Ranking')]].map(([s,i,n])=>`<button data-sec="${s}">${Ico(i)}<span>${n}</span></button>`).join('')}</nav></div>`;
 save();return html}
const feitos={},onde={};
/* depois de concluir uma fase, o personagem corre do nó anterior até o novo */
function andar(el){const t=el.querySelector('.trl'),a=el.querySelector('.mora');if(!t||!a)return;const pts=[...el.querySelectorAll('.caminho .ponto')],i=pts.indexOf(a.closest('.ponto')),chave=t.dataset.ano+':'+P.cur+':'+(el.querySelector('.unid small')||{}).textContent,de=onde[chave];onde[chave]=i;if(de===undefined||de===i||!pts[de])return;const p=pts[de].getBoundingClientRect(),q=pts[i].getBoundingClientRect();setTimeout(()=>Pers.caminhar(a,p.left-q.left,p.top-q.top),250)}
function desenhar(el){const c=el.querySelector('.caminho'),t=el.querySelector('.trl');if(!c||!t)return;const chave=t.dataset.ano+':'+P.cur,n=el.querySelectorAll('.ponto:not(.preso)').length;if(feitos[chave]!==undefined&&n>feitos[chave]){const p=c.querySelector('path');c.style.setProperty('--len',Math.ceil(p.getTotalLength()*4));c.classList.add('nova');Som.nivel()}feitos[chave]=n}
let parado=0;
const some=el=>{const b=el.querySelector('.continuar');if(!b)return;b.classList.add('some');clearTimeout(parado);parado=setTimeout(()=>{const c=el.querySelector('.ponto.chefe'),r=c&&c.getBoundingClientRect();b.classList.toggle('some',!!r&&r.top<innerHeight-40&&r.bottom>innerHeight-110)},500)};
function rola(el,suave){if(!el.dataset.rola){el.dataset.rola=1;el.addEventListener('scroll',()=>some(el),{passive:true})}desenhar(el);setTimeout(()=>andar(el),0);const a=el.querySelector('.ponto.atual')||el.querySelector('.ponto.chefe');if(!a)return;let y=-a.offsetHeight/2;for(let n=a;n&&n!==el;n=n.offsetParent)y+=n.offsetTop;const topo=(el.querySelector('.unid')?.offsetHeight||90)+24,v=y-el.scrollTop;if(v<topo||v>el.clientHeight-240)el.scrollTo({top:Math.max(0,y-Math.max(el.clientHeight*.4,topo)),behavior:suave?'smooth':'auto'})}
/* álbum e guarda-roupa */
function album(){const k=Meta.prep(norm(kid())),b=document.getElementById('album'),n=Meta.coroas(k),meds=Object.keys(k.dd).length,evs=Object.values(k.ev);
 b.innerHTML=`<header><h2>📒 ${_('Meu álbum','My album')}</h2><button data-fecha aria-label="${_('Fechar','Close')}">✕</button></header><main><p><b>${k.fig.length}</b> ${_('figurinhas','stickers')} · <b>${n}</b> 👑 · <b>${meds}</b> 🏅${evs.length?' · '+evs.join(' '):''}</p>
 <h3>${_('{Meu explorador|Minha exploradora}','My explorer')}</h3>${Meta.escolha(k)}
 <h3>${_('Meu visual','My look')}</h3><div class="roupas"><button data-ac="" aria-pressed="${!k.ac}">🚫<small>${_('Nada','None')}</small></button>${Meta.ACESS.map(([id,e,nm,c])=>`<button data-ac="${id}" aria-pressed="${k.ac===id}" ${n<c?'disabled':''}>${e}<small>${n<c?_(pl(c,'coroa','coroas'),pl(c,'crown','crowns')):_(...nm)}</small></button>`).join('')}</div>
 <div class="previa-a">${Hero.body(k,'aceno')}</div><p class="leg">${_('Coroas vêm de repetir uma fase sem errar. Chapéus continuam em Prêmios.','Crowns come from replaying a stage with no mistakes. Hats are still under Prizes.')} <button class="lk" data-premios>${_('Ver chapéus','See hats')}</button></p>
 <h3>${_('Chefões','Bosses')}</h3><div class="chefoes">${Hero.BOSS.map((c,y)=>`<figure class="${k.crown[y]?'tem':''}">${Hero.boss(y)}<figcaption>${k.crown[y]?_(...c.n):Ico('cadeado')+' ?'}</figcaption></figure>`).join('')}</div>
 ${Meta.FIG.map((F,y)=>`<h3>${yi(y)}</h3><div class="figs">${F.map(f=>k.fig.includes(f)?`<span class="tem">${f}</span>`:'<span aria-label="?">?</span>').join('')}</div>`).join('')}</main>`;b.hidden=false}
function init(a){api=a;Meta.congela();addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(b.closest('#album')){if(d.fecha!==undefined){b.closest('#album').hidden=true;Home.render(false)}else if(d.ac!==undefined){kid().ac=d.ac;save();Hero.sfx.open();const s=b.closest('#album').scrollTop;album();document.getElementById('album').scrollTop=s}else if(d.pg){kid().pg=d.pg;save();Hero.sfx.jump();const s=b.closest('#album').scrollTop;album();document.getElementById('album').scrollTop=s;Home.topbar()}else if(d.premios!==undefined){b.closest('#album').hidden=true;Home.go('painel/recompensas')}return}
 if(!b.closest('#home'))return;const k=kid(),y=ano();
 if(d.cont!==undefined&&k.resume)return api.resume();
 if(d.no!==undefined||d.cont!==undefined||d.chefe!==undefined){const T0=nos(y,materia(y)),i=d.no!==undefined?+d.no:d.cont!==undefined?T0.atual:T0.L.length;
  if(i>=T0.L.length){if(T0.chefe.aberto)return api.boss(y);Hero.sfx.trip();const faltam=T0.chefe.abre-T0.L.slice(0,T0.chefe.abre).filter(n=>n.feito).length;return avisa(_(`O chefão abre depois da fase ${T0.chefe.abre}. Você está na fase ${T0.atual+1}: faltam ${pl(faltam,'fase','fases')}.`,`The boss opens after stage ${T0.chefe.abre}. You are on stage ${T0.atual+1}: ${pl(faltam,'stage','stages')} to go.`))}
  const n=T0.L[i];if(!n.aberto){b.classList.add('treme');setTimeout(()=>b.classList.remove('treme'),400);Hero.sfx.trip();return toast(_(`Primeiro termine: ${nomeNo(T0.L[T0.atual])}`,`First finish: ${nomeNo(T0.L[T0.atual])}`))}
  delete k.pend;Hero.sfx.jump();abrir(n,y)}
 else if(d.rev){delete k.pend;api.play(d.rev)}
 else if(d.esp)licaoEspecial(d.esp);
 else if(d.mat!==undefined){const m=b.closest('.trl').querySelector('.mats');m.hidden=!m.hidden;b.setAttribute('aria-expanded',!m.hidden)}
 else if(d.fala!==undefined){const t=b.querySelector('span:not(.pimg)').textContent;Hero.act(b.querySelector('.heroi'),'jump',500);Mec.falar(t)}
 else if(d.album!==undefined)album()})}
return{init,render,rola,anel,nos,nomeNo,abrir,materia,ESP,evento}})();
