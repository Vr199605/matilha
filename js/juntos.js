/* Ilhas do Saber · fases explícitas e "estudar juntos": o adulto escolhe o assunto com a criança */
const Juntos=(()=>{
let api,y=1,u=0,sel=[];
const $j=()=>document.getElementById('juntos');
const lista=()=>Object.keys(SK).filter(i=>SK[i].y===y&&SK[i].u===u);
const materias=()=>SUB.map((_x,i)=>i).filter(i=>shows(kid(),i,y)&&Object.keys(SK).some(s=>SK[s].y===y&&SK[s].u===i));
const plano=()=>{const k=kid(),p=k&&k.plano;if(!p)return null;p.ids=p.ids.filter(i=>SK[i]);p.feitos=p.feitos||[];const falta=p.ids.filter(i=>!p.feitos.includes(i));return p.ids.length?{ids:p.ids,falta,prox:falta[0]}:null};
/* aviso grande de mudança de fase: aparece sozinho e não bloqueia o toque */
function faixa(titulo,texto){document.getElementById('faixa')?.remove();const d=document.createElement('div');d.id='faixa';d.setAttribute('role','status');d.innerHTML=`<b>${titulo}</b><span>${esc(texto)}</span>`;document.body.append(d);setTimeout(()=>d.remove(),2600)}
/* posição da habilidade na trilha da matéria: fase N de M */
function fase(id){const T0=Trilha.nos(SK[id].y,SK[id].u),i=T0.L.findIndex(n=>n.id===id);return i<0?null:{n:i+1,total:T0.L.length}}
function entrou(id){const p=kid().pend;let f=fase(id),nome=sn(id);if(p&&p.id===id){const T0=Trilha.nos(p.y,+p.key.split(':')[1]),i=T0.L.findIndex(n=>n.key===p.key);if(i>=0){f={n:i+1,total:T0.L.length};nome=Trilha.nomeNo(T0.L[i])}}if(f&&document.body.classList.contains('play'))faixa(`${_('Fase','Stage')} ${f.n} ${_('de','of')} ${f.total}`,nome)}
/* marca o assunto escolhido como praticado */
function feito(id){const k=kid(),p=k&&k.plano;if(!p||!p.ids.includes(id))return null;p.feitos=p.feitos||[];if(!p.feitos.includes(id))p.feitos.push(id);save();return plano()}
function cartao(){const p=plano();if(!p)return '';const n=p.ids.length-p.falta.length;return `<div class="combinado"><p><b>${_('Escolhido em família','Chosen with family')}</b><small>${n} ${_('de','of')} ${p.ids.length} ${_('praticados','practised')}</small></p>${p.prox?`<button data-jt="seguir">▶ ${esc(sn(p.prox))}</button>`:`<span>${_('Tudo feito! 🎉','All done! 🎉')}</span>`}<button class="x" data-jt="tirar" aria-label="${_('Remover a escolha','Remove the list')}">✕</button></div>`}
const chip=(attr,v,txt,on)=>`<button data-${attr}="${v}" aria-pressed="${on}">${txt}</button>`;
function draw(){const k=kid(),M=materias();if(!M.includes(u))u=M[0]??0;const e=$j(),s=e.scrollTop;
 e.innerHTML=`<div class="jt"><header><h2>${_('Estudar juntos','Study together')}</h2><button data-jt="fechar" aria-label="${_('Fechar','Close')}">✕</button></header>
 <p>${_('Para o adulto: escolha com a criança o que vocês vão praticar. Dá para marcar mais de um assunto.','For the grown-up: choose with your child what to practise. You can pick more than one topic.')}</p>
 <h3>${_('1. Qual é o ano?','1. Which grade?')}</h3><div class="chips">${YEARS.map((_x,i)=>chip('jy',i,yn(i),i===y)).join('')}</div>
 <h3>${_('2. Qual matéria?','2. Which subject?')}</h3><div class="chips">${M.map(i=>chip('ju',i,subn(i),i===u)).join('')}</div>
 <h3>${_('3. Quais assuntos?','3. Which topics?')}</h3><div class="assuntos">${lista().map(i=>chip('js',i,`<i></i>${esc(sn(i))}${done(k,i)?` <small>${_('já concluído','done')}</small>`:''}`,sel.includes(i))).join('')}</div>
 <footer><button data-jt="comecar" ${sel.length?'':'disabled'}>${sel.length?`▶ ${_('Começar juntos','Start together')} (${sel.length})`:_('Marque um assunto','Pick a topic')}</button></footer></div>`;e.scrollTop=s}
function abrir(){const k=kid()||null;if(!k)return;let e=$j();if(!e){e=document.createElement('div');e.id='juntos';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');document.body.append(e)}
 y=(k.hm&&k.hm.y)??1;u=Math.max(0,(k.hm&&k.hm.u)??0);sel=[];e.hidden=false;draw();e.scrollTop=0;e.querySelector('header button').focus()}
const fechar=()=>{const e=$j();if(e)e.hidden=true};
function init(a){api=a;addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.jt==='abrir'){if(!P.cur)return document.getElementById('who2').click();return abrir()}
 if(d.jt==='ajuda')return document.getElementById('ajuda').click();
 if(d.jt==='fechar')return fechar();
 if(d.jt==='comecar'&&sel.length){kid().plano={ids:sel.slice(),feitos:[]};save();fechar();Hero.sfx.open();return api.play(sel[0])}
 if(d.jt==='seguir'){const p=plano();return p&&p.prox&&api.play(p.prox)}
 if(d.jt==='tirar'){delete kid().plano;save();return Home.render(false)}
 if(!b.closest('#juntos'))return;
 if(d.jy!==undefined){y=+d.jy;sel=[];draw()}else if(d.ju!==undefined){u=+d.ju;sel=[];draw()}else if(d.js){sel=sel.includes(d.js)?sel.filter(x=>x!==d.js):[...sel,d.js];draw()}});
 addEventListener('keydown',e=>{if(e.key==='Escape')fechar()})}
return{init,abrir,fechar,cartao,faixa,fase,entrou,feito,plano}})();
