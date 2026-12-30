/* Ilhas do Saber · trilha e efeitos feitos na hora, sem baixar áudio. Volume baixo e limitado */
const Som=(()=>{
let ac,saida,musica,efeitos,prox=0,passo=0,tema=null,calado=0,ganhou=0;
const mudo=()=>typeof P!=='undefined'&&P.mute;
function ligar(){if(ac){if(ac.state==='suspended')ac.resume();return true}
 try{ac=new(window.AudioContext||webkitAudioContext)();try{navigator.audioSession&&(navigator.audioSession.type='ambient')}catch(e){}
  const lim=ac.createDynamicsCompressor();lim.threshold.value=-18;lim.ratio.value=12;lim.connect(ac.destination);
  saida=ac.createGain();saida.gain.value=.9;saida.connect(lim);musica=ac.createGain();musica.gain.value=.5;musica.connect(saida);efeitos=ac.createGain();efeitos.gain.value=1;efeitos.connect(saida);return true}catch(e){ac=null;return false}}
function nota(f,quando,dur,tipo='triangle',vol=.1,bus=efeitos,fim){const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+quando;o.type=tipo;o.frequency.setValueAtTime(f,s);if(fim)o.frequency.exponentialRampToValueAtTime(fim,s+dur);
 g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(vol,s+.015);g.gain.exponentialRampToValueAtTime(.0001,s+dur);o.connect(g);g.connect(bus);o.start(s);o.stop(s+dur+.02)}
const tocar=f=>{if(mudo()||!ac||!ligar())return;f()};
const hz=n=>261.63*Math.pow(2,n/12);
const serie=(ns,g,d,t,v)=>ns.forEach((n,i)=>n!==null&&nota(hz(n),i*g,d,t,v));
const ef={
 toque:()=>nota(520,0,.07,'sine',.05,efeitos,760),
 pulo:()=>nota(260,0,.16,'square',.035,efeitos,620),
 pouso:()=>nota(150,0,.09,'sine',.07,efeitos,80),
 coleta:(c=0)=>{const n=[12,14,16,19,21,24,26,28][Math.min(7,c)];nota(hz(n),0,.09,'square',.035);nota(hz(n+7),.05,.18,'triangle',.07)},
 acerto:()=>serie([12,16,19,24],.065,.2,'triangle',.08),
 erro:()=>{nota(hz(4),0,.16,'sine',.08);nota(hz(1),.13,.24,'sine',.07)},
 bau:()=>{serie([0,4,7,12,16,19],.06,.3,'triangle',.07);nota(1800,.36,.5,'sine',.03,efeitos,3200)},
 estrela:(i=0)=>{nota(hz(19+i*3),0,.25,'triangle',.09);nota(hz(31+i*3),.04,.2,'sine',.04)},
 nivel:()=>serie([7,12,16,19,24],.09,.28,'square',.04),
 vitoria:()=>{ganhou=performance.now()+2600;serie([7,7,7,12,16,null,14,19],.12,.3,'square',.045);serie([-5,null,null,0,4,null,2,7],.12,.4,'triangle',.07)},
 entrada:()=>{[0,.22,.44].forEach((q,i)=>nota(hz(-24-i),q,.3,'sawtooth',.07));nota(hz(-12),.7,.7,'sawtooth',.06,efeitos,hz(-24))}
};
/* temas: 16 passos de melodia e 4 de baixo por ilha; o chefão tem o seu */
const _T=null,TEMAS={
 0:{v:280,m:[12,_T,16,19,21,19,16,_T,17,_T,21,17,16,14,12,_T],b:[0,-7,-5,-7],t:'triangle'},
 1:{v:330,m:[9,_T,12,14,16,_T,12,_T,14,12,9,_T,7,9,_T,_T],b:[-3,-10,-8,-10],t:'sine'},
 2:{v:250,m:[16,11,16,11,17,14,17,14,19,16,19,16,17,14,11,_T],b:[-8,-5,-8,-13],t:'square'},
 3:{v:290,m:[7,11,14,_T,11,14,18,_T,19,18,14,11,12,11,7,_T],b:[-5,0,-5,2],t:'triangle'},
 4:{v:260,m:[12,16,19,21,19,16,12,_T,14,17,21,24,21,19,16,_T],b:[0,-3,-7,-5],t:'triangle'},
 5:{v:270,m:[4,_T,4,5,9,_T,7,_T,4,_T,4,5,2,_T,0,_T],b:[-8,-7,-8,-12],t:'sawtooth'},
 6:{v:360,m:[14,_T,21,_T,18,_T,23,_T,21,_T,18,_T,16,_T,14,_T],b:[-10,-5,-8,-3],t:'sine'},
 c:{v:190,m:[0,0,_T,1,0,0,_T,6,0,0,_T,1,7,6,3,1],b:[-24,-24,-23,-18],t:'sawtooth'}};
function escolher(){const l=document.getElementById('licao'),p=document.getElementById('pista');
 if(p&&!p.hidden&&p.classList.contains('boss')&&document.body.classList.contains('play'))return'c';
 const y=document.body.dataset.mundo;
 if(l&&!l.hidden)return y||0;
 if(!document.body.classList.contains('play'))return y||0;
 return forcado>=0?forcado:(y||0)}
let forcado=-1;
function ciclo(){if(!ac||ac.state!=='running')return;const falando=window.speechSynthesis&&speechSynthesis.speaking;
 if(mudo()||document.hidden||performance.now()<ganhou||window.__semMusica){prox=0;return}
 const k=escolher(),T=TEMAS[k];if(!T)return;if(k!==tema){tema=k;passo=0;prox=0}
 musica.gain.setTargetAtTime(falando?.08:document.getElementById('licao').hidden?.5:.28,ac.currentTime,.1);
 if(prox<ac.currentTime)prox=ac.currentTime+.05;
 while(prox<ac.currentTime+.35){const q=prox-ac.currentTime,n=T.m[passo%16],d=T.v/1000,vol=T.t==='sine'?.05:T.t==='triangle'?.042:.018;
  if(n!==null)nota(hz(n),q,d*1.4,T.t,vol,musica);
  if(passo%4===0)nota(hz(T.b[(passo/4)%4]-12),q,d*3,'sine',.07,musica);
  if(passo%4===2)nota(k==='c'?90:2600,q,.04,k==='c'?'sine':'square',k==='c'?.09:.006,musica);
  passo++;prox+=d}}
setInterval(ciclo,100);
/* o áudio só nasce depois do primeiro toque; todo botão tem um estalo curto */
addEventListener('pointerdown',e=>{if(mudo()||!ligar())return;if(e.target.closest&&e.target.closest('button'))ef.toque()},{capture:true,passive:true});
addEventListener('keydown',()=>{if(!mudo())ligar()},{once:true});
document.addEventListener('visibilitychange',()=>{if(!ac)return;document.hidden?ac.suspend():ac.resume()});
const api={};for(const k in ef)api[k]=a=>tocar(()=>ef[k](a));
api.tema=y=>{forcado=y};
api.parar=()=>{forcado=-1};
return api})();
