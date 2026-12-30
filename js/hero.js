/* Ilhas do Saber · personagem com corpo, falas, antagonistas, sons e música das ilhas */
const Hero=(()=>{
const AN=[['Lobo','Wolf'],['Gato','Cat'],['Coelho','Bunny'],['Sapo','Frog']];
const CL=['#8fa1c4','#ffb15c','#c79a74','#86d36b','#ff9ec2','#a995ff'],DK={'#8fa1c4':'#4d5f88','#ffb15c':'#c9702a','#c79a74':'#8a6042','#86d36b':'#3d8f34','#ff9ec2':'#c85a86','#a995ff':'#6a54c9'};
const look=k=>{const a=k.an||0,c=CL[k.cl??[0,1,2,3][a]]||CL[0];return{a,c,d:DK[c]}};
/* cabeça nas mesmas medidas dos chapéus (centro 50,56) */
function head(k,h=0){const{a,c,d}=look(k),
 ears=[`<path d="M27 50l2-28 17 14zM73 50l-2-28-17 14z" fill="${d}"/>`,`<path d="M26 48 28 18l20 17zM74 48 72 18 52 35z" fill="${c}"/><path d="M31 40l1-14 10 9zM69 40l-1-14-10 9z" fill="#ffc2d1"/>`,`<g fill="${c}"><ellipse cx="37" cy="20" rx="8" ry="22" transform="rotate(-9 37 20)"/><ellipse cx="63" cy="20" rx="8" ry="22" transform="rotate(9 63 20)"/></g><g fill="#ffc2d1"><ellipse cx="37" cy="20" rx="3.5" ry="15" transform="rotate(-9 37 20)"/><ellipse cx="63" cy="20" rx="3.5" ry="15" transform="rotate(9 63 20)"/></g>`,`<circle cx="35" cy="34" r="12" fill="${c}"/><circle cx="65" cy="34" r="12" fill="${c}"/>`][a],
 ey=a===3?34:52,eyes=`<g fill="#fff"><ellipse cx="${a===3?35:40}" cy="${ey}" rx="6.5" ry="8"/><ellipse cx="${a===3?65:60}" cy="${ey}" rx="6.5" ry="8"/></g><g class="olhos" fill="#0a2630"><circle cx="${a===3?36:41}" cy="${ey+1}" r="3.6"/><circle cx="${a===3?64:59}" cy="${ey+1}" r="3.6"/></g>`,
 face=a===3?'<path d="M36 68q14 12 28 0" fill="none" stroke="#0a2630" stroke-width="3" stroke-linecap="round"/>':`<circle cx="43" cy="66" r="11" fill="#fff6e8"/><circle cx="57" cy="66" r="11" fill="#fff6e8"/><ellipse cx="50" cy="62" rx="4.6" ry="3.4" fill="#0a2630"/><path d="M44 70q6 6 12 0" fill="none" stroke="#0a2630" stroke-width="2.4" stroke-linecap="round"/>`;
 return `${ears}<circle cx="50" cy="56" r="27" fill="${c}"/>${face}${eyes}${HATS[h]?HATS[h][2]:''}`}
const face=(k,h=0)=>`<svg viewBox="0 0 100 90" aria-hidden="true">${head(k,h)}<path d="M29 80h42l-5 8H34z" fill="${hex(k.c??0xff6452)}"/></svg>`;
function body(k,pose=''){const{c,d}=look(k),shirt=hex(k.c??0xff6452);
 const ac=k.ac||'',atras=ac==='capa'?'<path d="M36 82q-24 20-22 46 18-6 30-2zM64 82q24 20 22 46-18-6-30-2z" fill="#e8402f"/>':'',
  frente=ac==='laco'?'<path d="M50 86 36 78v16zM50 86l14-8v16z" fill="#d9468f"/><circle cx="50" cy="86" r="4" fill="#fff"/>':ac==='oculos'?'<path d="M30 52h40" stroke="#062c38" stroke-width="3"/><g fill="#062c38"><rect x="31" y="47" width="17" height="11" rx="5"/><rect x="52" y="47" width="17" height="11" rx="5"/></g>':ac==='balao'?'<path d="M71 100Q92 74 86 46" fill="none" stroke="#062c38" stroke-width="1.5"/><ellipse cx="86" cy="32" rx="12" ry="15" fill="#ff6452"/>':ac==='coroa'?'<path d="M36 36 36 14l8 10 6-16 6 16 8-10v22z" fill="#ffc93c" stroke="#c99700" stroke-width="2"/>':'';
 return `<svg class="heroi ${pose}" viewBox="0 -4 100 144" aria-hidden="true"><ellipse class="sombra" cx="50" cy="134" rx="24" ry="5" fill="#0003"/><g class="corpo">${atras}<path class="rabo" d="M36 108q-28 2-20-26 6 18 24 14z" fill="${d}"/><g class="perna e"><rect x="36" y="110" width="11" height="22" rx="5.5" fill="${d}"/></g><g class="perna d"><rect x="53" y="110" width="11" height="22" rx="5.5" fill="${d}"/></g><g class="braco e"><rect x="24" y="84" width="10" height="28" rx="5" fill="${c}"/></g><g class="braco d"><rect x="66" y="84" width="10" height="28" rx="5" fill="${c}"/></g><path d="M34 80h32l4 36H30z" fill="${shirt}"/><circle cx="50" cy="98" r="6" fill="#ffc93c"/><g class="cabeca">${head(k,k.hat||0)}</g><rect class="peca" x="38" y="90" width="24" height="24" rx="6" fill="#ffc93c" stroke="#fff" stroke-width="3"/>${frente}</g></svg>`}
/* antagonista de cada ilha */
const BOSS=[
 {n:['Caranguejo Bagunceiro','Messy Crab'],c:'#ff6452',e:'🦀',f:['Misturei tudo na praia!','I mixed up the whole beach!']},
 {n:['Polvo Apaga-Luz','Lights-out Octopus'],c:'#8a63d2',e:'🐙',f:['O farol vai ficar escuro!','The lighthouse goes dark!']},
 {n:['Engrenagem Zum','Zoom Gear'],c:'#8896a8',e:'⚙️',f:['Parei todos os relógios!','I stopped every clock!']},
 {n:['Corvo Ventania','Gale Crow'],c:'#3c4560',e:'🌪️',f:['Vou soprar as suas contas!','I will blow your sums away!']},
 {n:['Formiga Gulosa','Greedy Ant'],c:'#a4512f',e:'🍩',f:['Os doces são todos meus!','All the sweets are mine!']},
 {n:['Dragãozinho de Lava','Little Lava Dragon'],c:'#e8402f',e:'🔥',f:['Sinta o calor das perguntas!','Feel the heat of my questions!']},
 {n:['Robô Nebulosa','Nebula Robot'],c:'#3a6ea5',e:'🛸',f:['Apaguei as estrelas do céu!','I switched off the stars!']}];
const boss=(y,mood='')=>{const b=BOSS[y];return `<svg class="vilao ${mood}" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="94" rx="30" ry="5" fill="#0003"/><g class="corpo"><path d="M22 30 14 8l22 14zM78 30l8-22-22 14z" fill="#fff6e8"/><path d="M50 14c26 0 36 20 36 42s-14 34-36 34-36-12-36-34 10-42 36-42z" fill="${b.c}"/><g fill="#fff"><circle cx="38" cy="46" r="10"/><circle cx="62" cy="46" r="10"/></g><g fill="#0a2630"><circle cx="39" cy="48" r="4.5"/><circle cx="61" cy="48" r="4.5"/></g><path d="M26 32l20 8M74 32l-20 8" stroke="#0a2630" stroke-width="4" stroke-linecap="round"/><path class="boca" d="M36 72q14-10 28 0" fill="none" stroke="#0a2630" stroke-width="4" stroke-linecap="round"/><text x="50" y="26" font-size="20" text-anchor="middle">${b.e}</text></g></svg>`};
/* sons curtos (respeitam o mudo) */
const seq=(f,g=.09,d=.18,ty='triangle',v=.12)=>f.forEach((n,i)=>n&&tone(n,i*g,d,ty,v));
const sfx={jump:()=>seq([330,660],.05,.12,'square',.05),coin:(i=0)=>{tone(988,i*.09,.08,'square',.05);tone(1319,i*.09+.06,.14,'square',.05)},hit:()=>seq([392,523,784],.06,.14),trip:()=>seq([294,247],.12,.22),win:()=>seq([523,523,523,698,784,0,698,784],.11,.26),boss:()=>seq([147,139,131],.16,.3,'sawtooth',.07),open:()=>seq([392,494,587,784],.07,.3)};
/* música: um tema curto por ilha, bem baixinho */
const TUNE=[[523,0,659,0,784,659,587,0],[440,0,523,587,659,0,523,0],[659,523,659,523,698,587,698,587],[392,494,587,0,494,587,740,0],[523,659,784,880,784,659,587,0],[330,0,330,392,440,0,392,0],[587,0,880,0,740,0,988,0]];
let mt=0,my=-1,step=0;
const music=y=>{if(y===my)return;clearInterval(mt);mt=0;my=y;step=0;if(y<0)return;mt=setInterval(()=>{if(P.mute||document.hidden||(window.speechSynthesis&&speechSynthesis.speaking))return;const n=TUNE[y][step%8];if(n)tone(n,0,.3,'sine',.028);if(step%4===0)tone(TUNE[y][0]/4,0,.5,'sine',.035);step++},340)};
/* conchas voando até o contador */
const fly=(x,y,n=5)=>{const t=document.getElementById('tsh');if(!t)return;const r=t.getBoundingClientRect(),calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;for(let i=0;i<n;i++){sfx.coin(i);if(calmo)continue;const c=document.createElement('i');c.className='voa';c.textContent='🐚';c.style.cssText=`left:${x}px;top:${y}px;transition-delay:${i*.08}s`;document.body.appendChild(c);requestAnimationFrame(()=>requestAnimationFrame(()=>{c.style.transform=`translate(${r.left+r.width/2-x-12}px,${r.top+8-y}px) scale(.6)`}));setTimeout(()=>{c.remove();t.classList.remove('pisca');void t.offsetWidth;t.classList.add('pisca')},700+i*80)}};
/* pequena animação de uma vez só */
const act=(svg,c,ms=800)=>{if(!svg)return;svg.classList.remove(c);void svg.getBoundingClientRect();svg.classList.add(c);setTimeout(()=>svg.classList.remove(c),ms)};
return{AN,CL,head,face,body,BOSS,boss,sfx,music,fly,act}})();
