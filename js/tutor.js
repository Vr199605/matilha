/* Ilhas do Saber · tutorial de abertura: curto, falado, pulável e repetível pelo botão "?" */
const Tutor=(()=>{
let api,i=0,semEscolha=false;
const el=()=>document.getElementById('tut');
const mao='<span class="mao" aria-hidden="true">👆</span>';
/* a primeira vez cria um explorador sem pedir nenhum dado */
const ensure=()=>{if(P.cur)return kid();const id='k'+Date.now().toString(36);P.kids[id]=newKid(_('Explorador','Explorer'),COLS[0]);P.cur=id;save();return kid()};
const talk=(t,pose)=>`<div class="fala-d">${Hero.body(kid(),pose)}<p>${t}</p></div>`;
let aberto=false;
const STEPS=[
 ()=>{const t=_('Oi! Vamos recuperar as estrelas das ilhas!','Hi! Let’s bring back the island stars!');return[`${talk(t,'aceno')}<div class="ceu" aria-hidden="true">⭐ ⭐ ⭐</div><button class="b" data-tu="ir">${_('Vamos!','Let’s go!')}${mao}</button>`,t]},
 ()=>{const k=ensure(),t=_('Escolha quem você vai ser.','Choose who you will be.');return[`<h2>${t}</h2>${Meta.escolha(k)}${Meta.apelidos(k)}<details class="pet" ${aberto?'open':''}><summary>${_('Meu bichinho e chapéu','My pet and hat')}</summary><div class="escolhas" role="group" aria-label="${_('Animal','Animal')}">${Hero.AN.map((a,j)=>`<button data-an="${j}" aria-pressed="${(k.an||0)===j}">${Hero.face({...k,an:j,cl:undefined},0)}<small>${_(...a)}</small></button>`).join('')}</div><div class="escolhas cores" role="group" aria-label="${_('Cor','Colour')}">${Hero.CL.map((c,j)=>`<button data-cl="${j}" style="background:${c}" aria-pressed="${k.cl===j}" aria-label="${_('Cor','Colour')} ${_(...[['cinza-azulado','blue grey'],['laranja','orange'],['marrom','brown'],['verde','green'],['rosa','pink'],['roxo','purple']][j])}"></button>`).join('')}</div><div class="escolhas" role="group" aria-label="${_('Chapéu','Hat')}">${[0,1,2].map(j=>`<button data-ch="${j}" aria-pressed="${k.hat===j}">${Hero.face(k,j)}<small>${_(...HATS[j][0])}</small></button>`).join('')}</div></details><button class="b comecar" data-tu="ir">${_('Começar aventura','Start the adventure')}</button>`,t]},
 ()=>{const t=_('Toque na ilha do seu ano.','Tap the island for your school year.');return[`<h2>${t}</h2><div class="ilhas-t">${YEARS.map((y,j)=>`<button data-ano="${j}">${Home.art(j)}<b>${yn(j)}</b></button>`).join('')}</div>`,t]},
 ()=>{const t=_('Cada bolinha da trilha é uma brincadeira. Toque nela.','Each dot on the path is a game. Tap it.');return[`${talk(t)}<button class="porta bolinha" data-tu="ir">⭐<b>${_('Jogar','Play')}</b>${mao}</button>`,t]},
 ()=>{const t=_('Toque na fase e veja você caminhar até ela.','Tap the stage and watch yourself walk there.');return[`<h2>${t}</h2><div class="mini"><span class="andar">${Hero.body(kid())}</span><button class="alvo" data-tu="andar" aria-label="${_('Fase 1','Stage 1')}">⭐${mao}</button></div>`,t]},
 ()=>{const t=_('Primeiro desafio: quanto é 1 + 1?','First challenge: what is 1 + 1?');return[`${talk(t)}<div class="um"><span>🐚</span> + <span>🐚</span></div><button class="b grande" data-tu="acertou">2${mao}</button>`,t]},
 ()=>{const t=_('Você ganhou 10 conchas! Elas ficam aqui em cima e liberam chapéus e poderes.','You won 10 shells! They live up here and unlock hats and power-ups.'),t2=_('No quiz, cada ❤️ é uma chance. Cada ⭐ é uma resposta na pista.','In the quiz each ❤️ is one try. Each ⭐ is one answer on the track.');return[`${talk(t,'yay')}<p class="nota">${t2}</p><p class="nota pq">${Fase.RULE()}</p><button class="b" data-tu="ir">${_('Entendi!','Got it!')}</button>`,t+' '+t2]}];
function draw(){const[html,fala]=STEPS[i](),e=el(),tot=STEPS.length-(semEscolha?1:0),n=i+1-(semEscolha&&i>1?1:0);e.innerHTML=`<header><ol aria-label="${n} / ${tot}">${Array.from({length:tot},(_x,j)=>`<li class="${j<n?'on':''}"></li>`).join('')}</ol><span class="passo">${_('Passo','Step')} ${n} ${_('de','of')} ${tot}</span><button data-tu="pular">${_('Pular','Skip')} ⏭</button></header><main>${html}</main>`;e.hidden=false;e.scrollTop=0;api.say(fala);document.body.classList.toggle('t-hud',i===6)}
function close(finish){el().hidden=true;el().innerHTML='';document.body.classList.remove('t-hud');if(window.speechSynthesis)speechSynthesis.cancel();P.tut=1;ensure().tut=1;save();api.done(finish)}
const go=()=>{if(++i===1&&semEscolha)i++;if(i>=STEPS.length)close(true);else draw()};
function open(recem){semEscolha=recem===true;i=0;draw()}
function init(a){api=a;el().addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,k=kid();
 if(d.tu==='pular')return close(false);
 if(d.pg){k.pg=d.pg;Hero.sfx.jump();save();Meta.marca(el(),'pg',d.pg);return}
 if(d.nm){k.n=d.nm;Hero.sfx.open();save();Meta.marca(el(),'nm',d.nm);el().querySelector('.apelido-atual').textContent=d.nm;return}
 aberto=!!el().querySelector('details.pet')?.open;
 if(d.an!==undefined){k.an=+d.an;delete k.cl;Hero.sfx.jump();save();draw()}else if(d.cl!==undefined){k.cl=+d.cl;Hero.sfx.jump();save();draw()}else if(d.ch!==undefined){k.hat=+d.ch;(k.own=k.own||[]).includes(+d.ch)||k.own.push(+d.ch);Hero.sfx.jump();save();draw()}
 else if(d.ano!==undefined){const y=+d.ano;k.hm={y,u:-1};save();Hero.sfx.open();go()}
 else if(d.tu==='andar'){const w=el().querySelector('.andar');w.classList.add('vai');w.querySelector('.heroi').classList.add('run');Hero.sfx.jump();b.querySelector('.mao')?.remove();setTimeout(()=>{if(!el().hidden&&i===4)go()},calm()?200:1100)}
 else if(d.tu==='acertou'){k.sh+=10;save();Hero.sfx.win();const r=b.getBoundingClientRect();b.disabled=true;go();Hero.fly(r.left,r.top,6);Home.topbar()}
 else if(d.tu==='ir')go()});
 document.getElementById('ajuda').addEventListener('click',open);
 if(!(P.cur?kid().tut||P.tut:P.tut)&&!Object.keys(kid().s||{}).length&&!/atividade|painel/.test(location.hash))open()}
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
return{init,open,close}})();
