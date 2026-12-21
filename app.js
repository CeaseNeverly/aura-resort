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
 club:['Aura Club','Танцпол · Караоке · Бар','club.webp','Вечер начинается у круглой барной стойки. В центре зала — танцпол, рядом — караоке и вход в зал Aura Noir.','Только для постояльцев от 18 лет. Вход в клуб оплачивается отдельно. Шоу Aura Noir содержит сцены с обнажением.','party'],
 bar:['Aura Noir','Шоу Aura Club · 18+','bar.webp','Камерное стриптиз-шоу для совершеннолетних постояльцев. В программе есть номера с обнажением.','Просмотр включён в любой клубный пропуск. VIP даёт отдельный столик. Приватные танцы и напитки оплачиваются отдельно.<p class="warning">Уважайте личные границы артистов. Оплата не даёт права на прикосновения. Любой физический контакт возможен только с явного согласия артиста.</p>','party'],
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
   '<div class="tag">Только для постояльцев · 18+</div><h1>Этажом ниже<br><i>начинается ночь.</i></h1><a href="#explore">Выбрать зал <span>↗︎</span></a>':
   '<div class="tag">Семейный курорт · Приморье</div><h1>Дом у моря.<br><i>День у воды.</i></h1><a href="#explore">О курорте <span>↓</span></a>'
  photo()
  $('cards').innerHTML=(n?['club','casino']:['stay','water','coast','food','laser','sport']).map(k=>{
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
 (k==='club'?'<p><a href="#bar">Шоу Aura Noir ↗︎</a></p>':'')+
 '<button id="choose" class="cta">'+(k==='casino'?'Понятно':kind==='party'?'Выбрать пропуск':kind==='visit'?'Выбрать дневной визит':'Выбрать проживание')+'</button>')
 $('choose').onclick=()=>{
  $('modal').close()
  if(k==='casino')return
  if(!dark) type.value=kind
  update();location.hash='top';$('start').focus({preventScroll:true})
 }
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a,button')
 if(!a)return
 const k=a.dataset.id||a.hash?.slice(1)
 if(Object.hasOwn(info,k)&&dark===(info[k][5]==='party')){e.preventDefault();detail(k)}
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
$('pricePlan').onclick=()=>{location.hash='top';type.focus({preventScroll:true})}
$('plan').onclick=()=>{
 const stay=type.value==='stay', pass=passes[type.value]
 if(!start.reportValidity()||(stay&&!end.reportValidity()))return
 const nights=(end.valueAsNumber-start.valueAsNumber)/86400000
 const houses=Math.ceil((adults+kids+teens)/6)
 if(stay&&houses>16){show('<h2 id="heading">Недостаточно мест</h2>В 16 домиках можно разместить до 96 гостей. Уменьшите число гостей.');return}
 const date=i=>i.value.split('-').reverse().join('.')
 const base=dark?adults*pass[1]:stay?houses*nights*19900:2990*adults+1490*(teens+kids)
 const label=dark?pass[0]+' × '+adults+' чел.':stay?houses+' дом. × '+nights+' ноч. × 19 900 ₽':'Дневной визит'
 const row=(t,v)=>'<div class="line">'+t+'<b>'+money(v)+'</b></div>'
 const included=dark?'Aura Club · 18+ · Только для постояльцев в период проживания. '+(type.value.startsWith('vip')?'Включены танцпол, караоке, шоу Aura Noir и отдельный столик.':'Включены танцпол, караоке и просмотр шоу Aura Noir.'):stay?'Включены завтраки, аквапарк, пляж, сауны, спортплощадки и парковка.':'Аквапарк, пляж и спортплощадки включены.'
 const extras=dark?'Напитки и приватные танцы оплачиваются отдельно.':stay?'Обед, ужин и доставка оплачиваются отдельно.':'Питание оплачивается отдельно.'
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
$('night').onclick=()=>{
 if(dark)return
 if($('menu').classList.contains('open'))$('burger').click()
 show('<div class="age"><span>18+</span><h2 id="heading">Вечерняя программа</h2><p>Раздел содержит описание стриптиз-шоу и азартных игр на деньги. Посещение клуба и казино доступно только совершеннолетним постояльцам курорта.</p><p>Азартные игры связаны с риском потери денег и развития зависимости.</p><button class="cta" id="accept">Мне есть 18 лет</button><button id="decline">Остаться в дневной версии</button></div>')
 $('decline').onclick=()=>$('modal').close()
 $('accept').onclick=()=>{$('modal').close();mode(true)}
}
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

const menus=[$('menu').innerHTML,'<a href="#club">Клуб</a><a href="#casino">Казино</a><a href="#noir">Шоу</a><a href="#rates">Цены</a>']
const passes={
 one:['1 вечер',1200],three:['3 вечера',2900],week:['7 вечеров',5900],
 vip:['VIP · 1 вечер',4900],vipweek:['VIP · 7 вечеров',14900]
}
$('tariffs').innerHTML=Object.values(passes).map(([name,price])=>'<div class="line">'+name+'<b>'+money(price)+'</b></div>').join('')
const options=[type.innerHTML,Object.entries(passes).map(([id,[name]])=>'<option value="'+id+'">'+name+'</option>').join('')]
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
 $('format').textContent=n?'Пропуск в клуб':'Формат отдыха'
 $('map').hidden=n
 $('noir').hidden=!n
 $('restriction').hidden=!n
 $('dayRates').hidden=n
 $('nightRates').hidden=!n
 $('brand').textContent=n?'AURA · 18+':'AURA RESORT'
 document.title=n?'Aura — вечерняя программа 18+':'Aura Resort — семейный курорт в Приморье'
 document.querySelector('.logo small').textContent=n?'NIGHT':'RESORT'
 document.querySelector('.logo').setAttribute('aria-label',$('brand').textContent)
 document.querySelector('#explore .tag').textContent=n?'Вечерняя программа · 18+':'Территория курорта'
 document.querySelector('#explore h2').textContent=n?'Два зала на выбор':'Отдых в своём ритме'
 document.querySelector('#rates .tag').textContent=n?'Планирование вечера':'Планирование поездки'
 document.querySelector('#rates h2').textContent=n?'Вход и развлечения':'Стоимость отдыха'
 $('pricePlan').textContent=n?'Рассчитать вход в клуб ↗︎':'Спланировать поездку ↗︎'
}
mode(false)
