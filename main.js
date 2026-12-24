const $=s=>document.querySelector(s),header=$('header'),menu=$('header button'),rail=$('.rail'),track=$('.track'),special=$('.special')
function toggle(open){
 header.classList.toggle('open',open)
 menu.setAttribute('aria-expanded',open)
 menu.textContent=open?'Schließen ×':'Menü'
}
menu.onclick=()=>toggle(!header.classList.contains('open'))
header.addEventListener('click',e=>{if(e.target.closest('a'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
document.querySelectorAll('footer button').forEach(b=>b.onclick=()=>{
 $('dialog h3').textContent=b.textContent
 $('dialog').showModal()
})
$('.social a div').innerHTML=[2,6,0,4,3].map(i=>'<span><img loading="lazy" alt="" src="'+i+'.webp"></span>').join('')
$('.cta[href="#karte"]').onclick=()=>$('details').open=true
const motion=matchMedia('(prefers-reduced-motion:no-preference)')
let distance=0
function layout(){
 distance=motion.matches&&innerWidth>850&&innerHeight>740?track.offsetWidth-rail.clientWidth:0
 special.classList.toggle('pinned',distance>0)
 special.style.paddingBottom=distance?'0':''
 special.style.height=''
 if(distance)special.style.height=special.offsetHeight+distance+'px'
 update()
}
function update(){
 header.classList.toggle('solid',scrollY>45)
 const x=Math.min(distance,Math.max(0,innerHeight*.12+track.offsetHeight+distance-special.getBoundingClientRect().bottom))
 track.style.transform='translateX(-'+x+'px)'
 document.querySelectorAll('.photo .cover').forEach(img=>{
 const rect=img.parentNode.getBoundingClientRect()
 img.style.transform=motion.matches?'translateY('+Math.max(-8,Math.min(8,(innerHeight/2-rect.top-rect.height/2)/innerHeight*10))+'%)':''
 })
}
addEventListener('resize',layout)
addEventListener('scroll',update,{passive:true})
motion.onchange=layout
document.fonts.ready.then(layout)
layout()
if(motion.matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.remove('waiting');observer.unobserve(e.target)}
 }))
 document.querySelectorAll('.split article,figure,.photo article,.special h2,.social h2').forEach(el=>{
 el.classList.add('waiting');observer.observe(el)
 })
}
