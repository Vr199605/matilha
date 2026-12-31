/* Ilhas do Saber · trava dos adultos: segurar 3 segundos e resolver uma multiplicação */
const Trava=(()=>{
const el=()=>document.getElementById('trava');
let t=0,ok=null,nao=null;
function fechar(){clearTimeout(t);const e=el();if(!e)return;e.hidden=true;e.innerHTML=''}
const sair=()=>{fechar();nao&&nao()};
function caixa(corpo){const e=el();e.hidden=false;e.innerHTML=`<div><h2>${_('Só para adultos','Grown-ups only')}</h2>${corpo}<button class="b w" data-tv="sair">${_('Voltar para o jogo','Back to the game')}</button></div>`;e.querySelector('[data-tv=sair]').onclick=sair;return e}
function conta(erro){const a=6+Math.floor(Math.random()*4),b=6+Math.floor(Math.random()*4);
 const e=caixa(`<form><label for="tv-n">${erro?_('Não foi desta vez. Tente esta:','Not quite. Try this one:')+'<br>':''}${_(`Quanto é ${a} × ${b}?`,`What is ${a} × ${b}?`)}</label><input id="tv-n" inputmode="numeric" autocomplete="off" maxlength="3"><button class="b">${_('Entrar','Enter')}</button></form>`);
 e.querySelector('form').onsubmit=v=>{v.preventDefault();if(+e.querySelector('input').value.trim()!==a*b)return conta(true);const f=ok;fechar();f&&f()};e.querySelector('input').focus()}
function pedir(certo,cancelar){ok=certo;nao=cancelar;const e=caixa(`<p>${_('Segure o botão por 3 segundos.','Hold the button for 3 seconds.')}</p><button class="segura" data-tv="segura"><span>${_('Segurar','Hold')}</span></button>`),b=e.querySelector('.segura');
 const vai=v=>{if(v.repeat)return;clearTimeout(t);b.classList.add('vai');t=setTimeout(()=>conta(false),3000)},para=()=>{clearTimeout(t);b.classList.remove('vai')};
 b.onpointerdown=vai;b.onpointerup=b.onpointerleave=b.onpointercancel=para;b.oncontextmenu=v=>v.preventDefault();
 b.onkeydown=v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();vai(v)}};b.onkeyup=para;b.focus()}
return{pedir,fechar}})();
