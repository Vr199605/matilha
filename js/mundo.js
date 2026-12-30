/* Ilhas do Saber · cenário vivo em camadas, um mundo por ilha, num único canvas */
const Mundo=(()=>{
/* paleta fechada de cada ilha: céu alto, céu baixo, longe, perto, mar, mar claro, chão, destaque */
const PAL=[
 ['#59c9f0','#d6f6ff','#8fd9d0','#3fb9a8','#18b6c4','#7ee3e0','#ffdf9e','#ff6f59'],/* Praia: areia, turquesa, coral */
 ['#14285c','#5f86c4','#3b5590','#22386e','#1c4a86','#4f86c0','#e9c46a','#ffd23f'],/* Farol: marinho e dourado */
 ['#c98a5e','#fbeed5','#d9a77c','#b06f45','#7fa6a0','#b9d3c8','#f3dfb8','#a5522b'],/* Relógio: cobre e creme */
 ['#7cc6f2','#eef9d0','#b8da72','#86bb45','#5fb4c9','#a8dde0','#e9c94f','#4f9e3c'],/* Moinho: verde e trigo */
 ['#ff9ec4','#fff0f6','#b8ecd8','#86d9bd','#7fd6c4','#c4f1e6','#ffd3e4','#e0518c'],/* Confeitaria: rosa e menta */
 ['#2b2830','#a2543c','#4a434d','#2f2b33','#7a2b1f','#ff8a1f','#57505a','#ff8a1f'],/* Vulcão: grafite e laranja */
 ['#0d0b2b','#4b2f86','#33246b','#231a4f','#1f1b5c','#4f46a8','#6a52b3','#ffd9ff']];/* Observatório: roxo e estrelas */
const calmo=matchMedia('(prefers-reduced-motion:reduce)');
let lite=(navigator.deviceMemory||8)<=2||(navigator.hardwareConcurrency||8)<=4;
let cv,cx,W=0,H=0,D=1,y=-1,camada={},seres=[],raf=0,ult=0,rolagem=0,alvo=0,soma=0,quadros=0,custo=0;
const rnd=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2;
const off=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w*D));c.height=Math.max(1,Math.ceil(h*D));const x=c.getContext('2d');x.scale(D,D);return[c,x]};
const circ=(x,a,b,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,r,0,TAU);x.fill()};
const elip=(x,a,b,rx,ry,f,g=0)=>{x.fillStyle=f;x.beginPath();x.ellipse(a,b,rx,ry,g,0,TAU);x.fill()};
const forma=(x,pts,f)=>{x.fillStyle=f;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.fill()};
const luz=(x,a,b,r,cor,al)=>{const g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,cor);g.addColorStop(1,'rgba(255,255,255,0)');x.globalAlpha=al;circ(x,a,b,r,g);x.globalAlpha=1};
function nuvem(cor){const[c,x]=off(130,60);[[35,40,20],[62,28,26],[92,38,21],[64,44,20]].forEach(p=>circ(x,p[0],p[1],p[2],cor));x.fillRect(32,38,64,22);x.globalAlpha=.25;elip(x,64,54,46,6,'#5a7f95');return c}
/* camadas paradas, desenhadas uma única vez por mundo */
function fundo(){const P=PAL[y],[c,x]=off(W,H),g=x.createLinearGradient(0,0,0,H*.72);g.addColorStop(0,P[0]);g.addColorStop(1,P[1]);x.fillStyle=g;x.fillRect(0,0,W,H);
 const noite=y===1||y===6||y===5,sx=W*.8,sy=H*.14;
 luz(x,sx,sy,noite?90:140,noite?'#fff6d0':'#fff3b0',.75);
 if(y===6){for(let i=0;i<(lite?50:120);i++)circ(x,rnd(0,W),rnd(0,H*.65),rnd(.4,1.5),'#fff');circ(x,sx,sy,24,'#f4e9ff');circ(x,sx+9,sy-6,21,P[0])}
 else if(y===1){for(let i=0;i<40;i++)circ(x,rnd(0,W),rnd(0,H*.4),rnd(.4,1.3),'#ffe9a8');circ(x,sx,sy,22,'#fff1c0')}
 else if(y!==5)circ(x,sx,sy,30,'#ffe066');
 return c}
