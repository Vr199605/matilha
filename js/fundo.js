/* Ilhas do Saber · fundos ilustrados: arquipélago no mapa, uma cena por ilha na trilha e nas atividades.
   O cenário desenhado continua por baixo como reserva até a foto carregar (ou se ela falhar). */
const Fundo=(()=>{
const DIR='public/fundos/fundo-',ILHAS=['praia','farol','relogio','moinho','confeitaria','vulcao','observatorio'];
const calmo=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const largura=()=>innerWidth<=600&&innerHeight>innerWidth?800:innerWidth<=1100?1280:1920;
const url=n=>`${DIR}${n}-${largura()}.webp`;
const prontos={};
const baixa=src=>prontos[src]||(prontos[src]=new Promise((ok,no)=>{const i=new Image();i.decoding='async';i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>ok(src));i.onerror=()=>{delete prontos[src];no(src)};i.src=src}));
const B=document.body,$i=i=>document.getElementById(i),bg=$i('bg');
let atual='',pedido='';
const ilha=()=>{const c=$i('pista'),b=c&&!c.hidden&&c.querySelector('.chefe [data-boss]');if(b)return+b.dataset.boss;
 const d=B.dataset.ilha;if(d!==''&&d!==undefined)return+d;try{return kid().hm?kid().hm.y:0}catch(e){return 0}};
const emJogo=()=>B.classList.contains('play')||!$i('licao').hidden;
/* telas com cenário próprio: álbum e as páginas do painel */
const SALAS={missoes:'missoes',conquistas:'conquistas',responsaveis:'responsaveis',recompensas:'premios',ranking:'ranking',anos:'habilidades'};
const ilhaAtual=()=>Math.max(0,Math.min(6,ilha()||0));
const cena=()=>!$i('album').hidden?'conquistas':emJogo()?ILHAS[ilhaAtual()]:B.classList.contains('painel')?SALAS[B.dataset.sec]||'arquipelago':B.dataset.th===''?ILHAS[ilhaAtual()]:'arquipelago';
/* o próximo fundo mais provável a partir da tela atual */
const proximo=n=>{const i=ILHAS.indexOf(n);if(i>=0)return i<6?ILHAS[i+1]:'conquistas';return n==='arquipelago'?ILHAS[ilhaAtual()]:n==='missoes'?'conquistas':ILHAS[ilhaAtual()]};
/* corre de um lado ao outro quando se troca de ilha */
function corredor(){if(calmo()||$i('cortina')||$i('corredor'))return;const e=document.createElement('div');e.id='corredor';e.setAttribute('aria-hidden','true');e.innerHTML=Hero.body(kid(),'run');B.appendChild(e);setTimeout(()=>e.remove(),900)}
function pinta(n,src){const v=atual;atual=n;
 const velhas=[...bg.querySelectorAll('.foto')],f=document.createElement('div');f.className='foto';f.style.backgroundImage=`url("${src}")`;bg.appendChild(f);
 if(v&&!calmo())f.animate([{opacity:0},{opacity:1}],{duration:550,easing:'ease'});
 setTimeout(()=>velhas.forEach(x=>x.remove()),v?600:0);
 bg.dataset.cena=n;B.dataset.cena=n;B.style.setProperty('--foto',`url("${new URL(src,location.href).href}")`);B.classList.add('com-foto');
 if(v&&v!==n&&!emJogo())corredor()}
function ver(){const p=$i('pista'),luta=!!(p&&!p.hidden&&p.classList.contains('boss'));if(B.classList.contains('chefao')!==luta)B.classList.toggle('chefao',luta);const n=cena(),src=url(n);if(src===pedido)return;pedido=src;
 baixa(src).then(()=>{if(pedido===src)pinta(n,src)},()=>{if(pedido!==src)return;pedido='';atual='';B.classList.remove('com-foto');B.style.removeProperty('--foto');bg.querySelectorAll('.foto').forEach(x=>x.remove())});
 /* só o atual e o próximo provável */
 baixa(url(proximo(n))).catch(()=>{})}
const obs=new MutationObserver(ver);
obs.observe(B,{attributes:true,attributeFilter:['data-ilha','data-th','data-sec','class']});
['bg','licao','pista','album'].forEach(i=>$i(i)&&obs.observe($i(i),{attributes:true,attributeFilter:['hidden','class']}));
$i('pista')&&obs.observe($i('pista'),{childList:true,subtree:true});
/* paralaxe suave ao rolar a trilha e o mapa */
let raf=0;$i('home').addEventListener('scroll',e=>{if(calmo()||raf)return;const t=e.target.scrollTop;raf=requestAnimationFrame(()=>{raf=0;bg.style.setProperty('--par',-Math.min(48,t*.06)+'px')})},{passive:true});
addEventListener('resize',ver);addEventListener('load',ver);
return{ver,url,ILHAS,get cena(){return atual}}})();
