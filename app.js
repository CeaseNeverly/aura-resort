const $ = id => document.getElementById(id)
const money = x => x.toLocaleString('ru-RU')+' ₽'
const src = file => 'images/'+file
const dayImages = ['pool.webp','8.jpg','2.jpg','5.jpg','10.jpg','3.jpg','4.jpg','6.jpg','7.jpg','9.jpg']
const nightImages = ['Клуб.png','Лундж зона.png','Лазер таг.png','Казино+игровые автоматы.png']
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
 stay:['Домики','16 коттеджей · до 6 гостей','cabin.webp','Две группы домов стоят по сторонам от аквапарка. В каждом коттедже 70 м². Начните утро с завтрака, а затем отправляйтесь к воде всей семьёй.','19 900 ₽ за ночь с завтраком и аквапарком. Для взрослых также включены клуб, игровые автоматы и лазертаг.','stay'],
 water:['Аквапарк','Горки, бассейны и сауны','pool.webp','Для малышей предусмотрены мелкие детские бассейны. Для взрослых — водные горки, бассейн с солёной водой, гидромассаж и сауны.','Включён в проживание. Дневной вход от 1 490 ₽.','visit'],
 coast:['Пляж','Шезлонги и спорт у моря','beach.webp','После бассейна спуститесь к песчаному берегу. У воды можно провести день на шезлонге или заглянуть на открытую тренировочную площадку. Изображение показывает комплекс со стороны берега.','Входит в проживание и дневной визит.','visit'],
 food:['Кафе у воды','Завтрак для гостей домиков','cafe.webp','Завтрак для каждого проживающего включён в стоимость дома. Загляните в кафе на обед или закажите ужин в домик.','Обед, ужин, доставка и напитки в баре оплачиваются отдельно.','stay'],
 club:['Ночной клуб','Танцпол и караоке · 18+',nightImages[0],'Под склоном открывается другой мир. Начните вечер у бара, выходите на танцпол или соберите друзей в караоке. Вся территория клуба доступна с 18 лет.','Для проживающих включены вход, игровые автоматы и лазертаг. Вход для остальных — 2 000 ₽.','party'],
 bar:['Лаундж','Бар и VIP-зоны · 18+',nightImages[1],'Мягкая подсветка, низкие столики и отдельные места для компании рядом с баром.','Напитки и VIP-зоны оплачиваются отдельно.','party'],
 laser:['Лазертаг','Неоновая арена · 18+',nightImages[2],'Разделитесь на команды и найдите соперников в лабиринте за светящимися перегородками. Перед игрой — инструктаж.','Входит в проживание. Для остальных — 990 ₽ за игру с человека дополнительно к входу в клуб.','party'],
 casino:['Казино','Игровые автоматы · 18+',nightImages[3],'Отдельный игровой зал в клубной части комплекса. Посещение только для совершеннолетних.','Игровые автоматы включены в проживание. Ставки оплачиваются отдельно. На сайте ставок нет.','party']
}
function mode(n){
  const changing=n!==dark
  dark=n;slide=positions[Number(n)]
  if(changing&&!reduced.matches){
    $('copy').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:460,easing:'ease-out'})
  }
  document.body.classList.toggle('dark',n)
  $('day').setAttribute('aria-pressed',!n)
  $('night').setAttribute('aria-pressed',n)
  $('copy').innerHTML=n?
   '<div class="tag">Aura Club · 18+</div><h1>Этажом ниже<br><i>начинается ночь.</i></h1><a href="#club">Открыть клуб <span>↗</span></a>':
   '<div class="tag">Семейный курорт · Приморье</div><h1>День у воды.<br><i>Ночь под склоном.</i></h1><a href="#explore">О курорте <span>↓</span></a>'
  photo()
  $('cards').innerHTML=(n?['club','casino','laser','bar','water','stay']:['stay','water','club','coast','food','laser']).map(k=>{
    const [title,sub,file]=info[k]
    return '<button class="card" data-id="'+k+'"><img loading="lazy" alt="" src="'+src(file)+'"><strong>'+title+'</strong><small>'+sub+'</small></button>'
  }).join('')
}