/* serra ou ilhas ao longe, numa faixa que se repete */
function serra(cor,alt,tipo){const w=Math.max(W,480),[c,x]=off(w,alt+4);
 if(tipo===0){for(let i=0;i<3;i++){const a=w*(i+.5)/3,rx=rnd(55,90);elip(x,a,alt,rx,alt*rnd(.35,.6),cor);if(y===0||y===1){x.strokeStyle=cor;x.lineCap='round';x.lineWidth=4;x.beginPath();x.moveTo(a,alt*.8);x.quadraticCurveTo(a-5,alt*.5,a+2,alt*.28);x.stroke();x.lineWidth=5;for(const[dx,dy]of[[-18,9],[-13,-4],[0,-9],[14,-4],[19,9]]){x.beginPath();x.moveTo(a+2,alt*.28);x.quadraticCurveTo(a+2+dx*.6,alt*.28+dy-7,a+2+dx,alt*.28+dy);x.stroke()}}}}
 else{x.fillStyle=cor;x.beginPath();x.moveTo(0,alt+4);const n=6;for(let i=0;i<=n;i++){const a=w*i/n;if(y===5){x.lineTo(a-w/n/2,alt*rnd(.15,.45));x.lineTo(a,alt*rnd(.7,.9))}else x.quadraticCurveTo(a-w/n/2,alt*(i%2?.05:.35),a,alt*.65)}x.lineTo(w,alt+4);x.fill()}
 return c}
/* marco da ilha: farol, torre do relógio, moinho, bolo, vulcão ou observatório */
function marco(){const P=PAL[y],[c,x]=off(130,170);
 elip(x,65,160,62,12,P[3]);
 if(y===0){for(let i=0;i<3;i++){const a=40+i*26;forma(x,[[a-14,156],[a,132-i%2*10],[a+14,156]],i%2?'#ff6f59':'#ffd23f')}}
 if(y===1){forma(x,[[50,158],[57,62],[73,62],[80,158]],'#fff7e6');[80,108,136].forEach(b=>forma(x,[[55-(b-62)*.07,b],[75+(b-62)*.07,b],[76+(b-62)*.07,b+13],[54-(b-62)*.07,b+13]],'#e8503a'));x.fillStyle='#14285c';x.fillRect(55,46,20,17);circ(x,65,54,6,'#ffd23f');forma(x,[[52,47],[65,30],[78,47]],'#e8503a')}
 if(y===2){x.fillStyle='#b06f45';x.fillRect(42,58,46,102);forma(x,[[36,60],[65,24],[94,60]],'#8a4a2a');circ(x,65,86,18,'#fbeed5');x.fillStyle='#7a3f22';x.fillRect(56,128,18,32)}
 if(y===3){forma(x,[[44,160],[52,72],[78,72],[86,160]],'#f6ead0');forma(x,[[46,74],[65,52],[84,74]],'#a5522b');x.fillStyle='#7a5232';x.fillRect(57,130,16,30)}
 if(y===4){[[30,126,70,34,'#ffc0d9'],[40,96,50,32,'#b8ecd8'],[50,70,30,28,'#ffe3ee']].forEach(b=>{x.fillStyle=b[4];x.fillRect(b[0],b[1],b[2],b[3]);for(let i=b[0]+6;i<b[0]+b[2];i+=12)circ(x,i,b[1]+2,6,'#fff')});circ(x,65,60,9,'#e0518c')}
 if(y===5){forma(x,[[4,160],[48,58],[82,58],[126,160]],'#3a3540');forma(x,[[48,58],[82,58],[76,76],[68,66],[62,96],[56,66]],'#ff8a1f');luz(x,65,56,42,'#ffb347',.8)}
 if(y===6){x.fillStyle='#8f7fd0';x.fillRect(38,104,54,56);x.fillStyle='#c9bdf5';x.beginPath();x.arc(65,104,30,Math.PI,0);x.fill();x.save();x.translate(68,88);x.rotate(-.6);x.fillStyle='#ffd23f';x.fillRect(0,-6,40,12);x.restore();x.fillStyle='#231a4f';x.fillRect(58,132,15,28)}
 return c}
