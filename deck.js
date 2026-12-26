(()=>{const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const st=$('#stage'),S=$$('.s'),ov=$('#ov'),md=$('#md'),lb=$('#lb0');let i=-1,ret=null,t,pre;
const fit=()=>{const k=Math.min(innerWidth/1920,innerHeight/1080);st.style.transform=`scale(${k}) translate(-50%,-50%)`};addEventListener('resize',fit);fit();
const load=s=>s&&$$('[data-src]',s).forEach(e=>{e.decoding='async';e.src=e.dataset.src;e.removeAttribute('data-src');if(e.decode)e.decode().catch(()=>{})});
// poradie animácií: najprv nadpis, potom obsah zhora dole
S.forEach(s=>{let d=.12;$$('.a-bl,.a-up,.a-im,.a-box,.a-pop',s).forEach(e=>{if(e.closest('h2')||e.matches('.a-bl')){e.style.setProperty('--d',d+'s');d+=.1}else{e.style.setProperty('--d',d+'s');d+=e.matches('.a-im,.a-box')?.09:.045}if(d>.9)d=.9})});
const count=s=>$$('[data-count]',s).forEach(e=>{const n=+e.dataset.count,f=v=>String(v).replace(/\B(?=(\d{3})+$)/g,'\u00a0'),t0=performance.now()+300;const r=n0=>{const p=Math.min(1,Math.max(0,(n0-t0)/1200));e.textContent=f(Math.round(n*(1-Math.pow(1-p,4))));if(p<1&&s.classList.contains('on'))requestAnimationFrame(r);else e.textContent=f(n)};requestAnimationFrame(r)});
const mute=v=>{v.muted=true;const b=v.parentNode.querySelector('.snd');b.textContent='Pustiť so zvukom'};
const M=+document.body.dataset.main;function go(n,h=true){n=Math.max(0,Math.min(S.length-1,n));if(n===i)return;const o=S[i],s=S[n];S.forEach(x=>x.classList.remove('out','back'));if(o){o.classList.remove('on');o.classList.add('out');const v=$('video',o);if(v){v.pause();mute(v)}setTimeout(()=>o.classList.remove('out'),520)}
load(S[n]);clearTimeout(pre);pre=setTimeout(()=>[n+1,n+2,n-1].forEach(k=>load(S[k])),650);if(n<i)s.classList.add('back');s.classList.add('on');i=n;$('#ovb').innerHTML=n<M?`<span id="no">${n+1}</span> z ${M}`:'Záloha';const v=$('video',s);if(v){load(v.parentNode);v.currentTime=0;v.play().catch(()=>{})}count(s);if(h)history.replaceState(0,'','#'+(n+1))}
const nx=()=>{if(i!==M-1)go(i+1)},pv=()=>go(i===M?M-1:i-1);const ui=()=>{document.body.classList.add('ui');clearTimeout(t);t=setTimeout(()=>{if(!$('#nav').matches(':hover'))document.body.classList.remove('ui')},2600)};['pointermove','pointerdown','keydown'].forEach(e=>addEventListener(e,ui));ui();
const open=(d,f)=>{ret=document.activeElement;d.hidden=false;(f||$('.x',d)).focus()},close=()=>{[ov,md,lb].forEach(d=>d.hidden=true);$('#mc').innerHTML='';ret&&ret.focus({preventScroll:true});ret=null},any=()=>[ov,md,lb].some(d=>!d.hidden);
const boxes=()=>{$('#lb').innerHTML='';$('#lt').value.split('\n').slice(0,4).forEach(l=>{if(!l.trim())return;const b=document.createElement('b');b.textContent=l;$('#lb').append(b)})};
let zl=[],zi=0;const zoom=k=>{zi=(k+zl.length)%zl.length;$('img',lb).src='img/'+zl[zi]+'.jpg'};
const fitT=()=>{const x=$('.try');x.style.fontSize='';const w=x.scrollWidth;if(w>x.clientWidth+1)x.style.fontSize=Math.max(90,Math.floor(288*x.clientWidth/w*.985))+'px';x.scrollLeft=0};
document.addEventListener('input',e=>{if(e.target.matches('.try'))fitT();else if(e.target.id==='lt')boxes();else if(e.target.closest('.cmp'))e.target.parentNode.style.setProperty('--p',e.target.value+'%')});
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
if(q('[data-close]')||e.target===md||q('#lb0'))return close();
if(b=q('[data-go]')){close();return go(b.dataset.go-1)}
if(b=q('[data-m]')){e.preventDefault();$('#mc').append($('#m-'+b.dataset.m).content.cloneNode(true));open(md);if($('#lt'))boxes();return}
if(b=q('[data-zoom]')){zl=$$('[data-zoom]',S[i]).map(x=>x.dataset.zoom);zoom(zl.indexOf(b.dataset.zoom));return open(lb)}
if(b=q('[data-swap]')){const g=$('.big img',S[i]),n=b.dataset.swap;$$('[data-swap]',S[i]).forEach(x=>x.classList.toggle('sel',!!n&&x===b));g.hidden=!n;if(n)g.src='img/'+n+'.jpg';return}
if(b=q('[data-f]')){$$('[data-f]').forEach(x=>x.classList.toggle('on',x===b));$('#fx').className=b.dataset.f==='b'?'sat':'';return}
if(b=q('[data-st]')){$$('[data-st]').forEach(x=>x.classList.toggle('on',x===b));$('.try').classList.toggle('nz',b.dataset.st==='n');fitT();return}
if(b=q('[data-g]')){$$('[data-g]').forEach(x=>x.classList.toggle('on',x===b));$('#op').classList.toggle('gr',b.dataset.g==='1');return}
if(q('.vid')){const v=$('video',S[i]),s=$('.snd',S[i]);if(v.muted){v.muted=false;v.currentTime=0;v.play();s.textContent='Vypnúť zvuk'}else mute(v);return}
if(q('#pv'))return pv();if(q('#nx'))return nx();
if(b=q('[data-flt]')){const w=$('.wall',S[i]),on=!b.classList.contains('on');$$('[data-flt]').forEach(x=>x.classList.toggle('on',on&&x===b));w.dataset.f=on?b.dataset.flt:'';return}
if(b=q('[data-wall]')){const g=$('.wall img',S[i]),o=g.src.includes('nove');g.src=o?g.src.replace('nove_15','stare12'):g.src.replace('stare12','nove_15');b.textContent=o?'Ukáž nové':'Ukáž staré';return}
if(b=q('[data-grid]')){const o=$('.gw',S[i]).classList.toggle('off');b.textContent=o?'Zapni safe zone':'Vypni safe zone';return}
if(q('#ovb')){$$('[data-go]').forEach(x=>x.classList.toggle('cur',+x.dataset.go===i+1));open(ov);const c=$('.cur',ov);c&&c.scrollIntoView({block:'center'});return}
if(q('#fs'))return document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();
if(q('a,button,input,textarea,.cmp')||any())return;(e.clientX<innerWidth*.2?pv:nx)()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&any())return close();if(!lb.hidden){if(e.key==='ArrowRight')zoom(zi+1);if(e.key==='ArrowLeft')zoom(zi-1);return}if(any()||e.target.matches('input,textarea'))return;
const k=e.key;if(['ArrowRight','ArrowDown','PageDown'].includes(k)||(k===' '&&!e.target.matches('button,a'))){e.preventDefault();nx()}else if(['ArrowLeft','ArrowUp','PageUp'].includes(k)){e.preventDefault();pv()}else if(k==='Home')go(0);else if(k==='End')go(M-1);else if(k==='f')$('#fs').click();else if(k==='o')$('#ovb').click()});
let x0=null;addEventListener('touchstart',e=>{x0=e.target.closest('.cmp')?null:e.touches[0].clientX},{passive:true});addEventListener('touchend',e=>{if(x0===null||any())return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>60)(d<0?nx:pv)();x0=null});
addEventListener('hashchange',()=>go((parseInt(location.hash.slice(1))||1)-1,false));
document.fonts.ready.then(()=>go((parseInt(location.hash.slice(1))||1)-1,false))})();
