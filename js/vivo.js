/* Ilhas do Saber · o personagem olha para o toque, pousa com poeira e cochila quando ninguém mexe */
(()=>{
let px=innerWidth/2,py=innerHeight/2,quadro=0,sono=0,dormindo=false;
const olhar=()=>{quadro=0;document.querySelectorAll('.heroi .iris').forEach(g=>{const r=g.ownerSVGElement.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;
 const dx=px-(r.left+r.width/2),dy=py-(r.top+r.height*.38),d=Math.hypot(dx,dy)||1,f=Math.min(1,d/90);g.setAttribute('transform',`translate(${(dx/d*2.4*f).toFixed(1)} ${(dy/d*2.6*f).toFixed(1)})`)})};
const acordar=()=>{clearTimeout(sono);if(dormindo){dormindo=false;document.querySelectorAll('.heroi.dorme').forEach(h=>{h.classList.remove('dorme');h.classList.add('surpreso');setTimeout(()=>h.classList.remove('surpreso'),700)})}
 sono=setTimeout(()=>{dormindo=true;document.querySelectorAll('#home .heroi,#pista .heroi').forEach(h=>h.classList.add('dorme'))},40000)};
const mira=e=>{const t=e.touches?e.touches[0]:e;acordar();if(!t||t.clientX===undefined)return;px=t.clientX;py=t.clientY;if(!quadro&&!matchMedia('(prefers-reduced-motion:reduce)').matches)quadro=requestAnimationFrame(olhar)};
['pointerdown','pointermove','touchmove','keydown'].forEach(n=>addEventListener(n,mira,{passive:true,capture:true}));
/* reagir às poses que o jogo já usa: poeira ao pousar, sons de pulo e pouso */
new MutationObserver(L=>{for(const m of L){const h=m.target;if(!h.classList||!h.classList.contains('heroi'))continue;const era=(m.oldValue||'').includes('jump'),e=h.classList.contains('jump');
 if(e&&!era){Som.pulo();setTimeout(()=>{const r=h.getBoundingClientRect();if(r.width){Juice.poeira(r.left+r.width/2,r.bottom-4);Som.pouso()}},560)}}}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class'],attributeOldValue:true});
/* o mascote dá oi uma vez por visita, depois do primeiro toque no menu */
let oi=false;
addEventListener('pointerup',e=>{if(oi||typeof P==='undefined'||P.mute||!window.speechSynthesis||e.target.closest('button'))return;const s=document.querySelector('#home:not([hidden]) .mora span');if(!s)return;oi=true;const u=new SpeechSynthesisUtterance(s.textContent);u.lang=LG==='en'?'en-US':'pt-BR';u.rate=.95;u.volume=.8;speechSynthesis.speak(u)},{passive:true});
acordar()})();