function planta(){const P=PAL[y],[c,x]=off(120,170);
 if(y<=1){x.strokeStyle='#8a5a33';x.lineWidth=11;x.lineCap='round';x.beginPath();x.moveTo(52,170);x.quadraticCurveTo(40,105,62,55);x.stroke();for(let k=0;k<6;k++){const a=k/6*TAU-1.2;elip(x,62+Math.cos(a)*30,55+Math.sin(a)*17,32,9,k%2?'#2f9e58':'#3fbf6c',a*.8)}circ(x,58,62,7,'#8a5a33');circ(x,70,60,7,'#a06a3a')}
 else if(y===3){for(let i=0;i<9;i++){const a=10+i*12;x.strokeStyle='#c9a227';x.lineWidth=3;x.beginPath();x.moveTo(a,170);x.quadraticCurveTo(a+4,120,a+rnd(-6,10),96+i%3*10);x.stroke();for(let k=0;k<5;k++)elip(x,a+(k%2?4:-4),98+i%3*10+k*7,3.5,7,'#f0cb45',k%2?.5:-.5)}}
 else if(y===4){[[40,'#ff6f9f'],[84,'#4fd1a5']].forEach(([a,f],i)=>{x.fillStyle='#fff';x.fillRect(a-3,90+i*20,6,80);circ(x,a,88+i*20,24,f);x.strokeStyle='#fff';x.lineWidth=5;x.beginPath();for(let t=0;t<14;t+=.3){const r=t*1.55;x.lineTo(a+Math.cos(t)*r,88+i*20+Math.sin(t)*r)}x.stroke()})}
 else if(y===5){forma(x,[[10,170],[30,100],[52,170]],'#2a262e');forma(x,[[38,170],[70,120],[100,170]],'#3a3540');forma(x,[[30,100],[36,120],[26,122]],'#ff8a1f')}
 else if(y===6){[[30,120,18],[78,140,12],[55,95,8]].forEach(p=>{luz(x,p[0],p[1],p[2]*2.2,'#cbb4ff',.6);forma(x,[[p[0],p[1]-p[2]*1.6],[p[0]+p[2]*.7,p[1]],[p[0],p[1]+p[2]],[p[0]-p[2]*.7,p[1]]],'#a98bff')});x.fillStyle='#4a3a8a';x.fillRect(0,155,120,15)}
 else{[[34,118,30],[76,132,26],[58,100,30]].forEach(p=>circ(x,p[0],p[1],p[2],P[3]));x.fillStyle='#7a4a2a';x.fillRect(52,125,10,45)}
 return c}
function preparar(){const n=cv.parentElement;W=n.clientWidth||innerWidth;H=n.clientHeight||innerHeight;D=lite?1:Math.min(1.5,devicePixelRatio||1);
 cv.width=Math.ceil(W*D);cv.height=Math.ceil(H*D);cx.setTransform(D,0,0,D,0,0);
 const P=PAL[y];camada={fundo:fundo(),nuvem:nuvem(y===5?'#6b5a66':y===6?'#5a479c':y===1?'#a9c2e8':'#fff'),longe:serra(P[2],90,y===0||y===1?0:1),perto:serra(P[3],70,y===0||y===1?0:1),marco:marco(),planta:planta()};
 seres=[];const add=(t,q)=>{for(let i=0;i<(lite?Math.ceil(q/2):q);i++)seres.push({t,x:rnd(0,W),y:rnd(0,H),v:rnd(.6,1.4),f:rnd(0,TAU),r:rnd(2,6)})};
 add('nuvem',y===6?2:4);
 [()=>{add('bolha',12);add('peixe',2);add('borboleta',2);add('ave',2)},()=>{add('ave',4);add('peixe',1)},()=>add('poeira',10),()=>{add('borboleta',4);add('ave',2)},()=>{add('granulado',18);add('borboleta',2)},()=>{add('faisca',20);add('fumaca',7)},()=>{add('vagalume',16);add('cadente',1)}][y]();
 desenha(performance.now())}
