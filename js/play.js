/* Ilhas do Saber · atividades de tocar e arrastar (sem 3D: leves e nítidas) */
const Play={};
/* arrastar ou tocar: leva uma peça até um alvo. drop devolve true quando aceita */
Play.drag=(root,drop,tap)=>{let sel=null;const mark=c=>{root.querySelectorAll('.chip.sel').forEach(x=>x.classList.remove('sel'));sel=c;if(c)c.classList.add('sel')};
 root.querySelectorAll('.chip').forEach(c=>{let x0,y0,moved;
  c.onpointerdown=e=>{if(c.disabled)return;x0=e.clientX;y0=e.clientY;moved=0;try{c.setPointerCapture(e.pointerId)}catch(_){}
   c.onpointermove=m=>{const dx=m.clientX-x0,dy=m.clientY-y0;if(Math.hypot(dx,dy)>8)moved=1;if(moved){c.classList.add('drag');c.style.transform=`translate(${dx}px,${dy}px) scale(1.06)`;const t=under(m);root.querySelectorAll('[data-drop]').forEach(z=>z.classList.toggle('over',z===t))}};
   const end=u=>{c.onpointermove=c.onpointerup=c.onpointercancel=null;c.classList.remove('drag');c.style.transform='';root.querySelectorAll('.over').forEach(z=>z.classList.remove('over'));if(u.type==='pointercancel')return;if(moved){const t=under(u);if(t){mark(null);drop(c,t)}}else{tone(520,0,.06,'sine',.08);if(tap)drop(c);else mark(sel===c?null:c)}};c.onpointerup=c.onpointercancel=end};
  c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(tap)drop(c);else mark(sel===c?null:c)}};
  const under=p=>{c.style.pointerEvents='none';const t=document.elementFromPoint(p.clientX,p.clientY);c.style.pointerEvents='';return t&&t.closest('[data-drop]')}});
 root.querySelectorAll('[data-drop]').forEach(t=>t.onclick=()=>{if(sel){const c=sel;mark(null);drop(c,t)}else if(t.dataset.drop==='slot'&&t.firstChild&&t.back)t.back()});mark(null)};
const chip=(s,i)=>`<button class="chip k${i%5}" data-i="${i}">${esc(s)}</button>`;
/* erro: balança a peça; no nível fácil há uma segunda chance */
Play.miss=(q,el,st)=>{el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');tone(190,0,.2,'sawtooth',.04);if(st.lives-->0){st.msg(_('Quase! Tente mais uma vez.','Almost! Try once more.'));return}q.pick(false)};
const solved=q=>setTimeout(()=>q.pick(true),calm?0:420);
const actEl=(q,html)=>{const el=$('act');el.innerHTML=html+'<p class="msg" role="status"></p>';const st={lives:q.L===1?1:0,msg:m=>el.querySelector('.msg').textContent=m};return[el,st]};
/* ligar os pares com linhas */
Play.link=(q,P,why)=>{q.why=why;q.dom=()=>{const L=shuf(P.map((p,i)=>i)),R0=shuf(P.map((p,i)=>i));const [el,st]=actEl(q,`<div class="link"><svg aria-hidden="true"></svg><div>${L.map(i=>`<button class="chip k${i%5}" data-i="${i}">${esc(P[i][0])}</button>`).join('')}</div><div>${R0.map(i=>`<button class="tgt" data-drop="r" data-i="${i}">${esc(P[i][1])}</button>`).join('')}</div></div>`);let n=0;const svg=el.querySelector('svg');
  const line=(a,b)=>{const o=svg.getBoundingClientRect(),A0=a.getBoundingClientRect(),B=b.getBoundingClientRect(),x1=A0.right-o.left,y1=A0.top+A0.height/2-o.top,x2=B.left-o.left,y2=B.top+B.height/2-o.top,m=(x1+x2)/2;svg.insertAdjacentHTML('beforeend',`<path d="M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}"/>`)};
  const join=(c,t)=>{c.disabled=t.disabled=true;c.classList.add('ok');t.classList.add('ok');line(c,t);n++};
  const drop=(c,t)=>{if(t.disabled||c.disabled)return;if(P[c.dataset.i][1]!==P[t.dataset.i][1])return Play.miss(q,t,st);join(c,t);tone(520+n*110,0,.12);st.msg('');if(n===P.length)solved(q)};
  Play.drag(el,drop);const pair=i=>[el.querySelector(`.chip[data-i="${i}"]`),el.querySelector(`.tgt[data-i="${i}"]`)];
  q.show=()=>P.forEach((p,i)=>{const [c,t]=pair(i);if(!c.disabled){c.disabled=t.disabled=true;c.classList.add('show');t.classList.add('show');line(c,t)}});q.solve=()=>P.forEach((p,i)=>{const [c,t]=pair(i);drop(c,t)})}};
/* separar cartões nas caixas */
Play.bins=(q,G0,I,why)=>{q.why=why;q.dom=()=>{const [el,st]=actEl(q,`<div class="bins n${G0.length}">${G0.map((g,i)=>`<div class="bin k${i}" data-drop="bin" data-g="${i}" tabindex="0" role="button"><h4>${esc(g)}</h4><div></div></div>`).join('')}</div><div class="tray">${I.map((x,i)=>chip(x[0],i)).join('')}</div>`);let n=0;
  const put=(c,t)=>{c.disabled=true;t.lastElementChild.appendChild(c);n++};
  const drop=(c,t)=>{if(c.disabled)return;if(G0[t.dataset.g]!==I[c.dataset.i][1])return Play.miss(q,t,st);put(c,t);c.classList.add('ok');tone(520+n*90,0,.12);st.msg('');if(n===I.length)solved(q)};
  Play.drag(el,drop);el.querySelectorAll('.bin').forEach(b=>b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();b.click()}});
  const go=f=>I.forEach((x,i)=>{const c=el.querySelector(`.chip[data-i="${i}"]`);if(!c.disabled)f(c,el.querySelector(`[data-g="${G0.indexOf(x[1])}"]`))});q.show=()=>go((c,t)=>{put(c,t);c.classList.add('show')});q.solve=()=>go(drop)}};
