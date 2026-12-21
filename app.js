const $ = id => document.getElementById(id)
const money = x => x.toLocaleString('ru-RU')+'\u00a0₽'
const src = file => 'images/'+file
const dayImages = ['pool.webp','2.webp','5.webp','10.webp','3.webp','4.webp','6.webp','7.webp','9.webp']
const nightImages = ['club.webp','bar.webp','casino.webp']
let dark=false, slide=0, frame=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const positions=[0,0]
async function photo(step=0){
  const files=dark?nightImages:dayImages
  slide=(slide+step+files.length)%files.length
  positions[Number(dark)]=slide
  const token=++frame
  const image=new Image()
  image.alt=''
  image.src=src(files[slide])
  const pad=i=>String(i).padStart(2,'0')
  $('counter').textContent=pad(slide+1)+'  /  '+pad(files.length)
  try { await image.decode() } catch {
    if(token===frame) $('counter').textContent='Кадр недоступен'
    return
  }
  if(token!==frame)return
  const sky=$('sky')
  const previous=[...sky.children]
  sky.append(image)
  image.className='on'
  if(previous.length&&!reduced.matches){
    const fade=image.animate([{opacity:0,transform:'scale(1.035)'},{opacity:1,transform:'scale(1)'}],
      {duration:step?480:820,easing:'cubic-bezier(.22,.6,.32,1)'})
    await fade.finished
  }
  previous.forEach(node=>node.remove())
}
$('prev').onclick=()=>photo(-1)
$('next').onclick=()=>photo(1)
$('burger').onclick=()=>$('burger').setAttribute('aria-expanded',$('menu').classList.toggle('open'))
$('menu').onclick=()=>{if($('menu').classList.contains('open'))$('burger').click()}
const info={
 sport:['На свежем воздухе','Террасы и спортплощадка','2.webp','Прогуляйтесь по террасам или позанимайтесь на открытой площадке у берега.','Входит в проживание и дневной визит.','visit'],
 stay:['Домики','16 коттеджей · до 6 гостей','cabin.webp','Две группы домов стоят по сторонам от аквапарка. В каждом коттедже 70 м². Начните утро с завтрака, а затем отправляйтесь к воде всей семьёй.','19 900 ₽ за ночь с завтраком и аквапарком. Лазертаг включён с 14 лет.','stay'],
 water:['Аквапарк','Горки, бассейны и сауны','pool.webp','Для малышей предусмотрены мелкие детские бассейны. Для взрослых — водные горки, бассейн с солёной водой, гидромассаж и сауны.','Посещение аквапарка входит в стоимость проживания.','visit'],
 coast:['Пляж','Шезлонги и спорт у моря','beach.webp','После бассейна спуститесь к песчаному берегу. У воды можно провести день на шезлонге или заглянуть на открытую тренировочную площадку. Изображение показывает комплекс со стороны берега.','Входит в проживание и дневной визит.','visit'],
 food:['Кафе у воды','Завтрак для гостей домиков','cafe.webp','Завтрак для каждого проживающего включён в стоимость дома. Загляните в кафе на обед или закажите ужин в домик.','Обед, ужин, доставка и напитки оплачиваются отдельно.','stay'],
 club:['Ночной клуб','Танцпол и караоке · 18+',nightImages[0],'Под склоном открывается другой мир. Начните вечер у бара, выходите на танцпол или соберите друзей в караоке. Вся территория клуба доступна с 18 лет.','Для проживающих вход и игровые автоматы включены. Вход для остальных — 2 000 ₽.','party'],
 bar:['Лаундж','Бар и VIP-зоны · 18+',nightImages[1],'Мягкая подсветка, низкие столики и отдельные места для компании рядом с баром.','Напитки и VIP-зоны оплачиваются отдельно.','party'],
 laser:['Лазертаг','Командная игра · 14+','laser.webp','Соберите команду и пройдите инструктаж перед игрой в лабиринте. Участвовать можно с 14 лет.','Входит в проживание. При дневном визите — 990 ₽ за игру с человека.','visit'],
 casino:['Казино','Игровые автоматы · 18+',nightImages[2],'Отдельный игровой зал в клубной части комплекса. Посещение только для совершеннолетних.','Для проживающих игровые автоматы включены. Ставки оплачиваются отдельно. На сайте ставок нет.','party']
}
function mode(n){
  const changing=n!==dark
  dark=n;slide=positions[Number(n)]
  if(changing&&!reduced.matches){
    $('copy').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:460,easing:'ease-out'})
  }
  renderSection(n)
  document.body.classList.toggle('dark',n)
  $('day').setAttribute('aria-pressed',!n)
  $('night').setAttribute('aria-pressed',n)
  $('copy').innerHTML=n?
   '<div class="tag">Aura Club · 18+</div><h1>Этажом ниже<br><i>начинается ночь.</i></h1><a href="#club">Открыть клуб <span>↗︎</span></a>':
   '<div class="tag">Семейный курорт · Приморье</div><h1>Дом у моря.<br><i>День у воды.</i></h1><a href="#explore">О курорте <span>↓</span></a>'
  photo()
  $('cards').innerHTML=(n?['club','casino','bar']:['stay','water','coast','food','laser','sport']).map(k=>{
    const [title,sub,file]=info[k]
    return '<button class="card" data-id="'+k+'"><img loading="lazy" alt="" src="'+src(file)+'"><strong>'+title+'</strong><small>'+sub+'</small></button>'
  }).join('')
}