mode(false)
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
 (k==='club'?'<p><a href="#casino">Казино ↗</a> · <a href="#bar">Лаундж ↗</a> · <a href="#laser">Лазертаг ↗</a></p>':'')+
 '<button id="choose" class="cta">'+(kind==='party'?'Перейти к ночному клубу':kind==='visit'?'Выбрать дневной визит':'Выбрать проживание')+'</button>')
 $('choose').onclick=()=>{
  $('modal').close();mode(kind==='party')
  $('type').value=kind;update();location.hash='top';$('start').focus({preventScroll:true})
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
 ['Клуб 18+',54,40,'Подземная часть комплекса с баром, казино и лазертагом.','club'],
 ['Парковка',47,8,'Главный въезд и стоянка над комплексом. Парковка входит в проживание.'],
 ['Пляж',24,91,'Береговая зона у нижнего края склона.','coast']
]
function place(idx){
 document.querySelectorAll('#map button').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.i)===idx))
 const [name,,,text,k]=places[idx]
 $('place').innerHTML='<b>'+name+'.</b> '+text+(k?' <a href="#'+k+'"><u>Подробнее ↗</u></a>':'')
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
let adults=2,kids=0
function update(){
 $('leave').hidden=type.value!=='stay'
 $('dateText').textContent=type.value==='stay'?'Заезд':'Дата визита'
 $('count').textContent=adults+' взр.'+(type.value==='party'?' · 18+':' · '+kids+' дет.')
 if(start.value)end.min=plus(start.value,1)
}
start.onchange=()=>{update();if(end.value<end.min)end.value=end.min}
type.onchange=update;update()
$('guests').onclick=()=>{
 show('<h2 id="heading">Кто едет?</h2><form id="group"><label class="line">Взрослые<input type="number" id="adults" min="1" max="96" required value="'+adults+'"></label>'+
 (type.value==='party'?'<p>В клуб допускаются только взрослые с 18 лет.</p>':'<label class="line">Дети до 18 лет<input type="number" id="kids" min="0" max="95" required value="'+kids+'"></label>')+
 '<button class="cta">Готово</button></form>')
 $('group').onsubmit=e=>{e.preventDefault();adults=+$('adults').value;if($('kids'))kids=+$('kids').value;update();$('modal').close()}
}
$('pricePlan').onclick=()=>{location.hash='top';type.focus({preventScroll:true})}
$('plan').onclick=()=>{
 const stay=type.value==='stay',party=type.value==='party'
 if(!start.reportValidity()||(stay&&!end.reportValidity()))return
 const nights=(end.valueAsNumber-start.valueAsNumber)/86400000
 const houses=Math.ceil((adults+kids)/6)
 if(stay&&houses>16){show('<h2 id="heading">Недостаточно мест</h2>В 16 домиках можно разместить до 96 гостей. Уменьшите число гостей.');return}
 const date=i=>i.value.split('-').reverse().join('.')
 const base=stay?houses*nights*19900:party?adults*2000:2990*adults+1490*kids
 const label=stay?houses+' дом. × '+nights+' ноч. × 19 900 ₽':party?'Вход в клуб 18+':'Дневной визит'
 const row=(t,v)=>'<div class="line">'+t+'<b>'+money(v)+'</b></div>'
 const field=(id,text)=>'<label class="line">'+text+'<input type="number" required id="'+id+'" min="0" max="'+adults+'" value="0"></label>'
 show('<div class="tag">Aura Resort</div><h2 id="heading">План поездки</h2>'+date(start)+(stay?' — '+date(end):'')+' · '+$('count').textContent+
 '<p>'+row(label,base)+(stay?'Включены завтраки, аквапарк, пляж, сауны, спортплощадки и парковка. Для взрослых — клуб, игровые автоматы и лазертаг.':party?'Вход только для взрослых.':'Аквапарк, пляж и спортплощадки включены.')+'</p>'+
 '<form id="calc">'+(party?'':field('clubbers','Клуб 18+ · '+(stay?'включён':'2 000 ₽ с гостя')))+field('players',stay?'Лазертаг · включён':'Лазертаг · 990 ₽ с игрока')+
 '<div id="sum" aria-live="polite"></div><small>Питание сверх тарифа, бар, ставки в казино и VIP-зоны оплачиваются отдельно. Расчёт предварительный. Учебный проект без бронирования.</small><button class="cta">Печать / Сохранить PDF</button></form>')
 const players=$('players'),club=$('clubbers')
 function total(){
   if(club&&players.validity.valid&&+players.value>+club.value)club.value=players.value
   const ok=players.validity.valid&&(!club||club.validity.valid)
   const extra=party||stay?0:2000*Number(club.value)
   const game=stay?0:990*Number(players.value)
   $('sum').innerHTML=ok?(extra?row('Вход в клуб',extra):'')+(game?row('Лазертаг',game):'')+row('Итого',base+extra+game):'Укажите целое число от 0 до '+adults+'.'
 }
 $('calc').oninput=e=>{if(e.target===club&&+club.value<+players.value)players.value=club.value;total()}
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