/* montar em ordem: cada peça vai para o próximo lugar */
Play.order=(q,K,S,why,tiles)=>{q.why=why;q.dom=()=>{const [el,st]=actEl(q,`<div class="slots ${tiles?'sm':'list'}">${K.map((x,i)=>`<div class="slot" data-drop="slot"><i>${i+1}</i></div>`).join('')}</div><div class="tray">${S.map(chip).join('')}</div>`);let n=0;const sl=[...el.querySelectorAll('.slot')];
  const put=(c,i)=>{c.disabled=true;sl[i].appendChild(c);sl[i].classList.add('full')};
  const drop=(c)=>{if(c.disabled||n>=K.length)return;if(S[c.dataset.i]!==K[n])return Play.miss(q,c,st);put(c,n);c.classList.add('ok');n++;tone(420+n*70,0,.1);st.msg('');if(n===K.length)solved(q)};
  Play.drag(el,drop,true);q.show=()=>{for(let i=n;i<K.length;i++){const c=[...el.querySelectorAll('.tray .chip:not([disabled])')].find(c=>S[c.dataset.i]===K[i]);if(c){put(c,i);c.classList.add('show')}}};
  q.solve=()=>{while(n<K.length){const c=[...el.querySelectorAll('.tray .chip:not([disabled])')].find(c=>S[c.dataset.i]===K[n]);if(!c)break;drop(c)}}}};
/* escolher a resposta: arraste (ou toque duas vezes) até o espaço */
Play.gap=(q,before,after,O,a,why)=>{q.why=why;q.dom=()=>{const [el,st]=actEl(q,`<div class="sent">${esc(before)} <span class="gap" data-drop="gap">?</span> ${esc(after)}</div><div class="tray">${O.map(chip).join('')}</div>`);const g=el.querySelector('.gap');let over=0;
  const drop=c=>{if(over||c.disabled)return;g.textContent=O[c.dataset.i];if(O[c.dataset.i]===a){over=1;g.classList.add('ok');c.disabled=true;solved(q)}else{c.disabled=true;g.classList.add('no');setTimeout(()=>{if(!over){g.classList.remove('no');g.textContent='?'}},600);Play.miss(q,g,st)}};
  Play.drag(el,drop,true);
  q.show=()=>{over=1;g.textContent=a;g.classList.remove('no');g.classList.add('show')};q.solve=()=>drop(el.querySelector(`.chip[data-i="${O.indexOf(a)}"]`))}};
/* cartas de resposta: um toque */
Play.cards=(q,O,a,why,top='')=>{q.why=why;q.dom=()=>{const [el,st]=actEl(q,`${top}<div class="cards">${O.map((o,i)=>`<button class="card k${i%5}" data-i="${i}">${esc(o)}</button>`).join('')}</div>`);const B=[...el.querySelectorAll('.card')],ok=()=>B[O.indexOf(a)];
  B.forEach(b=>b.onclick=()=>{if(b.disabled)return;if(O[b.dataset.i]===a){b.classList.add('ok');B.forEach(x=>x.disabled=true);solved(q)}else{b.disabled=true;b.classList.add('no');Play.miss(q,b,st)}});
  q.show=()=>{B.forEach(x=>x.disabled=true);ok().classList.add('show')};q.solve=()=>ok().click()}};
