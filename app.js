const $=s=>document.querySelector(s), all=s=>document.querySelectorAll(s);
const films=[...all('.work')], total=films.length+1;
const cta=$('.cta'),homeTitle=$('h1').innerHTML,homeSummary=$('#summary').innerHTML;
const twoDigits=n=>String(n).padStart(2,'0');
$('#total').textContent=twoDigits(total);
$('.controls').style.setProperty('--progress',100/total+'%');
films.forEach(f=>{
 const scene=document.createElement('div');
 scene.className='scene';
 scene.dataset.image=f.dataset.image;
 scene.style.backgroundImage='url("'+f.dataset.image+'")';
 $('#top').insertBefore(scene,$('header'));
 const img=f.querySelector('img');
 function fallback(){
  img.onerror=null;
  img.src=f.dataset.image;
 }
 img.onerror=fallback;
 if(img.complete && img.naturalWidth<=120)fallback();
});
let slide=0;
function show(n){
 slide=(n+total)%total;
 const f=films[slide-1];
 all('.scene').forEach((el,i)=>el.classList.toggle('active',slide===i));
 $('#number').textContent=twoDigits(slide+1);
 $('.controls').style.setProperty('--progress',(slide+1)*100/total+'%');
 $('#label').textContent=f?'Short Film  /  '+twoDigits(slide):'Creative Studio';
 $('h1').innerHTML=f?f.querySelector('h3').textContent:homeTitle;
 $('h1').classList.toggle('long',!!f && $('h1').textContent.length>=7);
 $('#summary').innerHTML=f?f.dataset.summary:homeSummary;
 cta.href=f?f.href:'#works';
 cta.target=f?'_blank':'_self';
 cta.rel='noopener';
 $('.cta span').textContent=f?'YouTubeで見る':'作品を見る';
}
all('.controls button').forEach((b,i)=>b.onclick=()=>show(slide+(i?1:-1)));
let start;
$('#top').addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
$('#top').addEventListener('touchend',e=>{let p=e.changedTouches[0],dx=p.clientX-start.clientX;if(Math.abs(dx)>Math.max(60,Math.abs(p.clientY-start.clientY)*2))show(slide-Math.sign(dx))});
const menu=$('#menu'),nav=$('nav');
function toggle(on){nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',on);menu.textContent=on?'Close':'Menu'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(e.target!==menu)toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
