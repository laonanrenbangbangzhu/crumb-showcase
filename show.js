'use strict';
const get=id=>document.getElementById(id);
const choices=Array.from(document.querySelectorAll('.choices button'));
const formats=Array.from(document.querySelectorAll('.formats button'));
const modes={poster:['竖版海报','1080 × 1440 px'],square:['方形海报','1080 × 1080 px'],photo:['原图','617 × 617 px']};
let index=0,mode='poster',start=null;
function change(n,format=mode){
  mode=format;
  index=(n+choices.length)%choices.length;
  choices.forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
  formats.forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
  const name=choices[index].querySelector('img').alt;
  const path='works/'+(index+1)+'-'+mode+'.webp';
  get('featured').src=path;
  get('featured').alt=name+' · '+modes[mode][0];
  get('current').textContent='0'+(index+1)+' / 04　'+name;
  get('size').textContent=modes[mode][1];
  if(get('zoom').open)showLarge();
}
choices.forEach((b,i)=>b.onclick=()=>change(i));
formats.forEach(b=>b.onclick=()=>change(index,b.dataset.mode));
get('prev').onclick=()=>change(index-1);
get('next').onclick=()=>change(index+1);
document.addEventListener('keydown',e=>{
  if(get('linkbox').open||e.altKey||e.metaKey||e.ctrlKey)return;
  if(e.key==='ArrowLeft')change(index-1);
  if(e.key==='ArrowRight')change(index+1);
});
function showLarge(){
  const large=get('zoom').querySelector('img');
  large.src=get('featured').src;
  large.alt=get('featured').alt;
  if(!get('zoom').open)get('zoom').showModal();
}
get('expand').onclick=showLarge;
get('zoom').onclick=()=>get('zoom').close();
get('featured').draggable=false;
for(const el of [get('expand'),get('zoom')]){
  el.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
  el.ontouchend=e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX;
    const dy=e.changedTouches[0].clientY-start.clientY;
    start=null;
    if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4){
      if(e.cancelable)e.preventDefault();
      change(index+(dx>0?-1:1));
    }
  };
}
get('share').onclick=async()=>{
  const url='https://laonanrenbangbangzhu.github.io/crumb-showcase/';
  try{
    if(navigator.share)return await navigator.share({title:document.title,url});
    await navigator.clipboard.writeText(url);
    get('status').hidden=false;
    setTimeout(()=>get('status').hidden=true,2400);
  }catch(error){
    if(error.name==='AbortError')return;
    const field=get('linkbox').querySelector('input');
    field.value=url;
    get('linkbox').showModal();
    field.select();
  }
};
get('linkbox').querySelector('button').onclick=()=>get('linkbox').close();
