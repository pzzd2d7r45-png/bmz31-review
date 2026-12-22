const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],items=all('.grid a')
let n=0
all('.controls button').forEach((b,i)=>b.onclick=()=>{
 n=(n+(i?1:2))%3
 const a=items[n]
 const pic=q('#machine')
 pic.src=['m4.webp','slide-k.svg','slide-uragan.svg'][n]
 all('.spec b').forEach((el,k)=>el.textContent=(n===1?['16 м','4–5 м']:['20 м','5–6 м'])[k])
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 pic.getAnimations().forEach(x=>x.cancel())
 pic.animate([{opacity:0,transform:'translateX('+(i?12:-12)+'%) scale(.94)'},{opacity:1,transform:'none'}],{duration:620,easing:'cubic-bezier(.15,.7,.2,1)'})
 }
 q('#machine').alt=a.firstChild.alt
 q('#model').href=a.href
 q('#model').firstChild.nodeValue=a.firstChild.alt+' '
 q('#count').textContent='0'+(n+1)
 q('.controls i').style.setProperty('--progress',(n+1)*100/3+'%')
})
all('.filters button').forEach((b,i)=>b.onclick=()=>{
 all('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b))
 items.forEach((a,j)=>a.hidden=i!==0 && [1,1,1,1,2,2,2,3,4,5][j]!==i)
})
q('#menu').onclick=()=>q('#menu').setAttribute('aria-expanded',q('nav').classList.toggle('open'))
q('nav').onclick=()=>{if(q('nav.open'))q('#menu').click()}
all('a[href$=".jpg"],a[href$=".webp"],a.focuspic,a.parts-photo').forEach(a=>a.onclick=e=>{
 e.preventDefault()
 q('dialog img').src=a.href
 q('dialog img').alt=a.textContent||a.querySelector('img').alt
 q('dialog').showModal()
})
const zoom=q('#zoom'),request=q('#request')
all('[data-product]').forEach(a=>a.onclick=e=>{
 e.preventDefault()
 const panel=q(a.hash)
 panel.showModal()
 panel.scrollTop=0
})
all('.thumbs button').forEach(b=>b.onclick=()=>{
 const g=b.closest('.gallery'),a=g.querySelector('a'),img=b.firstChild
 g.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===b))
 a.href=a.firstChild.src=img.src
 a.firstChild.alt=img.alt
})
all('dialog').forEach(d=>{
 d.addEventListener('click',e=>{
 if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})
})
const fields=all('#letter input')
all('[data-call],[data-order]').forEach(b=>b.onclick=()=>{
 const call=b.hasAttribute('data-call')
 q('#reqtitle').textContent=call?'Заказать звонок':'Заказать технику'
 fields.slice(2).forEach(f=>f.disabled=f.parentElement.hidden=call)
 fields[3].value=b.dataset.order||''
 request.showModal()
})
q('#letter').onsubmit=e=>{
 e.preventDefault()
 const body=fields.filter(f=>!f.disabled&&f.value).map(f=>f.parentElement.textContent+' — '+f.value).join('\n')
 location.href='mailto:belmz31@mail.ru?subject='+encodeURIComponent(q('#reqtitle').textContent)+'&body='+encodeURIComponent(body)
}
const up=q('#returnTop')
const avoid=all('main button,main a,.grid strong,main summary,footer a,footer button')
function placeUp(){
 up.hidden=scrollY<Math.min(520,innerHeight*.65)
 if(up.hidden||q('dialog[open]'))return
 up.style.transform=''
 const box=up.getBoundingClientRect()
 const zones=avoid.map(el=>el.getBoundingClientRect()).filter(r=>r.right>box.left-6&&r.top<box.bottom+6&&r.bottom>box.top-160&&r.height<160)
 let y=box.top
 for(const r of zones.sort((a,b)=>b.bottom-a.bottom)){
  if(r.bottom>y-6&&r.top<y+box.height+6)y=r.top-box.height-8
 }
 up.style.transform='translateY('+Math.max(-180,y-box.top)+'px)'
}
addEventListener('scroll',placeUp,{passive:true})
addEventListener('resize',placeUp)
all('dialog').forEach(d=>d.addEventListener('close',placeUp))
up.onclick=()=>{
 q('header .logo').focus({preventScroll:true})
 scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
placeUp()

const volume=()=>{const [a,r]=all('#calc input'),v=a.valueAsNumber*r.valueAsNumber;q('#calc output').textContent=a.validity.valid&&r.validity.valid&&Number.isFinite(v)?v.toLocaleString('ru-RU',{maximumFractionDigits:2})+' л':'Укажите площадь и норму 200–1000 л/га'}
all('#calc input').forEach(el=>el.oninput=volume)
