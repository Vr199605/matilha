/* Ilhas do Saber · durante a fase: pista com o personagem, poderes, chefão, economia e botões acessíveis */
const Fase=(()=>{
const RULE=()=>_('Conchas: +2 por acerto, +3 se for rápido, +3, +5 ou +8 no combo, +5 a cada 5 acertos e +50 ao vencer um chefão.','Shells: +2 per right answer, +3 if you are quick, +3, +5 or +8 on combos, +5 every 5 right answers and +50 for beating a boss.');
/* obstáculo desenhado, na cor de cada ilha */
const OBST=['#ff6f59','#3f6fb0','#c07a48','#7fae3a','#e0518c','#ff8a1f','#8f6fe0'].map(c=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 22 5 11l5-6 7 2 5 9v6z" fill="${c}" stroke="#062c38" stroke-width="1.8" stroke-linejoin="round"/><g fill="#fff"><circle cx="9.5" cy="13" r="2.6"/><circle cx="15.5" cy="13" r="2.6"/></g><g fill="#062c38"><circle cx="10" cy="13.4" r="1.2"/><circle cx="15" cy="13.4" r="1.2"/><path d="M6.5 9.5l5 1.8M18.500 9.500l-5 1.800M9 19h7" stroke="#062c38" stroke-width="1.6" stroke-linecap="round"/></g></svg>`);
const PW=[['escudo','escudo',15,['Escudo de coração','Heart shield'],['Protege 1 coração no quiz.','Protects 1 heart in the quiz.']],['dica','lampada',10,['Dica','Hint'],['Tira duas respostas erradas.','Removes two wrong answers.']],['tempo','relogio',10,['Mais tempo','Extra time'],['Ganha 15 segundos no quiz.','15 more seconds in the quiz.']],['ima','ima',20,['Ímã de conchas','Shell magnet'],['Cada acerto vale 2 conchas a mais.','Each right answer gives 2 more shells.']]];
let api,shown='';
const $$=i=>document.getElementById(i);
function scene(){const p=$$('pista');p.innerHTML=`<div id="fala"></div><div class="chao"><div id="stars"></div><span class="heroiw"></span><span class="obst"></span><span class="fileira"></span></div>`}
/* redesenha a pista a cada atualização do topo */
function hud(s){const p=$$('pista');if(!p)return;if(!s||s.rx){p.hidden=true;shown='';return}p.hidden=false;const key=(s.boss?'b'+s.y:s.gd?'g'+s.id:'f'+(s.id||'d'))+'|'+(s.boss?'':'');
 if(shown!==key||!p.firstChild){shown=key;scene();const h=p.querySelector('.heroiw');h.innerHTML=Hero.body(kid());if(s.boss){const b=Hero.BOSS[s.y];p.querySelector('.chao').insertAdjacentHTML('beforeend',`<span class="chefe">${Hero.boss(s.y)}</span><div class="vida" role="meter" aria-label="${_('Vida do chefão','Boss health')}"><b>${_(...b.n)}</b><span></span></div>`);say(_(...b.f),2600)}}
 p.classList.toggle('boss',!!s.boss);const n=s.gd?2:s.diag?8:6,i=s.gd?s.gn||0:s.i||0,st=$$('stars');
 st.innerHTML=s.boss?'':Array.from({length:n},(_x,j)=>`<i class="${j<i?(s.r&&s.r[j]===0?'err':'on'):''}">${Ico(j===2&&n===6?'bandeira':j===n-1?'medalha':'estrela')}</i>`).join('');
 const h=p.querySelector('.heroiw'),o=p.querySelector('.obst');if(s.boss){h.style.left='2%';o.innerHTML='';p.querySelector('.vida span').innerHTML=Array.from({length:8},(_x,j)=>`<i class="${j<8-(s.okc||0)?'on':''}"></i>`).join('')}else{const x=Math.min(i,n-1)/n*100;h.style.left=x+'%';o.style.left=Math.min(92,(i+1)/n*100)+'%';if(o.dataset.i!==String(i)){o.dataset.i=i;o.innerHTML=i<n?OBST[api.year()]:''}}}
let tf=0;const say=(t,ms=1800)=>{const f=$$('fala');if(!f)return;f.textContent=t;f.classList.add('on');clearTimeout(tf);tf=setTimeout(()=>f.classList.remove('on'),ms)};
/* reação do personagem e do chefão a cada resposta */
function answer(s,ok,fast){const p=$$('pista');if(!p)return;const h=p.querySelector('.heroi'),o=p.querySelector('.obst'),v=p.querySelector('.vilao');
 if(ok){Hero.act(h,!v&&s.st>=3?'yay':v?'atira':'jump',1000);Hero.sfx.jump();if(v){Hero.act(v,'dano');Hero.sfx.hit()}else{Hero.act(o,'some')}
  say(s.st>=2?(s.m==='quiz'?'x'+s.st+'! ':'')+_(`${s.st} seguidas!`,`${s.st} in a row!`):pick(_(['Consegui!','Isso!','Passei!'],['Got it!','Yes!','Made it!'])));
  if(fast&&!v){const f=p.querySelector('.fileira');f.innerHTML='🐚🐚🐚';f.style.left=Math.min(70,(s.i||0)*14)+'%';Hero.act(f,'pega',900);setTimeout(()=>f.innerHTML='',900)}
  const r=h.getBoundingClientRect();Hero.fly(r.left+20,r.top,fast?5:2)}
 else{Hero.act(h,'trip',900);Hero.sfx.trip();if(v)Hero.act(v,'ri');say(pick(_(['Ops! Vamos de novo.','Quase!','Tropecei, mas levanto!'],['Oops! Again.','Almost!','I tripped, I’ll get up!'])))}
 if(!s.boss&&!s.gd&&!s.diag&&s.i===3)setTimeout(()=>say(_('Ponto de checagem! 🚩','Checkpoint! 🚩'),2200),1900)}
/* mochila de poderes */
const own=k=>{k.own=k.own||[];HATS.forEach((h,i)=>{if(k.sh>=h[1]&&!k.own.includes(i))k.own.push(i)});return k.own};
function bag(s){if(!s||s.rx||s.gd)return;const k=kid(),box=$$('ask2');const can=id=>id==='escudo'?s.m==='quiz'&&!s.shield:id==='tempo'?s.m==='quiz':id==='ima'?!s.mag:api.canHint();
 box.hidden=false;box.innerHTML=`<div><h2>${Ico('presente')} ${_('Poderes','Power-ups')}</h2><p>${_('Você tem','You have')} ${Ico('concha')} ${k.sh}</p><div class="poderes">${PW.map(([id,e,c,n,d])=>`<button class="b w" data-pw="${id}" ${k.sh<c||!can(id)?'disabled':''}><span>${Ico(e)}</span><b>${_(...n)}</b><small>${!can(id)?_('Não vale aqui ou já está ligado','Not available here or already on'):k.sh<c?_(`Faltam ${c-k.sh} conchas`,`${c-k.sh} shells to go`):_(...d)}</small><em>${Ico('concha')} ${c}</em></button>`).join('')}</div><button class="b" data-no>${_('Voltar','Back')}</button></div>`;
 box.querySelector('[data-no]').onclick=()=>box.hidden=true;
 box.querySelectorAll('[data-pw]').forEach(b=>b.onclick=()=>{const id=b.dataset.pw,p=PW.find(x=>x[0]===id);own(k);k.sh-=p[2];box.hidden=true;Hero.sfx.open();if(id==='escudo')s.shield=1;else if(id==='ima')s.mag=1;else if(id==='tempo')api.addTime(15);else api.hint();save();Home.topbar();say(_(...p[3])+'!')})}
/* botões equivalentes para as peças desenhadas em 3D */
const label=(o,i,n)=>{if(o.userData.label)return o.userData.label;const t=[];o.traverse(c=>{if(c.userData.txt)t.push(c.userData.txt)});return t.length?t.join(' '):_(`Peça ${i+1} de ${n}`,`Piece ${i+1} of ${n}`)};
function a11y(q){const e=$$('a11y');if(!e)return;const L=q&&!q.dom&&q.t?q.t:[];e.hidden=!L.length;if(!L.length){e.innerHTML='';e.className='';return}
 const open=e.classList.contains('aberto'),f=e.contains(document.activeElement)?document.activeElement.dataset.i:null;
 e.innerHTML=`<button class="alt" aria-label="${_('Botões das peças','Piece buttons')}" title="${_('Botões das peças','Piece buttons')}" aria-expanded="${open}">⌨️</button><div role="group">${L.map((o,i)=>`<button data-i="${i}">${esc(label(o,i,L.length))}</button>`).join('')}</div>`;
 if(f!=null){const b=e.querySelector(`[data-i="${f}"]`);b&&b.focus()}}
function init(a){api=a;addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.classList.contains('alt')){const x=$$('a11y');x.classList.toggle('aberto');b.setAttribute('aria-expanded',x.classList.contains('aberto'))}
 else if(b.dataset.i!==undefined&&b.closest('#a11y'))api.hit(+b.dataset.i)
 else if(b.id==='mochila')bag(api.ses())})}
return{init,hud,answer,say,bag,a11y,own,RULE}})();
