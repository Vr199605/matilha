/* Ilhas do Saber · personagens oficiais em imagem. O desenho antigo fica como reserva se algum arquivo falhar */
const Pers=(()=>{
const DIR='public/personagens/',calmo=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const CHEFE=['chefao-praia-caranguejo','chefao-farol-polvo','chefao-relogio-coruja','chefao-moinho-corvo','chefao-confeitaria-gata','chefao-vulcao-dragao','chefao-observatorio-raposa'];
/* largura real de cada recorte, para não pedir ampliação que não existe */
const LISTA=['capitao','capita','explorador-3','exploradora-3','explorador-4','exploradora-4','explorador-5','exploradora-5','explorador-6','exploradora-6'];
const ROTULO={capitao:['Capitão','Captain boy'],capita:['Capitã','Captain girl']};
['Theo','Nina','Davi','Lia','Léo','Mel','Caio','Duda'].forEach((n,i)=>{ROTULO[LISTA[i+2]]=[n,n]});
const ALT={
 'explorador-3':['Explorador de cabelo crespo e chapéu, acenando com uma concha','Explorer boy with curly hair and a hat, waving with a shell'],
 'exploradora-3':['Exploradora de cabelo cacheado com laço, acenando com uma concha','Explorer girl with curly hair and a bow, waving with a shell'],
 'explorador-4':['Explorador de óculos redondos, acenando com uma concha','Explorer boy with round glasses, waving with a shell'],
 'exploradora-4':['Exploradora ruiva de tranças, acenando com uma concha','Explorer girl with red braids, waving with a shell'],
 'explorador-5':['Explorador loiro de topete, acenando com uma concha','Explorer boy with a blond quiff, waving with a shell'],
 'exploradora-5':['Exploradora de óculos e rabo de cavalo, acenando com uma concha','Explorer girl with glasses and a ponytail, waving with a shell'],
 'explorador-6':['Explorador de cabelo preto e faixa colorida, acenando com uma concha','Explorer boy with black hair and a colourful headband, waving with a shell'],
 'exploradora-6':['Exploradora de tranças em cadeira de rodas, acenando com uma concha','Explorer girl with braids in a wheelchair, waving with a shell'],
 capitao:['Capitão, menino explorador de chapéu, acenando com uma concha','Captain, an explorer boy in a hat, waving and holding a shell'],
 capita:['Capitã, menina exploradora de chapéu, acenando com uma concha','Captain, an explorer girl in a hat, waving and holding a shell'],
 'capitao-correndo':['Capitão correndo','Captain running'],
 'capitao-pulando':['Capitão pulando de alegria','Captain jumping for joy'],
 'capitao-comemorando':['Capitão comemorando com um troféu','Captain celebrating with a trophy'],
 'capitao-tropecando':['Capitão tropeçando, surpreso','Captain stumbling, surprised'],
 'capita-correndo':['Capitã correndo','Girl captain running'],
 'capita-pulando':['Capitã pulando de alegria','Girl captain jumping for joy'],
 'capita-comemorando':['Capitã comemorando com um troféu','Girl captain celebrating with a trophy'],
 'capita-tropecando':['Capitã tropeçando, surpresa','Girl captain stumbling, surprised'],
 'chefao-praia-caranguejo':['Chefão: caranguejo pirata com um baú','Boss: pirate crab with a chest'],
 'chefao-farol-polvo':['Chefão: polvo marinheiro com lampião e chave','Boss: sailor octopus with a lantern and a key'],
 'chefao-relogio-coruja':['Chefão: coruja de cartola com um relógio','Boss: owl in a top hat holding a clock'],
 'chefao-moinho-corvo':['Chefão: corvo de cachecol vermelho voando','Boss: flying crow with a red scarf'],
 'chefao-confeitaria-gata':['Chefão: gata confeiteira com uma colher','Boss: pastry chef cat with a spoon'],
 'chefao-vulcao-dragao':['Chefão: filhote de dragão de lava','Boss: baby lava dragon'],
 'chefao-observatorio-raposa':['Chefão: raposa astrônoma com uma luneta','Boss: stargazer fox with a telescope']};
const quem=k=>{try{k=k||kid()}catch(e){}return k&&LISTA.includes(k.pg)?k.pg:'capitao'};
/* só capitão e capitã têm poses próprias; os outros reagem com movimento elástico */
const comPoses=g=>g==='capitao'||g==='capita';
const POSES=[[/\b(yay|festa-p)\b/,'comemorando'],[/\b(trip|surpreso)\b/,'tropecando'],[/\b(jump|atira)\b/,'pulando'],[/\brun\b/,'correndo']];
const nome=(g,cls)=>{const p=POSES.find(x=>x[0].test(cls));return p&&comPoses(g)?g+'-'+p[1]:g};
const url=(n,w)=>`${DIR}${n}-${w}.webp`;
const largura=el=>{const px=(el.offsetWidth||90)*Math.min(devicePixelRatio||1,2.5),max=(typeof Mundo!=='undefined'&&Mundo.leve)?512:1024;return Math.min(max,px<=270?256:px<=600?512:1024)};
const reserva=new WeakMap(),prontos={},ja=new Set();
function baixa(src){return prontos[src]||(prontos[src]=new Promise((ok,no)=>{const i=new Image();i.decoding='async';i.onload=()=>{ja.add(src);ok(src)};i.onerror=()=>{delete prontos[src];no(src)};i.src=src}))}
const pre=(nomes,w=256)=>nomes.forEach(n=>baixa(url(n,w)).catch(()=>{}));
const falhou=el=>{if(el.classList.contains('falha'))return;el.classList.add('falha');const f=el.dataset.boss!==undefined?Hero.bossSvg(+el.dataset.boss):Hero.bodySvg(kid());el.innerHTML=f;el.firstElementChild&&el.firstElementChild.setAttribute('aria-hidden','false')};
function atualizar(el){if(el.classList.contains('falha'))return;const img=el.firstElementChild;if(!img||img.tagName!=='IMG')return;
 const boss=el.dataset.boss!==undefined,n=boss?CHEFE[+el.dataset.boss]:nome(el.dataset.g,el.getAttribute('class')),w=Math.max(largura(el),+el.dataset.w||0),h=boss?0:+el.dataset.hat||0,arq=url(n,h?Math.min(w,512):w),src=h?arq+'#'+h:arq;
 if(el.dataset.src===src)return;const primeira=!el.dataset.src;el.dataset.src=src;el.dataset.w=w;img.alt=_(...ALT[n]);
 const poe=()=>{if(el.dataset.src!==src)return;const troca=!primeira&&el.dataset.n!==n;el.dataset.n=n;if(h){/* a arte sem o item aparece já; a versão vestida entra quando fica pronta */if(!img.getAttribute('src'))img.src=arq;Vestir.gerar(arq,n,h).then(d=>{if(el.dataset.src===src)img.src=d})}else img.src=src;if(troca&&!calmo()){img.classList.remove('troca');void img.offsetWidth;img.classList.add('troca')}};
 /* se a pose falhar, tenta a arte parada antes do desenho reserva */
 img.onerror=()=>{if(!boss&&!el.dataset.base){el.dataset.base=1;img.src=url(el.dataset.g,256)}else falhou(el)};
 /* na troca de pose a imagem atual fica até a nova chegar */
 if(primeira||ja.has(arq))poe();else baixa(arq).then(poe,()=>{el.dataset.src='';if(primeira&&!boss)img.src=url(el.dataset.g,256)})}
const vistos=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){e.target.dataset.vivo=1;atualizar(e.target)}}),{rootMargin:'200px'});
const veste=e=>{const g=e.dataset.g,h=+e.dataset.hat;Vestir.gerar(DIR+g+'-rosto.webp',g,h,true).then(d=>{const i=e.querySelector('img');if(i)i.src=d})};
const olha=n=>{if(n.nodeType!==1)return;if(n.classList.contains('rosto')&&n.dataset.hat)veste(n);n.querySelectorAll('.rosto[data-hat]').forEach(veste);if(n.classList.contains('pimg'))vistos.observe(n);n.querySelectorAll('.pimg').forEach(e=>vistos.observe(e))};
new MutationObserver(L=>{for(const m of L){if(m.type==='childList')m.addedNodes.forEach(olha);else if(m.target.classList.contains('pimg')&&m.target.dataset.vivo&&!m.target.dataset.boss)atualizar(m.target)}}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
/* o chapéu vai vestido na própria arte; o acessório aparece grande, junto do explorador */
const item=k=>k&&k.hat>0?k.hat:0;
const junto=k=>{const a=k&&k.ac&&typeof Meta!=='undefined'&&Meta.ACESS.find(x=>x[0]===k.ac);return a?`<i class="acess" role="img" aria-label="${_(...a[2])}">${a[1]}</i>`:''};
const heroi=(k,pose='',extra='')=>{const g=quem(k),n=nome(g,pose);return `<span class="heroi pimg ${pose}" data-g="${g}" ${item(k)?`data-hat="${item(k)}"`:''} ${extra}><img alt="${esc(_(...ALT[n]))}" draggable="false" decoding="async">${junto(k)}</span>`};
const chefe=(y,mood='')=>`<span class="vilao pimg ${mood}" data-boss="${y}"><img alt="${esc(_(...ALT[CHEFE[y]]))}" draggable="false" decoding="async"></span>`;
const rosto=(k,h)=>`<span class="rosto" ${item(k)?`data-g="${quem(k)}" data-hat="${item(k)}"`:''}><img src="${DIR}${quem(k)}-rosto.webp" alt="${esc(_(...ALT[quem(k)]))}" draggable="false" onerror="this.parentNode.outerHTML=Hero.face(kid(),kid().hat)"></span>`;
/* só o que a tela atual vai usar */
function precarregar(){const g=quem(),com=l=>pre(comPoses(g)?l.map(p=>p?g+'-'+p:g):[g]);
 const l=document.getElementById('licao'),p=document.getElementById('pista');
 if((l&&!l.hidden)||(p&&!p.hidden))com(['','pulando','tropecando','comemorando']);else com(['','correndo'])}
addEventListener('load',precarregar);['licao','pista','home'].forEach(i=>{const e=document.getElementById(i);e&&new MutationObserver(precarregar).observe(e,{attributes:true,attributeFilter:['hidden']})});
/* baixa (e veste) a pose antes de a tela aparecer; nunca espera mais que 2,5 s */
const garante=(k,pose)=>{const g=quem(k),n=nome(g,pose),h=item(k),arq=url(n,512);return Promise.race([baixa(arq).then(()=>h?Vestir.gerar(arq,n,h):0),new Promise(ok=>setTimeout(ok,2500))]).catch(()=>{})};
/* poeira e passos enquanto corre de um nó ao outro */
function caminhar(el,dx,dy){const h=el.querySelector('.heroi');if(!h||calmo())return;const ms=Math.min(1400,500+Math.hypot(dx,dy)*3);
 el.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],{duration:ms,easing:'ease-in-out'});h.classList.add('run');
 const t=setInterval(()=>{const r=h.getBoundingClientRect();if(!r.width)return;Juice.poeira(r.left+r.width/2,r.bottom-4);if(h.dataset.g!=='exploradora-6')Som.pouso()},190);
 setTimeout(()=>{clearInterval(t);h.classList.remove('run')},ms)}
return{garante,CHEFE,LISTA,ROTULO,quem,heroi,chefe,rosto,pre,caminhar,url}})();