/* os tipos de texto passam a usar as atividades acima; a Matemática continua com as peças 3D */
const uniq=(D,i)=>{const s=new Set();return D.filter(x=>!s.has(x[i])&&s.add(x[i]))};
A.par=(L,g,q,o)=>{const t=tt(o),D=semi(dat(o)).map(x=>x.split('=')),U=uniq(uniq(D,0),1);
 if(U.length>=3&&!(q.m==='quiz'||q.m==='ouvir'||q.m==='guia')&&(L<3||R(0,1))){const P=shuf(U).slice(0,L===1?3:Math.min(4,U.length));q.p=t('Ligue cada um ao seu par. Arraste, ou toque nos dois.','Match each one with its partner. Drag, or tap both.');return Play.link(q,P,()=>P.map(x=>x[0]+': '+x[1]).join('; ')+'.')}
 const a=pick(D),O=shuf([a[1],...shuf([...new Set(D.map(x=>x[1]))].filter(x=>x!==a[1])).slice(0,3)]);q.p=t(`O que combina com “${a[0]}”?`,`What matches “${a[0]}”?`);Play.cards(q,O,a[1],()=>`${a[0]}: ${a[1]}.`)};
A.cat=(L,g,q,o)=>{const t=tt(o),C=dat(o).split('/').map(c=>{const i=c.indexOf(':');return[c.slice(0,i),coma(c.slice(i+1))]}),B=shuf(C).slice(0,L===1?2:Math.min(3,C.length)),pool=shuf(B.flatMap(b=>b[1].map(w=>[w,b[0]]))),I=[];
 B.forEach(b=>I.push(pool.find(x=>x[1]===b[0])));for(const x of pool){if(I.length>=(L===1?4:L===2?5:6))break;if(!I.some(y=>y[0]===x[0]))I.push(x)}
 q.p=t('Arraste cada cartão para a caixa certa.','Drag each card into the right box.');const IT=shuf(I);Play.bins(q,B.map(b=>b[0]),IT,()=>B.map(b=>`${b[0]}: ${IT.filter(x=>x[1]===b[0]).map(x=>x[0]).join(', ')}`).join('; ')+'.')};
A.lac=(L,g,q,o)=>{const t=tt(o),D=semi(dat(o)).map(x=>{const i=x.lastIndexOf('=');return[x.slice(0,i),x.slice(i+1).split('/')]}),[s,O]=pick(D),a=O[0],ends=/[?:] _$/.test(s),j=s.indexOf('_');
 q.p=t('Toque ou arraste a resposta para o espaço.','Tap or drag the answer into the gap.');Play.gap(q,s.slice(0,j),s.slice(j+1),shuf(O),a,()=>ends?`${s.slice(0,-2)} ${a}`:s.replace('_',a).replace(/([.!?])\.$/,'$1'))};
A.ord=(L,g,q,o)=>{const t=tt(o),[h,r]=dat(o).split('::'),I=pick(r.split(';')).split('>');q.p=h;const S=shuf(I);if(S.every((s,j)=>s===I[j]))S.reverse();
 Play.order(q,I,S,()=>t('A ordem é: ','The order is: ')+(/frase/i.test(h)?I.join(' '):I.join(', ')).replace(/\.?$/,'.'),I.every(x=>x.length<=13))};
A.sol=(L,g,q,o)=>{const [w,c]=pick(semi(dat(o)).map(x=>x.split('='))),K=w.includes('-')?w.split('-'):[...w],ex=L===1?0:L===2?1:2,al=w.includes('-')?['LU','TI','PE','GA','DO']:[...'EMRTUDBI'],S=shuf([...K,...shuf(al.filter(x=>!K.includes(x))).slice(0,ex)]);
 q.p=(w.includes('-')?'Junte as sílabas':'Monte a palavra')+`: “${c}”.`;Play.order(q,K,S,()=>`${K.join('-')}: ${c.toLowerCase()}.`,true)};
A.txt=(L,g,q,o)=>{const T0=pick(dat(o).split(';;')).split('~'),[s,r]=pick(T0.slice(1)).split('='),O=r.split('/'),a=O[0];q.text=T0[0];q.p=s.replace(/_$/,'___');Play.cards(q,shuf(O),a,()=>`${s.replace(/_$/,'').trim()} ${a}.`)};

/* ordenar números: cartões grandes em lugares numerados, sem peças 3D sobrepostas na tela do celular */
A.ordem=(L,g,q,p)=>{const k=Math.min(6,p.k+L-1),S=new Set();while(S.size<k)S.add(p.neg?R(-4*L-2,4*L):R(1,Math.max(k+3,Math.round(p.hi*[.4,.7,1][L-1]))));const up=L<3||R(0,1),O=[...S].sort((a,b)=>up?a-b:b-a),K=O.map(mn),C=shuf(K);if(C.every((x,i)=>x===K[i]))C.reverse();
 q.p=up?_('Toque nos números do menor para o maior.','Tap the numbers from smallest to largest.'):_('Toque nos números do maior para o menor.','Tap the numbers from largest to smallest.');Play.order(q,K,C,()=>_('A ordem é: ','The order is: ')+K.join(', ')+'.',true)};
