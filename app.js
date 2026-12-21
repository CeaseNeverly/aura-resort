const $ = id => document.getElementById(id)
const money = x => x.toLocaleString('ru-RU')+'\u00a0₽'
const src = file => 'images/'+file
const dayImages = ['pool.webp','2.webp','5.webp','10.webp','3.webp','4.webp','6.webp','7.webp','9.webp']
const nightImages = ['club.webp','bar.webp','laser.webp','noir.webp']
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
 club:['Aura Club','Музыка · Танцы · Вечеринки','club.webp','Встречайтесь с друзьями у сцены и танцуйте под вечерний DJ-сет.','Танцпол и музыкальная программа входят в проживание. Пропуск на шоу не требуется.','party'],
 lounge:['Aura Lounge','Караоке · Бар · Игровая зона','bar.webp','В игровой зоне — автоматы без денежных ставок и лазертаг с 14 лет. Оба развлечения включены в проживание.','Караоке-комната — 1 500 ₽ за час на компанию. Бар доступен с 18 лет, напитки оплачиваются по меню.','party'],
 noir:['Aura Noir','Вечернее шоу · 18+','noir.webp','Камерное стриптиз-шоу в отдельном зале клуба. В программе есть номера с обнажением.','Пропуск от 1 200 ₽ за вечер с человека. VIP включает отдельный столик. Приватные танцы оплачиваются отдельно.<p class="warning">Оплата не даёт права на прикосновения. Любой физический контакт возможен только с явного согласия артиста.</p>','party'],
 laser:['Лазертаг','Командная игра · 14+','laser.webp','Соберите команду и пройдите инструктаж перед игрой в лабиринте. Участвовать можно с 14 лет.','Входит в проживание. При дневном визите — 990 ₽ за игру с человека.','visit'],
 casino:['Aura Casino','Рулетка · Покер · Блэкджек','casino.webp','Отдельный зал с игровыми столами и денежными автоматами. Для постояльцев от 18 лет вход свободный, клубный билет не нужен.','<p class="warning">18+ · Игра на реальные деньги. Возможна потеря всей ставки и развитие зависимости. На сайте ставки не принимаются.</p>','party']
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
   '<div class="tag">Только для постояльцев</div><h1>Ваш вечер<br><i>в Aura</i></h1><a href="#explore">Выбрать формат <span>↗︎</span></a>':
   '<div class="tag">Семейный курорт · Приморье</div><h1>Дом у моря.<br><i>День у воды.</i></h1><a href="#explore">О курорте <span>↓</span></a>'
  photo()
  $('cards').innerHTML=(n?zones:['stay','water','coast','food','laser','sport']).map(k=>{
    const [title,sub,file]=info[k]
    return '<button class="card" data-id="'+k+'"><img loading="lazy" alt="" src="'+src(file)+'"><strong>'+title+'</strong><small>'+sub+'</small>'+(n?'<span class="badge">'+badges[k]+'</span>':'')+'</button>'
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
 let [title,sub,file,text,rate,kind]=info[k]
 if(dark&&k==='laser')rate='Игра включена в проживание. Возраст участников — от 14 лет.'
 show('<img src="'+src(file)+'" alt=""><h2 id="heading">'+title+'</h2><b>'+sub+'</b><p>'+text+'</p>'+rate+
 (k==='lounge'?'<p><button id="arena">Лазертаг 14+ ↗︎</button> · <button id="drinks">Бар 18+ ↗︎</button></p>':'')+
 '<button id="choose" class="cta">'+(dark?(['casino','club','laser'].includes(k)?'Понятно':'Рассчитать стоимость'):kind==='visit'?'Выбрать дневной визит':'Выбрать проживание')+'</button>')
 if(k==='lounge'){
   $('arena').onclick=()=>detail('laser')
   $('drinks').onclick=()=>ageGate('bar',()=>show('<h2 id="heading">Бар · 18+</h2><p>Коктейли и напитки для совершеннолетних постояльцев. Оплата по меню.</p><button class="cta" id="back">В Aura Lounge</button>'))
 }
 $('choose').onclick=()=>{
  $('modal').close()
  if(dark){if(k==='noir'||k==='lounge')eveningPlan(k);return}
  if(!dark) type.value=kind
  update();location.hash='top';$('start').focus({preventScroll:true})
 }
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a,button')
 if(!a)return
 const k=a.dataset.id||a.hash?.slice(1)
 if(Object.hasOwn(info,k)&&dark===(info[k][5]==='party')){e.preventDefault();if(dark&&k!=='lounge')ageGate(k,()=>detail(k));else detail(k)}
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
 $('dateText').textContent=dark?'Первый вечер':type.value==='stay'?'Заезд':'Дата визита'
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
$('pricePlan').onclick=()=>{if(dark)return eveningPlan('lounge');location.hash='top';type.focus({preventScroll:true})}
$('plan').onclick=()=>{
 const stay=type.value==='stay'
 if(!start.reportValidity()||(stay&&!end.reportValidity()))return
 const nights=(end.valueAsNumber-start.valueAsNumber)/86400000
 const houses=Math.ceil((adults+kids+teens)/6)
 if(stay&&houses>16){show('<h2 id="heading">Недостаточно мест</h2>В 16 домиках можно разместить до 96 гостей. Уменьшите число гостей.');return}
 const date=i=>i.value.split('-').reverse().join('.')
 const base=stay?houses*nights*19900:2990*adults+1490*(teens+kids)
 const label=stay?houses+' дом. × '+nights+' ноч. × 19 900 ₽':'Дневной визит'
 const row=(t,v)=>'<div class="line">'+t+'<b>'+money(v)+'</b></div>'
 const included=stay?'Включены завтраки, аквапарк, пляж, сауны, спортплощадки и парковка.':'Аквапарк, пляж и спортплощадки включены.'
 const extras=stay?'Обед, ужин и доставка оплачиваются отдельно.':'Питание оплачивается отдельно.'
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
function ageGate(k,proceed){
 const message={club:'Танцпол и DJ-сеты доступны совершеннолетним постояльцам.',bar:'Бар доступен совершеннолетним постояльцам.',casino:'Азартные игры связаны с риском потери денег и развития зависимости.',noir:'В разделе описано шоу для взрослых с обнажением.'}
 show('<div class="age"><span>18+</span><h2 id="heading">'+(info[k]?.[0]||'Бар')+'</h2><p>'+message[k]+'</p><p>Только для гостей Aura Resort от 18 лет.</p><button class="cta" id="accept">Мне есть 18 лет</button><button id="decline">Вернуться к разделам</button></div>')
 $('decline').onclick=()=>$('modal').close()
 $('accept').onclick=proceed
}
$('content').addEventListener('click',e=>{if(e.target.id==='back')detail('lounge')})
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

const zones=['club','lounge','noir','casino']
const badges={club:'18+ · Включено',lounge:'Вход включён',noir:'18+ · от 1 200 ₽',casino:'18+ · Вход включён'}
const icons=[
'M8 24V8L26 4V20M8 13L26 9M8 24a4 3 0 1 1-8 0 4 3 0 1 1 8 0M26 20a4 3 0 1 1-8 0 4 3 0 1 1 8 0',
'M3 7H29L16 20ZM16 20V28M9 28H23M8 12H24M19 11L27 2',
'M2 5H30V28H2ZM13 5Q13 14 4 17Q9 20 9 28M19 5Q19 14 28 17Q23 20 23 28M10 28H22',
'M16 2C19 7 29 12 29 18C29 26 20 26 16 21C12 26 3 26 3 18C3 12 13 7 16 2ZM16 21L12 29H20Z'
]
$('shortcuts').innerHTML=zones.map((k,i)=>'<button data-id="'+k+'"><svg aria-hidden="true" viewBox="0 0 32 32"><path d="'+icons[i]+'"/></svg>'+info[k][0]+'</button>').join('')
const menus=[$('menu').innerHTML,zones.map(k=>'<a href="#'+k+'">'+info[k][0].slice(5)+'</a>').join('')+'<a href="#rates">Цены</a>']
const passes={
 one:['1 вечер',1200],three:['3 вечера',2900],week:['7 вечеров',5900],
 vip:['VIP · 1 вечер',4900],vipweek:['VIP · 7 вечеров',14900]
}
$('tariffs').innerHTML=Object.values(passes).map(([name,price])=>'<div class="line">'+name+'<b>'+money(price)+'</b></div>').join('')
function renderSection(n){
 const active=Number(n)
 document.querySelector('.booking').hidden=n
 $('shortcuts').hidden=!n
 if($('menu').classList.contains('open'))$('burger').click()
 $('menu').innerHTML=menus[active]

 $('map').hidden=n

 $('restriction').hidden=!n
 $('dayRates').hidden=n
 $('nightRates').hidden=!n
 $('brand').textContent=n?'AURA NIGHT':'AURA RESORT'
 document.title=n?'Aura Night — вечерний отдых':'Aura Resort — семейный курорт в Приморье'
 document.querySelector('.logo small').textContent=n?'NIGHT':'RESORT'
 document.querySelector('.logo').setAttribute('aria-label',$('brand').textContent)
 document.querySelector('#explore .tag').textContent=n?'Вечерняя программа':'Территория курорта'
 document.querySelector('#explore h2').textContent=n?'Чем заняться вечером':'Отдых в своём ритме'
 document.querySelector('#rates .tag').textContent=n?'Планирование вечера':'Планирование поездки'
 document.querySelector('#rates h2').textContent=n?'Вход и развлечения':'Стоимость отдыха'
 $('pricePlan').textContent=n?'Рассчитать расходы ↗︎':'Спланировать поездку ↗︎'
}
update();mode(false)

function eveningPlan(zone,hours=0){
 const noir=zone==='noir'
 const choices=Object.entries(passes).map(([id,[name,price]])=>'<option value="'+id+'">'+name+' · '+money(price)+'</option>').join('')
 const showFields=noir?'<label>Пропуск Aura Noir · 18+<select id="ticket">'+choices+'</select></label>'+numberField('people','Зрители 18+',1,200):'<button type="button" id="addShow">Добавить Aura Noir · 18+ ↗︎</button>'
 show('<div class="tag">Aura Night</div><h2 id="heading">Расходы на вечер</h2><p>Общий вход и танцпол включены в проживание. Лазертаг доступен с 14 лет без доплаты.</p><form id="evening">'+numberField('hours','Караоке · 1 500 ₽ за час',hours,24)+showFields+'<div class="line" aria-live="polite">Итого <b id="total"></b></div><small>Напитки и индивидуальные услуги в расчёт не входят. Это предварительная стоимость, не бронирование.</small><button class="cta">Печать / Сохранить PDF</button></form>')
 if(!noir)$('addShow').onclick=()=>{
   if(!$('evening').reportValidity())return
   const h=+$('hours').value
   ageGate('noir',()=>eveningPlan('noir',h))
   $('decline').onclick=()=>eveningPlan('lounge',h)
 }
 function sum(){
   const tickets=noir?passes[$('ticket').value][1]*Number($('people').value):0
   $('total').textContent=$('evening').checkValidity()?money(tickets+1500*Number($('hours').value)):'Проверьте значения'
 }
 $('evening').oninput=sum
 $('evening').onsubmit=e=>{e.preventDefault();window.print()}
 sum()
}