function engrenagem(x,a,b,r,t,cor){x.save();x.translate(a,b);x.rotate(t);x.fillStyle=cor;for(let i=0;i<8;i++){x.rotate(TAU/8);x.fillRect(-r*.18,-r*1.25,r*.36,r*.5)}circ(x,0,0,r,cor);circ(x,0,0,r*.4,'#fbeed5');x.restore()}
function desenha(ms){const t=calmo.matches?0:ms/1000,P=PAL[y],x=cx,r=calmo.matches?0:rolagem;
 x.drawImage(camada.fundo,0,0,W,H);
 const hz=H*.62-r*.04;
 for(const s of seres)if(s.t==='nuvem'){const a=((s.x+t*7*s.v)%(W+150))-140;x.globalAlpha=.8;x.drawImage(camada.nuvem,a,30+s.y*.35-r*.08*s.v,130*s.v*.8,60*s.v*.8);x.globalAlpha=1}
 const faixa=(img,topo,vel)=>{const w=img.width/D,h=img.height/D;let a=-(((t*vel+r*vel*.06)%w)+w)%w;for(;a<W;a+=w)x.drawImage(img,a,topo,w+1,h)};
 faixa(camada.longe,hz-88,1.5);
 /* mar em três ondas, da mais distante à que quebra na areia */
 const onda=(b,amp,vel,cor,esp)=>{x.fillStyle=cor;x.beginPath();x.moveTo(0,H);for(let a=0;a<=W+16;a+=16)x.lineTo(a,b+Math.sin(a/38+t*vel)*amp);x.lineTo(W,H);x.fill();if(esp){x.strokeStyle='#ffffffb0';x.lineWidth=esp;x.beginPath();for(let a=0;a<=W+16;a+=16){const v=b+Math.sin(a/38+t*vel)*amp;a?x.lineTo(a,v):x.moveTo(a,v)}x.stroke()}};
 onda(hz,3,.8,P[4],0);
 const mx=W*(W>700?.16:.2)-65,my=hz-150-r*.05;x.drawImage(camada.marco,mx,my,130,170);
 if(y===1){x.save();x.translate(mx+65,my+54);x.rotate(Math.sin(t*.5)*1.1-.2);x.fillStyle='#ffe58a';x.globalAlpha=.22;forma(x,[[0,0],[210,-34],[210,34]],'#ffe58a');x.restore()}
 if(y===2){engrenagem(x,mx+65,my+86,11,t*.9,'#c98a4a');engrenagem(x,W*.82,hz-40,30,t*.4,'#c07a48');engrenagem(x,W*.82+40,hz-8,18,-t*.67,'#9c5a32');x.strokeStyle='#062c38';x.lineWidth=2;x.beginPath();x.moveTo(mx+65,my+86);x.lineTo(mx+65+Math.cos(t*.3)*12,my+86+Math.sin(t*.3)*12);x.stroke()}
 if(y===3){x.save();x.translate(mx+65,my+68);x.rotate(t*.8);for(let i=0;i<4;i++){x.rotate(TAU/4);x.fillStyle='#8a5a33';x.fillRect(-2,0,4,52);x.fillStyle='#fff8e0';x.fillRect(3,14,14,36)}circ(x,0,0,6,'#a5522b');x.restore()}
 faixa(camada.perto,hz-48,4);
 onda(hz+24,4,1.3,P[5],2);
 onda(hz+52+Math.sin(t*.7)*5,5,1.8,P[4],4);
 /* chão */
 const cz=H*.82;x.fillStyle=P[6];x.beginPath();x.moveTo(0,H);x.lineTo(0,cz+14);x.quadraticCurveTo(W*.3,cz-16,W*.62,cz+8);x.quadraticCurveTo(W*.85,cz+24,W,cz-2);x.lineTo(W,H);x.fill();x.strokeStyle='#ffffff90';x.lineWidth=5;x.stroke();
 /* primeiro plano balançando */
 const px=Math.min(1,W/700)*.3+.7,pb=(a,esp,vel)=>{x.save();x.translate(a,H+8+Math.min(40,r*.02));x.rotate(Math.sin(t*vel+a)*.035);x.scale(esp*px,px);x.drawImage(camada.planta,-60,-170,120,170);x.restore()};
 pb(16,1,1.1);pb(W-14,-1,.9);
 for(const s of seres){const a=s.x,q=s.f;
  if(s.t==='ave'){const b=((a+t*34*s.v)%(W+80))-40,c=40+s.y*.25+Math.sin(t*2+q)*7,z=Math.sin(t*7*s.v+q)*5;x.strokeStyle=y===1||y===6?'#dfe9ff':'#35546a';x.lineWidth=2;x.beginPath();x.moveTo(b-9,c-z);x.quadraticCurveTo(b-3,c-4,b,c);x.quadraticCurveTo(b+3,c-4,b+9,c-z);x.stroke()}
  else if(s.t==='bolha'){const c=H-((s.y+t*22*s.v)%(H*.45));x.strokeStyle='#ffffffb0';x.lineWidth=1.3;x.beginPath();x.arc(a+Math.sin(t+q)*8,c,s.r,0,TAU);x.stroke()}
  else if(s.t==='peixe'){const k=(t*.22*s.v+q)%1.9;if(k<1){const b=a+k*70,c=hz+38-Math.sin(k*Math.PI)*70;x.save();x.translate(b,c);x.rotate((k-.5)*2.4);elip(x,0,0,11,6,P[7]);forma(x,[[-9,0],[-18,-7],[-18,7]],P[7]);circ(x,5,-1,1.6,'#062c38');x.restore()}}
  else if(s.t==='borboleta'){const b=(a+Math.sin(t*.4*s.v+q)*90+W)%W,c=H*.56+Math.sin(t*1.3+q*2)*50+(s.y%60),z=Math.abs(Math.sin(t*9+q))*.8+.2;elip(x,b-4*z,c,5*z,7,['#ff8fbd','#ffd23f','#b7a8ff'][q*3%3|0]);elip(x,b+4*z,c,5*z,7,['#ff8fbd','#ffd23f','#b7a8ff'][q*3%3|0]);x.fillStyle='#35324a';x.fillRect(b-1,c-5,2,10)}
  else if(s.t==='poeira'){x.globalAlpha=.5;circ(x,a+Math.sin(t*.5+q)*16,(s.y+t*9*s.v)%H,s.r*.6,'#fff3d0');x.globalAlpha=1}
  else if(s.t==='granulado'){x.save();x.translate(a+Math.sin(t+q)*10,(s.y+t*20*s.v)%H);x.rotate(q+t);x.fillStyle=['#e0518c','#4fd1a5','#ffd23f','#7a6ff0'][s.r*7%4|0];x.fillRect(-4,-1.5,8,3);x.restore()}
  else if(s.t==='faisca'){const c=H-((s.y+t*46*s.v)%(H*.75));circ(x,a+Math.sin(t*3+q)*7,c,s.r*.4,q>3?'#ffd23f':'#ff6a1f')}
  else if(s.t==='fumaca'){const k=((t*.12*s.v+q/TAU)%1);x.globalAlpha=(1-k)*.45;circ(x,mx+65+k*46+Math.sin(q+t)*6,my+52-k*130,9+k*24,'#b9aeb8');x.globalAlpha=1}
  else if(s.t==='vagalume'){const b=a+Math.sin(t*.7*s.v+q)*26,c=H*.45+(s.y*.55)+Math.cos(t*.9+q)*18,al=.35+.65*Math.abs(Math.sin(t*1.7+q));x.globalAlpha=al*.3;circ(x,b,c,7,'#fff7a0');x.globalAlpha=al;circ(x,b,c,2,'#fff7a0');x.globalAlpha=1}
  else if(s.t==='cadente'){const k=(t*.28+q)%2.4;if(k<.55){const b=W*.15+a*.5+k*260,c=20+(s.y%90)+k*150,g=x.createLinearGradient(b-50,c-29,b,c);g.addColorStop(0,'#fff0');g.addColorStop(1,'#fff');x.strokeStyle=g;x.lineWidth=2.5;x.beginPath();x.moveTo(b-50,c-29);x.lineTo(b,c);x.stroke()}}}}
