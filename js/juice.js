/* Ilhas do Saber · partículas num canvas só (com reaproveitamento), transições, chefão e celebrações */
const Juice=(()=>{
const calmo=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,leve=()=>window.Mundo?Mundo.leve:(typeof Mundo!=='undefined'&&Mundo.leve);
const cv=document.createElement('canvas');cv.id='fx';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);const x=cv.getContext('2d');
const N=180,L=Array.from({length:N},()=>({v:0}));let i0=0,raf=0,W=0,H=0,ult=0,teto=62;
const rnd=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2,CORES=['#ff6f59','#ffd23f','#3fa7ff','#7a6ff0','#35bf8f','#ff8fbd'];
function medir(){const D=leve()?1:Math.min(2,devicePixelRatio||1);if(W!==innerWidth||H!==innerHeight){W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0)}
 /* o HUD fica sempre por cima: nada é desenhado sobre ele, a não ser a concha que chega */
 const l=document.querySelector('#licao:not([hidden])>header'),h=l||document.getElementById('top'),r=h&&h.getBoundingClientRect();teto=r&&r.height?r.bottom:0}
function nova(o){const p=L[i0=(i0+1)%N];Object.assign(p,{g:0,vx:0,vy:0,a:0,va:0,at:0,t:0,hud:0,q:null},o,{v:1});if(!raf){ult=0;raf=requestAnimationFrame(laco)}return p}
function estrela(r){x.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,q=k%2?r*.45:r;x.lineTo(Math.cos(a)*q,Math.sin(a)*q)}x.closePath();x.fill()}
function concha(r){x.fillStyle='#ffb3a0';x.strokeStyle='#062c38';x.lineWidth=1.5;x.beginPath();x.moveTo(0,r);x.lineTo(-r,-r*.1);x.quadraticCurveTo(-r,-r,0,-r);x.quadraticCurveTo(r,-r,r,-r*.1);x.closePath();x.fill();x.stroke();x.beginPath();for(const a of[-.45,0,.45]){x.moveTo(0,r*.8);x.lineTo(a*r*1.5,-r*.75)}x.stroke()}
function laco(ms){const d=ult?Math.min(.05,(ms-ult)/1000):.016;ult=ms;medir();x.clearRect(0,0,W,H);let vivos=0;
 for(const p of L){if(!p.v)continue;vivos++;if(p.at>0){p.at-=d;continue}p.t+=d;const k=p.t/p.d;if(k>=1){p.v=0;if(p.fim)p.fim();p.fim=null;continue}
  if(p.q){const u=k*k*(1.6-.6*k),[a,b,c]=p.q,m=1-u;p.x=m*m*a[0]+2*m*u*b[0]+u*u*c[0];p.y=m*m*a[1]+2*m*u*b[1]+u*u*c[1]}else{p.vy+=p.g*d;p.x+=p.vx*d;p.y+=p.vy*d}
  p.a+=p.va*d;if(!p.hud&&p.y<teto)continue;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.globalAlpha=p.tipo==='concha'?1:Math.min(1,(1-k)*2.2);x.fillStyle=p.cor;
  const r=p.r*(p.tipo==='po'?1+k*1.6:p.tipo==='concha'?1:1-k*.3);
  if(p.tipo==='estrela')estrela(r);else if(p.tipo==='concha')concha(r);else if(p.tipo==='papel')x.fillRect(-r/2,-r*Math.abs(Math.sin(p.t*9+p.a)),r,r*1.7*Math.abs(Math.sin(p.t*9+p.a)));else{x.beginPath();x.arc(0,0,r,0,TAU);x.fill()}
  x.restore()}
 if(vivos)raf=requestAnimationFrame(laco);else{raf=0;x.clearRect(0,0,W,H)}}
const q=n=>calmo()?0:leve()?Math.ceil(n/3):n;
const estrelas=(a,b,n=14)=>{for(let i=0;i<q(n);i++){const g=rnd(0,TAU),v=rnd(90,260);nova({tipo:i%3?'estrela':'bola',x:a,y:b,vx:Math.cos(g)*v,vy:Math.sin(g)*v-60,g:420,r:rnd(3,9),va:rnd(-6,6),d:rnd(.5,.9),cor:i%2?'#ffd23f':CORES[i%6]})}};
const poeira=(a,b)=>{for(let i=0;i<q(9);i++)nova({tipo:'po',x:a+rnd(-14,14),y:b+rnd(-3,3),vx:rnd(-60,60),vy:rnd(-28,-4),r:rnd(3,6),d:rnd(.3,.55),cor:'#f3e2bd'})};
const confete=()=>{for(let i=0;i<q(70);i++)nova({tipo:'papel',x:rnd(0,innerWidth),y:rnd(teto+2,teto+40),vx:rnd(-50,50),vy:rnd(20,160),g:150,r:rnd(7,11),a:rnd(0,TAU),va:rnd(-5,5),d:rnd(1.6,2.6),at:rnd(0,.35),cor:CORES[i%6]})};
const explosao=(a,b)=>{for(let i=0;i<q(34);i++){const g=rnd(0,TAU),v=rnd(120,420);nova({tipo:i%2?'concha':'estrela',x:a,y:b,vx:Math.cos(g)*v,vy:Math.sin(g)*v-140,g:600,r:rnd(6,11),va:rnd(-8,8),d:rnd(.8,1.4),cor:CORES[i%6]})}};
/* conchas sobem em arco até o contador, com a nota subindo a cada uma */
let combo=0,tc=0;
function conchas(a,b,n=3,destino){const t=destino||document.getElementById('tsh');if(!t)return;const r=t.getBoundingClientRect();if(!r.width)return;const fim=[r.left+r.width/2,r.top+r.height/2];
 clearTimeout(tc);const base=combo;combo+=n;tc=setTimeout(()=>combo=0,2500);
 const chega=i=>()=>{Som.coleta(base+i);t.classList.remove('pisca');void t.offsetWidth;t.classList.add('pisca');setTimeout(()=>t.classList.remove('pisca'),420);for(let k=0;k<q(4);k++)nova({tipo:'bola',x:fim[0],y:fim[1],vx:rnd(-90,90),vy:rnd(-90,90),r:rnd(2,3.5),d:.3,cor:'#ffd23f',hud:1})};
 if(calmo()){chega(0)();return}
 estrelas(a,b,5);for(let i=0;i<n;i++)nova({tipo:'concha',x:a,y:b,q:[[a,b],[a+rnd(-90,90),Math.max(teto,b-rnd(90,170))],fim],r:11,d:.62,at:i*.09,fim:chega(i),hud:1})}
