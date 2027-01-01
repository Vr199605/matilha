/* Ilhas do Saber · veste o item escolhido no próprio personagem: gera a variação da arte com o item */
const Vestir=(()=>{
/* posições em décimos da largura e da altura de cada arte: aba do chapéu (esquerda, direita) e os dois olhos */
const P={'capitao':[2.5,1.3,8.5,2.8,4,2.6,5.7,2.85],'capita':[2.5,1.3,8.5,2.8,4,2.6,5.7,2.85],
'explorador-3':[2.3,1.25,9.6,2.6,4.3,3.05,6.2,3.25],'explorador-4':[2.8,1.15,9.6,2.7,4.4,2.6,6.3,2.95],'explorador-5':[2.7,1.15,9.3,2.65,4.45,2.85,6.1,3.1],'explorador-6':[2.7,1.25,9.6,2.6,4.55,2.45,6.2,2.7],
'exploradora-3':[2.6,.95,9.3,2.1,4.15,2.7,5.9,3.05],'exploradora-4':[2.7,1.05,9.3,2.4,4.8,1.95,6.5,2.25],'exploradora-5':[.4,2.65,7.2,.95,4.1,2.7,5.55,2.45],'exploradora-6':[2.2,1.35,8.8,2.45,4.55,2.5,6.25,2.7],
'capitao-comemorando':[3.3,1.25,8.5,2.75,4.3,2.6,5.95,2.8],'capitao-correndo':[3.1,2.3,9.5,2.05,6.2,2.8,7.7,3],'capitao-pulando':[2.4,1.25,8.3,2.5,4,2.6,5.65,2.85],'capitao-tropecando':[3.4,1.25,8.4,2.7,4.6,2.65,6.2,3.15],
'capita-comemorando':[3.4,1.75,8.5,3.2,4.1,3.3,5.75,3.5],'capita-correndo':[3.5,2.3,9.5,1.95,6.2,2.8,7.7,2.95],'capita-pulando':[2.8,1.4,7.7,2.35,3.95,2.45,5.45,2.7],'capita-tropecando':[3.3,1.45,8.3,2.75,4.5,2.9,6,3.15]};
const R={'capitao':[1.5,1.8,9.6,5,3.7,5.4,6.2,6],'capita':[1.5,1.8,9.6,5,3.7,5.4,6.2,6],
'explorador-3':[.3,1.9,9.7,4.2,2.5,6.6,5.1,7.3],'explorador-4':[.6,1.7,9.4,4.7,2.7,5.5,5,6.3],'explorador-5':[1,1.5,9.5,4.5,2.4,6.2,4.9,6.8],'explorador-6':[.4,2.4,9.7,4.8,3,5.6,5.8,6],
'exploradora-3':[1.5,2,8.8,3.7,2.7,5.9,5.1,6.9],'exploradora-4':[.5,2.4,9.6,4.3,3.2,5.4,5.4,6],'exploradora-5':[.4,5.6,9,2.3,5.1,6.8,7.8,5.8],'exploradora-6':[.3,2.6,9.6,4.3,3.6,5.3,6.1,6]};
const linha='#062c38';
function forma(c,cor,f){c.beginPath();f();c.fillStyle=cor;c.fill();c.stroke()}
/* desenhos na largura 1, com a aba em y=0 e a copa para cima */
const CHAPEU={
 1(c){forma(c,'#fdfdfd',()=>{c.moveTo(-.34,-.02);c.bezierCurveTo(-.46,-.34,-.24,-.47,0,-.47);c.bezierCurveTo(.24,-.47,.46,-.34,.34,-.02);c.closePath()});
  forma(c,'#1d4e89',()=>{c.moveTo(-.37,-.14);c.quadraticCurveTo(0,-.24,.37,-.14);c.lineTo(.36,.02);c.quadraticCurveTo(0,-.07,-.36,.02);c.closePath()});
  forma(c,'#0d2540',()=>{c.moveTo(-.52,0);c.quadraticCurveTo(0,-.13,.52,0);c.quadraticCurveTo(.3,.16,0,.15);c.quadraticCurveTo(-.3,.16,-.52,0);c.closePath()});
  forma(c,'#ffd23f',()=>{c.arc(0,-.15,.085,0,7)});c.fillStyle=linha;c.fillRect(-.012,-.2,.024,.1);c.fillRect(-.045,-.175,.09,.022)},
 2(c){forma(c,'#f2cd6b',()=>c.ellipse(0,0,.6,.15,0,0,7));
  forma(c,'#f8dc86',()=>{c.moveTo(-.33,0);c.bezierCurveTo(-.36,-.44,.36,-.44,.33,0);c.quadraticCurveTo(0,.08,-.33,0);c.closePath()});
  forma(c,'#d8412f',()=>{c.moveTo(-.33,-.11);c.quadraticCurveTo(0,-.06,.33,-.11);c.lineTo(.33,0);c.quadraticCurveTo(0,.07,-.33,0);c.closePath()})},
 4(c){forma(c,'#24243a',()=>c.ellipse(0,0,.56,.13,0,0,7));
  forma(c,'#2f2f4a',()=>{c.moveTo(-.3,0);c.lineTo(-.33,-.6);c.quadraticCurveTo(0,-.68,.33,-.6);c.lineTo(.3,0);c.quadraticCurveTo(0,.08,-.3,0);c.closePath()});
  forma(c,'#d8412f',()=>{c.moveTo(-.305,-.14);c.quadraticCurveTo(0,-.08,.305,-.14);c.lineTo(.3,0);c.quadraticCurveTo(0,.07,-.3,0);c.closePath()})},
 5(c){c.translate(0,-.24);forma(c,'#ffcb2e',()=>{c.moveTo(-.36,0);c.lineTo(-.4,-.38);c.lineTo(-.2,-.18);c.lineTo(0,-.46);c.lineTo(.2,-.18);c.lineTo(.4,-.38);c.lineTo(.36,0);c.quadraticCurveTo(0,.08,-.36,0);c.closePath()});
  [[-.2,'#3fa7ff'],[0,'#e0518c'],[.2,'#35bf8f']].forEach(([x,cor])=>forma(c,cor,()=>c.arc(x,-.07,.05,0,7)))}};
function oculos(c,x1,y1,x2,y2){const d=Math.hypot(x2-x1,y2-y1),r=d*.46;c.save();c.translate((x1+x2)/2,(y1+y2)/2);c.rotate(Math.atan2(y2-y1,x2-x1));
 c.lineWidth=d*.13;c.strokeStyle='#7a4a17';c.beginPath();c.moveTo(-d/2-r*1.9,-r*.35);c.lineTo(-d/2-r,0);c.moveTo(d/2+r,0);c.lineTo(d/2+r*1.9,-r*.35);c.moveTo(-d*.1,-r*.25);c.lineTo(d*.1,-r*.25);c.stroke();
 for(const x of[-d/2,d/2]){c.beginPath();c.arc(x,0,r,0,7);c.fillStyle='rgba(120,200,255,.16)';c.fill();c.lineWidth=d*.15;c.strokeStyle='#d99a2b';c.stroke();c.lineWidth=d*.06;c.strokeStyle='#fff';c.beginPath();c.arc(x,0,r*.6,3.6,4.5);c.stroke()}c.restore()}
const feitos={};
function gerar(src,nome,h,rosto){const chave=src+'#'+h;return feitos[chave]||(feitos[chave]=new Promise((ok,no)=>{const a=(rosto?R:P)[nome];if(!a)return ok(src);const im=new Image();
 im.onload=()=>{try{const k=rosto?2:1,W=im.naturalWidth*k,H=im.naturalHeight*k,topo=Math.round(H*(rosto?.28:.17)),cv=document.createElement('canvas');cv.width=rosto?W+topo:W;cv.height=H+topo;const ox=rosto?topo/2:0,c=cv.getContext('2d');c.drawImage(im,ox,topo,W,H);
  const X=v=>ox+v/10*W,Y=v=>topo+v/10*H,[lx,ly,rx,ry,e1x,e1y,e2x,e2y]=a;
  if(h===3)oculos(c,X(e1x),Y(e1y),X(e2x),Y(e2y));
  else if(CHAPEU[h]){const x1=X(lx),y1=Y(ly),x2=X(rx),y2=Y(ry),L=Math.hypot(x2-x1,y2-y1);c.save();c.translate((x1+x2)/2,(y1+y2)/2);c.rotate(Math.atan2(y2-y1,x2-x1));c.translate(0,-L*.045);c.scale(L*1.04,L*1.06);c.lineWidth=.022;c.lineJoin='round';c.strokeStyle=linha;CHAPEU[h](c);c.restore()}
  ok(cv.toDataURL('image/png'))}catch(e){no(e)}};im.onerror=no;im.src=src}).catch(()=>{delete feitos[chave];return src}))}
return{gerar}})();