function show(html){
 $('content').innerHTML=html
 if(!$('modal').open)$('modal').showModal()
 $('modal').scrollTop=0
 $('close').focus()
}
$('close').onclick=()=>$('modal').close()
function detail(k){
 const [title,sub,file,text,rate,kind]=info[k]
 show('<img src="'+src(file)+'" alt=""><h2 id="heading">'+title+'</h2><b>'+sub+'</b><p>'+text+'</p>'+rate+
 (k==='club'?'<p><a href="#casino">Казино ↗︎</a> · <a href="#bar">Лаундж ↗︎</a></p>':'')+
 '<button id="choose" class="cta">'+(kind==='party'?'Спланировать вечер':kind==='visit'?'Выбрать дневной визит':'Выбрать проживание')+'</button>')
 $('choose').onclick=()=>{
  $('modal').close()
  if(!dark) type.value=kind
  update();location.hash='top';$('start').focus({preventScroll:true})
 }
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a,button')
 if(!a)return
 const k=a.dataset.id||a.hash?.slice(1)
 if(Object.hasOwn(info,k)){e.preventDefault();detail(k)}
})
const places=[
 ['Домики',13,56,'Два ряда коттеджей по обе стороны от главного здания.','stay'],
 ['Аквапарк',56,76,'Бассейны и горки на нижних террасах у берега.','water'],
 ['Спорт',35,85,'Тренажёрная площадка рядом с бассейном.','sport'],
 ['Парковка',47,8,'Главный въезд и стоянка над комплексом. Парковка входит в проживание.'],
 ['Пляж',24,91,'Береговая зона у нижнего края склона.','coast']
]
function place(idx){
 document.querySelectorAll('#map [data-i]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.i)===idx))
 const [name,,,text,k]=places[idx]
 $('place').innerHTML='<b>'+name+'.</b> '+text+(k?' <a href="#'+k+'"><u>Подробнее ↗︎</u></a>':'')
}
for(const id of ['pins','places']){
 $(id).innerHTML=places.map(([name,x,y],i)=>'<button data-i="'+i+'" aria-label="'+name+'" style="left:'+x+'%;top:'+y+'%">'+(i+1)+(id==='pins'?'':' · '+name)+'</button>').join('')
 $(id).onclick=e=>{if(e.target.dataset.i)place(+e.target.dataset.i)}
}
place(0)
const iso=date=>[date.getFullYear(),date.getMonth()+1,date.getDate()].map(x=>String(x).padStart(2,'0')).join('-')
function plus(value,n){
 const d=new Date(value+'T12:00:00'); d.setDate(d.getDate()+n);return iso(d)
}
const start=$('start'),end=$('end'),type=$('type')
start.min=iso(new Date());start.value=plus(start.min,1);end.value=plus(start.value,2)
let adults=2,kids=0,teens=0
function update(){
 $('leave').hidden=type.value!=='stay'
 $('dateText').textContent=type.value==='stay'?'Заезд':'Дата визита'
 $('count').textContent=adults+' взр.'+(dark?' · 18+':' · '+(kids+teens)+' дет.')
 if(start.value)end.min=plus(start.value,1)
}
start.onchange=()=>{update();if(end.value<end.min)end.value=end.min}
type.onchange=update
function numberField(id,label,value,max,min=0){
 return '<label class="line">'+label+'<input type="number" required id="'+id+'" min="'+min+'" max="'+max+'" value="'+value+'"></label>'
}
$('guests').onclick=()=>{
 show('<h2 id="heading">'+(dark?'Гости клуба':'Кто едет?')+'</h2><form id="group">'+numberField('adults','Взрослые',adults,dark?200:96,1)+
 (dark?'<p>Вход с 18 лет.</p>':numberField('teens','Подростки 14–17 лет',teens,95)+numberField('kids','Дети до 14 лет',kids,95))+
 '<button class="cta">Готово</button></form>')
 $('group').onsubmit=e=>{
   e.preventDefault()
   adults=+$('adults').value
   if(!dark){kids=+$('kids').value;teens=+$('teens').value}
   update();$('modal').close()
 }
}
$('pricePlan').onclick=()=>{location.hash='top';type.focus({preventScroll:true})}
$('plan').onclick=()=>{
 const stay=type.value==='stay', pass=type.value==='pass'
 if(!start.reportValidity()||(stay&&!end.reportValidity()))return
 const nights=(end.valueAsNumber-start.valueAsNumber)/86400000
 const houses=Math.ceil((adults+kids+teens)/6)
 if(stay&&houses>16){show('<h2 id="heading">Недостаточно мест</h2>В 16 домиках можно разместить до 96 гостей. Уменьшите число гостей.');return}
 const date=i=>i.value.split('-').reverse().join('.')
 const base=dark?(pass?0:adults*2000):stay?houses*nights*19900:2990*adults+1490*(teens+kids)
 const label=dark?(pass?'Вход включён':'Вход 18+'):stay?houses+' дом. × '+nights+' ноч. × 19 900 ₽':'Дневной визит'
 const row=(t,v)=>'<div class="line">'+t+'<b>'+money(v)+'</b></div>'
 const included=dark?(pass?'Для проживающих вход и игровые автоматы включены.':'Вход — 2 000 ₽ с человека.'):stay?'Включены завтраки, аквапарк, пляж, сауны, спортплощадки и парковка.':'Аквапарк, пляж и спортплощадки включены.'
 const extras=dark?'Бар, ставки в казино и VIP-зоны оплачиваются отдельно.':stay?'Обед, ужин и доставка оплачиваются отдельно.':'Питание оплачивается отдельно.'
 show('<div class="tag">'+$('brand').textContent+'</div><h2 id="heading">'+(dark?'План вечера':'План поездки')+'</h2>'+date(start)+(stay?' — '+date(end):'')+' · '+$('count').textContent+
 row(label,base)+'<p>'+included+'</p><form id="calc">'+
 (dark?'':numberField('players',stay?'Лазертаг 14+ · включён':'Лазертаг 14+ · 990 ₽ с игрока',0,adults+teens))+
 '<div id="sum" aria-live="polite"></div><small>'+extras+' Это расчёт стоимости, не билет.</small><button class="cta">Печать / Сохранить PDF</button></form>')
 const players=$('players')
 function total(){
   const game=players&&!stay?990*Number(players.value):0
   $('sum').innerHTML=players&&!players.validity.valid?'Укажите целое число от 0 до '+(adults+teens)+'.':(game?row('Лазертаг',game):'')+row('Итого',base+game)
 }
 $('calc').oninput=total
 $('calc').onsubmit=e=>{e.preventDefault();window.print()}
 total()
}
$('night').onclick=()=>{if(!dark)mode(true)}
$('day').onclick=()=>{if(dark)mode(false)}

$('original').onclick=()=>{
 const original=$('original').getAttribute('aria-pressed')!=='true'
 $('original').setAttribute('aria-pressed',original)
 $('original').textContent=original?'Вернуться к карте курорта':'Показать исходный генплан'
 $('aerial').src=src(original?'map.jpg':'plan.webp')
 $('pins').hidden=original
 $('places').hidden=original
 $('place').hidden=original
}

const menus=[$('menu').innerHTML,'<a href="#club">Танцпол</a><a href="#casino">Казино</a><a href="#bar">Лаундж</a><a href="#rates">Цены</a>']
const options=[type.innerHTML,'<option value="party">Обычный вход</option><option value="pass">Я проживаю в Aura</option>']
const visits=[{},{}]
let active
function renderSection(n){
 if(active!==undefined)visits[active]={adults,start:start.value,end:end.value,type:type.value}
 active=Number(n)
 const saved=visits[active]
 type.innerHTML=options[active]
 if(saved.type)type.value=saved.type
 adults=saved.adults??2
 start.value=saved.start??plus(start.min,1)
 end.value=saved.end??plus(start.min,3)
 update()
 $('menu').innerHTML=menus[active]
 $('format').textContent=n?'Тип входа':'Формат отдыха'
 $('map').hidden=n
 $('dayRates').hidden=n
 $('nightRates').hidden=!n
 $('brand').textContent=n?'AURA CLUB':'AURA RESORT'
 document.title=n?'Aura Club — ночной клуб 18+':'Aura Resort — семейный курорт в Приморье'
 document.querySelector('.logo small').textContent=n?'CLUB':'RESORT'
 document.querySelector('.logo').setAttribute('aria-label',$('brand').textContent)
 document.querySelector('#explore .tag').textContent=n?'Aura Club · 18+':'Территория курорта'
 document.querySelector('#explore h2').textContent=n?'Вечер в клубе':'Отдых в своём ритме'
 document.querySelector('#rates .tag').textContent=n?'Планирование вечера':'Планирование поездки'
 document.querySelector('#rates h2').textContent=n?'Вход и развлечения':'Стоимость отдыха'
 $('pricePlan').textContent=n?'Спланировать вечер ↗︎':'Спланировать поездку ↗︎'
}
mode(false)
