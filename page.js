const byId=id=>document.getElementById(id)
if(byId('accept'))byId('accept').onclick=()=>{
 document.querySelector('.guard').remove()
 byId('view').hidden=false
 byId('day').focus({preventScroll:true})
}
byId('burger').onclick=()=>byId('burger').setAttribute('aria-expanded',byId('menu').classList.toggle('open'))
for(const id of ['day','night'])byId(id).onclick=()=>location.href=id==='night'?'index.html?evening=1':'index.html'
document.querySelectorAll('[data-file]').forEach(button=>button.onclick=()=>{
 const img=byId('scene')
 img.src='images/'+button.dataset.file+'.webp'
 img.alt=button.textContent
 document.querySelectorAll('[data-file]').forEach(b=>b.setAttribute('aria-pressed',b===button))
 if(img.getBoundingClientRect().bottom<200)window.scrollTo(0,0)
})
