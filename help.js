document.getElementById('askAura').onclick=()=>{
 const chat=document.createElement('dialog')
 chat.id='auraHelp'
 chat.setAttribute('aria-labelledby','helpTitle')
 chat.innerHTML='<form method="dialog"><button aria-label="Закрыть">×</button></form><h2 id="helpTitle">Чат с Aura</h2><p>Демоответы по готовым темам. Менеджер не подключён, сообщения никуда не отправляются.</p><div role="log" aria-live="polite"></div><div class="topics"></div>'
 const topics=[
 ['Семейный отдых','Для малышей 3–5 лет есть игры на пляже, для детей 6–12 лет — «Юные следопыты». Дети участвуют со взрослым.','family.html','Смотреть программу'],
 ['Льготы','В расчёте поездки откройте «Льготы и скидки». Система выберет самый выгодный вариант с учётом срока поездки.','offers.html#benefits','Условия скидок'],
 ['Как добраться?','Курорт спроектирован в Приморье. На схеме въезд и стоянка отмечены цифрой 4. Адрес условный.','index.html#map','Карта курорта'],
 ['Питание','Завтрак входит в проживание. Обед, ужин и доставка оплачиваются отдельно.','food.html','Кафе у воды']
 ]
 const log=chat.querySelector('[role=log]')
 for(const [title,answer,url,label] of topics){
  const button=document.createElement('button')
  button.textContent=title
  button.onclick=()=>{
   log.innerHTML='<strong>'+title+'</strong><p>'+answer+'</p><a href="'+url+'"><u>'+label+' →</u></a>'
   chat.scrollTop=chat.scrollHeight
  }
  chat.querySelector('.topics').append(button)
 }
 chat.onclose=()=>chat.remove()
 document.body.append(chat)
 chat.showModal()
}