/* cortina de ondas com o personagem correndo: cobre, troca a tela e revela */
let ocupado=0;
function cortina(f){if(calmo()){f();return}if(ocupado){setTimeout(()=>cortina(f),120);return}ocupado=1;
 const e=document.createElement('div');e.id='cortina';e.setAttribute('aria-hidden','true');e.innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path class="o1" d="M8 0Q0 8 8 17t0 17 0 17 0 16 0 17 0 16V100H92q8-8 0-17t0-17 0-16 0-17 0-17 0-16z"/></svg><span>${typeof Hero!=='undefined'?Hero.body(kid(),'run'):''}</span>`;
 document.body.appendChild(e);Som.pulo();setTimeout(()=>{try{f()}finally{e.classList.add('sai');setTimeout(()=>{e.remove();ocupado=0},330)}},330)}
/* chefão: a tela escurece, ele cai e o nome aparece */
function entradaChefe(svg,nome){if(document.getElementById('chefe-in'))return;const e=document.createElement('button');e.id='chefe-in';e.innerHTML=`<span class="v">${svg}</span><b>${nome}</b><small>${_('Toque para começar','Tap to start')}</small>`;document.body.appendChild(e);Som.entrada();
 const sai=()=>{e.classList.add('sai');setTimeout(()=>e.remove(),300)};e.onclick=sai;setTimeout(sai,calmo()?900:2200)}
/* estrelas acendendo uma a uma, baú com raio de luz e bandeira subindo */
const premio=()=>`<span class="premio-cena" aria-hidden="true"><i class="raios"></i><svg viewBox="0 0 120 90"><g class="tampa"><path d="M34 46v-4q2-18 26-18t26 18v4z" fill="#c9702a" stroke="#062c38" stroke-width="2.5"/></g><rect x="34" y="46" width="52" height="30" rx="5" fill="#e08a35" stroke="#062c38" stroke-width="2.5"/><rect x="54" y="42" width="12" height="15" rx="3" fill="#ffd23f" stroke="#062c38" stroke-width="2"/><path d="M104 82V14" stroke="#062c38" stroke-width="3"/><path class="bandeira" d="M105 16h-26l7 9-7 9h26z" fill="#ff6f59" stroke="#062c38" stroke-width="2"/></svg></span>`;
function celebrar(caixa){const s=caixa.querySelector('.stars');if(!s&&!caixa.classList.contains('festa'))return;if(caixa.querySelector('.premio-cena'))return;
 const h=caixa.querySelector('h2');(h||caixa.firstElementChild).insertAdjacentHTML('afterend',premio());
 if(!caixa.classList.contains('festa')&&!caixa.querySelector('.heroi'))caixa.querySelector('.premio-cena').insertAdjacentHTML('afterbegin',Hero.body(kid(),'yay'));
 Som.vitoria();setTimeout(confete,80);
 setTimeout(()=>{Som.bau();const b=caixa.querySelector('.premio-cena');if(b){const r=b.getBoundingClientRect();estrelas(r.left+r.width/2,r.top+r.height/2,22)}},500);
 caixa.querySelectorAll('.stars b.y').forEach((b,i)=>{b.style.animationDelay=(.8+i*.35)+'s';setTimeout(()=>{Som.estrela(i);const r=b.getBoundingClientRect();estrelas(r.left+r.width/2,r.top+r.height/2,8)},950+i*350)})}
/* observa as telas do jogo para acrescentar o efeito sem mexer na lógica delas */
function iniciar(){const box=document.querySelector('#box'),lic=document.getElementById('licao'),pista=document.getElementById('pista');
 new MutationObserver(()=>{if(box.hidden)return;const c=box.firstElementChild;if(c.querySelector('.stars'))celebrar(c);else if(c.querySelector('.trofeu')&&!c.dataset.boom){c.dataset.boom=1;Som.vitoria();const v=c.querySelector('.trofeu');setTimeout(()=>{const r=v.getBoundingClientRect();explosao(r.left+r.width/2,r.top+r.height/2);confete();delete c.dataset.boom},350)}}).observe(box,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
 new MutationObserver(()=>{const f=lic.querySelector('.festa');if(f)celebrar(f)}).observe(lic,{childList:true,subtree:true});
 if(pista){let visto='';new MutationObserver(()=>{const c=pista.querySelector('.chefe'),n=pista.querySelector('.vida b');if(pista.hidden||!c||!n){visto='';return}if(visto!==n.textContent){visto=n.textContent;entradaChefe(c.innerHTML,n.textContent)}}).observe(pista,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']})}}
iniciar();
return{estrelas,poeira,confete,explosao,conchas,cortina,entradaChefe,get vivas(){return L.filter(p=>p.v).length}}})();
