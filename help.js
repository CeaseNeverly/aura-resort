document.getElementById('askAura').onclick=()=>{
 const chat=document.createElement('dialog')
 chat.id='auraHelp'
 chat.setAttribute('aria-labelledby','helpTitle')
 chat.innerHTML='<form method="dialog"><button aria-label="Закрыть">×</button></form><h2 id="helpTitle">Менеджер Aura</h2><small>Учебный чат · Автоответы без отправки сообщений. Не вводите личные данные.</small><div role="log" aria-live="polite"><p>Здравствуйте! Подскажу, где находится курорт, чем заняться на курорте и как рассчитать поездку.</p></div><div class="topics"></div><form id="question"><input maxlength="240" required aria-label="Ваш вопрос" placeholder="Напишите вопрос…" autocomplete="off"><button type="submit" aria-label="Отправить">↑</button></form>'
 const topics=[
 ['Возраст · 18+',/семь|семе|реб[её]н|дет|малыш|подрост|возраст|несовершеннолет|\d+ *лет|18\+|детьми|дочк|сыном/,'Весь курорт принимает только гостей от 18 лет, включая проживание, дневные визиты, аквапарк и лазертаг. Сопровождение взрослых не меняет это правило.','activities.html','Досуг на курорте'],
 ['Льготы',/льгот|скид|студент|пенсион/,'Студентам и пенсионерам — 10% на их долю. Калькулятор выберет наиболее выгодную скидку с учётом срока поездки.','offers.html#benefits','Условия скидок'],
 ['Как добраться?',/добра|проех|проезд|располож|где|адрес|участ|кадастр|владивосток|карт|координат|парков|25:27/,'Участок 25:27:020102:133 находится в Артёмовском городском округе, южнее бухты Муравьиной, у озера Черепашьего. На плане курорта въезд и стоянка отмечены цифрой 4.','index.html#map','План курорта'],
 ['Питание',/питан|завтрак|обед|ужин|кафе|поесть|рестора/,'Завтрак входит в проживание. Обед, ужин и доставка оплачиваются отдельно.','food.html','Кафе у воды'],
 ['Цены',/цен|стои|сколько|тариф|билет|домик|коттедж|прожив|ноч[ьи]|визит/,'Дневной билет стоит 2 990 ₽ за гостя от 18 лет. Коттедж на двоих с завтраком — 11 900 ₽ за ночь до скидок.','offers.html','Сравнить тарифы'],
 ['Связь',/звон|телефон|контакт|почт|связ|менеджер|оператор|брон|человек|человек[ау]|оплат/,'Это учебный проект. Телефон и почта демонстрационные. Связаться с сотрудником, забронировать или оплатить поездку здесь нельзя.'],
 ['Досуг',/досуг|занят|йог|кост[её]р|прогул|лазертаг/,'Начните день с йоги, прогуляйтесь по экотропе или соберите команду для лазертага. Вечером встречаемся у костра.','activities.html','Выбрать занятие']
 ]
 const log=chat.querySelector('[role=log]'),form=chat.querySelector('#question'),input=form.querySelector('input')
 function reply(q,topic){
  const ask=document.createElement('p'),answer=document.createElement('p')
  ask.className='guestMsg'
  ask.textContent=q
  answer.textContent=topic?.[2]||'Уточните вопрос или выберите тему ниже. Я отвечаю на вопросы об адресе, питании, возрастных ограничениях, тарифах и скидках.'
  if(topic?.[3]){
   const link=document.createElement('a')
   link.href=topic[3];link.textContent=topic[4]+' →';link.onclick=()=>chat.close()
   answer.append(link)
  }
  log.append(ask,answer)
  log.scrollTop=log.scrollHeight
 }
 for(const topic of topics){
  const button=document.createElement('button')
  button.textContent=topic[0]
  button.onclick=()=>reply(topic[0],topic)
  chat.querySelector('.topics').append(button)
 }
 form.onsubmit=e=>{
  e.preventDefault()
  const q=input.value.trim()
  if(!q)return
  const t=q.toLowerCase()
  reply(q,[topics[0],topics[1],topics[5],topics[2],topics[3],topics[4],topics[6]].find(x=>x[1].test(t)))
  input.value=''
 }
 chat.onclose=()=>chat.remove()
 document.body.append(chat)
 chat.showModal()
}