/* só anima quando o cenário está à vista */
const visivel=()=>{const g=document.getElementById('bg');return g&&!g.hidden&&!document.hidden&&document.getElementById('licao').hidden&&document.getElementById('album').hidden};
function laco(ms){raf=requestAnimationFrame(laco);const d=ms-ult;if(d<(lite?32:15))return;ult=ms;if(!visivel())return;
 rolagem+=(alvo-rolagem)*.18;const a=performance.now();desenha(ms);custo+=performance.now()-a;
 if(d<200){soma+=d;if(++quadros===90){if(!lite&&soma/quadros>26){lite=true;document.body.classList.add('leve');preparar()}soma=quadros=0}}}
function trocar(){const b=document.body.dataset.ilha,k=b!==''&&b!==undefined?+b:(typeof kid==='function'&&kid().hm?kid().hm.y:0),n=Math.max(0,Math.min(6,k||0));
 if(document.body.dataset.mundo!==String(n))document.body.dataset.mundo=n;
 const g=document.getElementById('bg');if(g.hidden)return;if(n!==y||g.clientWidth!==W||Math.abs(g.clientHeight-H)>60){y=n;preparar()}}
function iniciar(){const g=document.getElementById('bg');cv=document.createElement('canvas');cv.id='mundo';g.appendChild(cv);cx=cv.getContext('2d',{alpha:false});if(lite)document.body.classList.add('leve');
 new MutationObserver(trocar).observe(document.body,{attributes:true,attributeFilter:['data-ilha','class','data-th']});
 new MutationObserver(trocar).observe(g,{attributes:true,attributeFilter:['hidden']});
 addEventListener('resize',()=>{if(!g.hidden){y=-1;trocar()}});
 document.getElementById('home').addEventListener('scroll',e=>{alvo=Math.min(900,e.target.scrollTop);if(calmo.matches)alvo=0},{passive:true});
 trocar();if(!calmo.matches)raf=requestAnimationFrame(laco)}
iniciar();
return{PAL,get y(){return y},get leve(){return lite},set leve(v){lite=v;y=-1;trocar()},medir:n=>{const a=performance.now();for(let i=0;i<n;i++)desenha(a+i*16);return(performance.now()-a)/n}}})();
