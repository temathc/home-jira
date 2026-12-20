
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const paths={
  plus:'M5 12h14M12 5v14', x:'M6 6l12 12M18 6 6 18', menu:'M3 6h18M3 12h18M3 18h18',
  check:'m4 12 5 5L20 6', all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  star:'m12 3 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.5 6.3-.9Z',
  board:'M3 4h18v16H3zM9 4v16M15 4v16', list:'M8 6h13M8 12h13M8 18h13M3 6h.25M3 12h.25M3 18h.25',
  inbox:'m3 13 3-9h12l3 9v7H3zm0 0h5l1 3h6l1-3h5',
  cal:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18m-14 5h3m4 0h3',
  run:'M20 6v5h-5m5 0A8 8 0 0 0 6 6M4 18v-5h5m-5 0a8 8 0 0 0 14 5',
  search:'M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 1 1 15 0Zm-2 5.5 5 5',
  database:'M20 6c0 4-16 4-16 0s16-4 16 0Zm0 0v12c0 4-16 4-16 0V6m0 6c0 4 16 4 16 0',
  moon:'M20.5 14.5A9 9 0 0 1 9.5 3.3a9 9 0 1 0 11 11.2Z',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  edit:'M4 16 16 4q1-1 2 0l2 2q1 1 0 2L8 20H4Zm10-10 4 4',
  trash:'M3 6h18M9 6V3h6v3m-10 0 1 15h12l1-15M10 10v7m4-7v7',
  down:'m6 9 6 6 6-6', right:'m9 6 6 6-6 6', download:'M4 16v4h16v-4M12 3v12m-5-5 5 5 5-5',
  upload:'M4 16v4h16v-4M12 15V3m-5 5 5-5 5 5',
  sort:'M8 20V4L4 8m4-4 4 4m4-4v16l4-4m-4 4-4-4', filter:'M3 7h3m4 0h11M3 17h11m4 0h3M6 5h4v4H6zm8 10h4v4h-4z',
  up:'m5 13 7-7 7 7M5 19l7-7 7 7', mid:'M5 10h14M5 15h14', low:'m5 9 7 7 7-7',
  task:'M3.5 3.5h17v17h-17zM7 12l3.5 3.5L17 9', bug:'M7 9h10v6a5 5 0 0 1-10 0ZM9 9V7a3 3 0 1 1 6 0v2M3 14h4m10 0h4M4 8l3 3m10 0 3-3M4 20l3-3m10 0 3 3',
  idea:'M9 17v-2a7 7 0 1 1 6 0v2Zm0 4h6', note:'M4 5h16v12h-9l-5 4v-4H4z',
  copy:'M9 9h12v12H9zM5 15H3V3h12v2', clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
  ticks:'m3 6 1.5 1.5L7 4m3 2h11M3 13l1.5 1.5L7 11m3 2h11M3 20l1.5 1.5L7 18m3 2h11'
};
function ic(name,size=17){return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]||paths.task}"/></svg>`}
$$('[data-ico]').forEach(n=>n.innerHTML=ic(n.dataset.ico,19));
const esc=x=>String(x??'').replace(/[<>"'&]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>globalThis.crypto?.randomUUID?.()||'u'+Date.now()+Math.random().toString(36).slice(2);
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
function today(n=0){let d=new Date();d.setDate(d.getDate()+n);return iso(d)}
function nice(s){return s?new Date(s+'T12:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'short',...(s.slice(0,4)!==today().slice(0,4)?{year:'numeric'}:{})}).replace('.',''):''}
const dueDate=s=>s===today()?'Сегодня':s===today(1)?'Завтра':nice(s);
const states=['К выполнению','В работе','На проверке','Готово','Бэклог'];
const types=['Задача','Ошибка','Идея'], typeIcons=['task','bug','idea'], priorities=['Высокий','Средний','Низкий'], arrows=['up','mid','low'];
const hues=['Синий','Сиреневый','Бирюзовый','Коралловый','Розовый','Охра'];
const views={board:['board','Доска'],list:['list','Список'],backlog:['inbox','Бэклог'],sprints:['run','Спринты']};
function initial(){
  const projects=['Дом','Техника','Личное'].map((name,i)=>({name,id:uid(),color:[0,1,2][i]}));
  const sprint={id:uid(),name:'Спринт 1',from:today(),to:today(13)};
  const samples=[
    ['Подобрать свет для рабочего стола',0,0,1,2,2,['Измерить стол','Выбрать лампу','Проверить крепление']],
    ['Настроить резервное копирование',1,0,0,0,1,[]],
    ['Составить список книг на зиму',2,0,2,2,null,[]],
    ['Разобрать фотографии на ноутбуке',2,1,1,0,0,['Удалить дубли','Разложить по годам','Скопировать архив']],
    ['Починить подсветку на кухне',0,1,0,1,1,[]],
    ['Проверить Wi-Fi в дальней комнате',1,2,1,0,2,[]],
    ['Заменить фильтр для воды',0,3,1,0,null,[]],
    ['Записаться в бассейн',2,3,2,0,null,[]],
    ['Собрать домашнюю медиатеку',1,4,2,2,null,[]],
    ['Спланировать выходные',2,4,1,0,null,[]]
  ];
  return {version:1,next:11,projects,sprints:[sprint],tasks:samples.map(([title,p,status,priority,type,day,steps],i)=>({
    n:i+1,title,status,priority,type,project:projects[p].id,sprint:status===4?'':sprint.id,due:day===null?'':today(day),
    description:'',owner:'',checks:steps.map((text,j)=>({text,done:j===0})),notes:[],demo:true
  }))};
}
const key='home-jira:v1', tabKey=key+':mode';
let db, current, denied=false, scope='all', view='board', priority='', sprint='', sort='', query='', timer, dragN, tmp, modal=$('#dialog');
function warn(msg){$('#error').textContent=msg;$('#error').hidden=!msg}
function valid(d){
  const str=x=>typeof x==='string'&&x.length<=40000, id=x=>str(x)&&/^[a-zA-Z0-9-]{1,80}$/.test(x);
  const date=x=>str(x)&&/^[1-9]\d{3}-\d\d-\d\d$/.test(x)&&iso(new Date(x+'T12:00:00'))===x;
  const uniq=(a,k)=>new Set(a.map(t=>t[k])).size===a.length;
  const group=g=>id(g.id)&&!['all','today','hot','none'].includes(g.id)&&str(g.name)&&g.name.trim()&&g.name.length<=100;
  const index=(a,i)=>Number.isInteger(i)&&i>=0&&i<a.length;
  return d?.version===1&&Number.isSafeInteger(d.next)&&d.next>0&&Array.isArray(d.projects)&&d.projects.length>0&&
    d.projects.every(p=>group(p)&&index(hues,p.color))&&uniq(d.projects,'id')&&Array.isArray(d.sprints)&&
    d.sprints.every(s=>group(s)&&date(s.from)&&date(s.to)&&s.to>=s.from)&&uniq(d.sprints,'id')&&
    Array.isArray(d.tasks)&&uniq(d.tasks,'n')&&d.tasks.every(t=>Number.isSafeInteger(t.n)&&t.n>0&&t.n<d.next&&str(t.title)&&t.title.trim()&&
    str(t.description)&&str(t.owner)&&index(states,t.status)&&index(priorities,t.priority)&&index(types,t.type)&&
    (t.due===''||date(t.due))&&(t.sprint===''||d.sprints.some(s=>s.id===t.sprint))&&d.projects.some(p=>p.id===t.project)&&
    Array.isArray(t.checks)&&t.checks.every(c=>str(c.text)&&typeof c.done==='boolean')&&
    Array.isArray(t.notes)&&t.notes.every(n=>str(n.text)&&str(n.time))&&(t.demo===true||t.demo===false))
}
try{
  current=localStorage.getItem(key);
  db=current?JSON.parse(current):initial();if(!valid(db))throw Error();
  if(!current){current=JSON.stringify(db);localStorage.setItem(key,current)}
  document.documentElement.classList.toggle('dark',localStorage.getItem(tabKey)==='dark')
}catch{denied=true;db=initial();warn('Хранилище недоступно или данные повреждены. Открыта временная доска. Сохрани копию перед выходом.')}
function toast(msg,undo){
  clearTimeout(timer);$('#toast').hidden=false;$('#toast').textContent=msg;
  if(undo){const b=document.createElement('button');b.textContent='Отменить';b.onclick=()=>{db=JSON.parse(undo);reset();save('Изменение отменено')};$('#toast').append(b)}
  timer=setTimeout(()=>$('#toast').hidden=true,undo?8000:3300)
}
let conflict=false;
function refreshFromDisk(){
  if(denied)return;
  try{
    const raw=localStorage.getItem(key);
    if(raw===current){conflict=false;return}
    const data=JSON.parse(raw);if(!valid(data))throw Error();
    db=data;current=raw;conflict=false;reset();render();toast('Доска обновлена в другой вкладке')
  }catch{warn('Не удалось прочитать изменения. Сохрани копию и обнови страницу.');denied=true}
}
window.addEventListener('storage',e=>{if(e.key===key||e.key===null){
  if(modal.open){conflict=true;$('#conflict').hidden=false;return}refreshFromDisk()
}});
function save(msg,undo){
  if(!denied)try{
    if(current!==localStorage.getItem(key)){refreshFromDisk();toast('Изменения из другой вкладки. Повтори действие.');return}
    const data=JSON.stringify(db);localStorage.setItem(key,data);current=data;
  }catch{denied=true;warn('Не удалось сохранить в браузере. Экспортируй данные, пока вкладка открыта.')}
  render();if(msg)toast(msg,undo)
}
function project(id){return db.projects.find(x=>x.id===id)}
function iteration(id){return db.sprints.find(x=>x.id===id)}
function task(n){return db.tasks.find(t=>t.n===+n)}
function code(t){return 'HJ-'+String(t.n).padStart(2,'0')}
function total(ts){return ts.filter(t=>t.status!==3).length}
const dueNow=t=>t.due&&t.due<=today()&&t.status!==3;
const scopes={all:['all','Все задачи'],today:['cal','На сегодня'],hot:['star','Важные']};
function inScope(t){return scope==='all'||(scope==='today'?dueNow(t):scope==='hot'?t.priority===0&&t.status!==3:t.project===scope)}
function btn(action,label,icon,id='',cls='icon'){
  return `<button type="button" class="${cls}" data-do="${action}" data-id="${id}" title="${esc(label)}" aria-label="${esc(label)}">${ic(icon)}</button>`
}
function opts(items,sel){return items.map(([v,t])=>`<option value="${esc(v)}"${String(v)===String(sel)?' selected':''}>${esc(t)}</option>`).join('')}
const indexed=xs=>xs.map((v,i)=>[i,v]);
const pairs=a=>a.map(v=>[v.id,v.name]);
function reset(){scope='all';view='board';clearFilters()}
function clearFilters(){priority=sprint=query=sort='';$('#search').value=''}
function render(){
  const open=db.tasks.filter(t=>t.status!==3);
  const p=project(scope), name=p?.name||scopes[scope][1];
  $('#nav').innerHTML=`<div class="sect">Рабочее место</div>`+Object.entries(scopes).map(([v,[icon,l]])=>{
    const count=v==='all'?open.length:v==='today'?open.filter(dueNow).length:open.filter(t=>!t.priority).length;
    return `<button data-do="scope" data-id="${v}" class="${v===scope?'on':''}">${ic(icon,18)}${l}<small>${count}</small></button>`}).join('')+
    `<div class="sect">Проекты ${btn('project','Добавить проект','plus')}</div>`+
    db.projects.map(g=>`<div class="pwrap"><button data-do="scope" data-id="${g.id}" class="${scope===g.id?'on':''}"><i class="swatch col${g.color}"></i><span class="cut">${esc(g.name)}</span><small>${total(db.tasks.filter(t=>t.project===g.id))}</small></button>${btn('project','Изменить проект','edit',g.id)}</div>`).join('')+
    `<button data-do="project" class="newp">${ic('plus')}Новый проект</button>`;
  $('#theme').innerHTML=document.documentElement.classList.contains('dark')?ic('sun')+'Светлая тема':ic('moon')+'Тёмная тема';
  $('#crumb').innerHTML=`<span>${p?'Проекты':'Рабочее место'}</span>${ic('right',14)}<b class="cut">${esc(name)}</b>`;
  const demo=db.tasks.some(t=>t.demo);
  $('#heading').innerHTML=`<h1>${p?`<i class="swatch col${p.color}"></i>`:''}<span class="cut">${esc(name)}</span>${p?btn('project','Изменить проект','edit',p.id):''}</h1>`+
    (demo?`<button data-do="clear-demo" class="plain demo">${ic('x',15)}Убрать примеры</button>`:'');
  $('#tabs').innerHTML=Object.entries(views).map(([v,[i,l]])=>`<button data-do="view" data-id="${v}" class="${view===v?'sel':''}">${ic(i)}${l}${v==='backlog'?`<small>${db.tasks.filter(t=>inScope(t)&&t.status===4).length}</small>`:''}</button>`).join('');
  $('#toolbar').innerHTML=`<label class="picker">${ic('run')}<select id="sprint" aria-label="Спринт">${opts([['','Все спринты'],['none','Без спринта'],...pairs(db.sprints)],sprint)}</select>${ic('down',15)}</label>
  <label class="picker">${ic('filter')}<select id="priority" aria-label="Приоритет">${opts([['','Приоритет'],...indexed(priorities)],priority)}</select>${ic('down',15)}</label>
  <button id="clear" class="plain" data-do="clear">${ic('x',15)}Сбросить</button>
  <label class="picker sorter">${ic('sort')}<select id="sort" aria-label="Сортировка">${opts([['','Вручную'],['due','По сроку'],['high','По приоритету'],['new','Сначала новые']],sort)}</select>${ic('down',15)}</label>`;
  workspace()
}
function visible(){
  const q=query.toLowerCase().trim().split(/\s+/);
  const ts=db.tasks.filter(t=>inScope(t)&&(priority===''||+priority===t.priority)&&(!sprint||(sprint==='none'?!t.sprint:t.sprint===sprint))&&
    (!query||q.every(w=>[t.title,t.description,t.owner,code(t),project(t.project).name,...t.checks.map(x=>x.text),...t.notes.map(x=>x.text)].join(' ').toLowerCase().includes(w))));
  if(sort)ts.sort((a,b)=>sort==='high'?a.priority-b.priority:sort==='new'?b.n-a.n:(a.due||'z').localeCompare(b.due||'z'));
  return ts
}
function tag(t){let p=project(t.project);return `<span class="tag col${p.color}">${esc(p.name)}</span>`}
function prio(t){return `<span class="prio level${t.priority}" title="${priorities[t.priority]} приоритет" aria-label="${priorities[t.priority]} приоритет">${ic(arrows[t.priority],16)}</span>`}
function when(t){return t.due?`<span class="when ${t.status!==3&&t.due<today()?'late':t.status!==3&&t.due===today()?'now':''}">${ic('cal',14)}${esc(dueDate(t.due))}</span>`:''}
function ref(t){return `<span class="key type${t.type}" title="${types[t.type]}">${ic(typeIcons[t.type],15)}${code(t)}</span>`}
function details(t){
  return (t.checks.length?`<span>${ic('ticks',15)}${t.checks.filter(c=>c.done).length}/${t.checks.length}</span>`:'')+(t.notes.length?`<span>${ic('note',14)}${t.notes.length}</span>`:'')+
  (t.owner?`<span class="who" title="${esc(t.owner)}">${esc(t.owner.trim().slice(0,2).toUpperCase())}</span>`:'')
}
function card(t){return `<button draggable="true" class="card s${t.status}" data-do="task" data-id="${t.n}">
  <span class="ctop">${tag(t)}${prio(t)}</span><span class="title">${esc(t.title)}</span>
  <span class="meta">${ref(t)}${when(t)}${details(t)}</span></button>`}
function rows(ts){return ts.map(t=>`<button class="row s${t.status}" data-do="task" data-id="${t.n}">${ref(t)}<span class="title">${esc(t.title)}</span>${tag(t)}<span class="st"><i></i>${states[t.status]}</span><span>${when(t)}</span>${prio(t)}</button>`).join('')}
function workspace(){
  const ts=visible(),filtered=!!(query||priority||sprint),none=`<div class="empty">${ic('inbox',28)}<b>${filtered?'Ничего не найдено':'Здесь пока нет задач'}</b><button data-do="${filtered?'clear':'new'}" class="link">${filtered?'Сбросить фильтры':'Добавить задачу'}</button></div>`;
  $('#clear').hidden=!(filtered||sort);
  let html='';
  if(view==='board'){
    const spare=ts.filter(t=>t.status===4);
    if(filtered&&!ts.length)html=none;
    else{
      html='<div class="board">'+states.slice(0,4).map((s,i)=>{
        const col=ts.filter(t=>t.status===i);
        return `<section class="lane s${i}" data-status="${i}"><h2><i></i>${s}<small>${col.length}</small>${btn('new','Создать задачу · '+s,'plus',i)}</h2>
          ${col.map(card).join('')}<button class="add" data-do="new" data-id="${i}">${ic('plus')}Добавить задачу</button></section>`
      }).join('')+'</div>';
      if(spare.length)html+=`<button class="plain extra" data-do="view" data-id="backlog">${ic('inbox')}В бэклоге ещё ${spare.length} ${ic('right',14)}</button>`
    }
  }else if(view==='sprints'){
    html='<div class="line"><strong>Планирование</strong><button class="outline" data-do="iteration">'+ic('plus')+'Новый спринт</button></div>';
    for(const s of [...db.sprints,{name:'Без спринта',id:''}]){
      if(sprint&&(sprint==='none'?'':sprint)!==s.id)continue;
      let group=ts.filter(t=>t.sprint===s.id),done=group.length-total(group);
      html+=`<section class="period"><div class="periodTitle"><b>${esc(s.name)}</b>${s.id?btn('iteration','Изменить спринт','edit',s.id):''}<span>${s.id?nice(s.from)+' — '+nice(s.to):''}</span>
      ${s.id&&s.from<=today()&&s.to>=today()?'<span class="active">Сейчас</span>':''}<em>${done} из ${group.length}</em>${btn('new-sprint','Добавить в спринт','plus',s.id)}</div>
      ${rows(group)||'<div class="hint">Нет задач</div>'}</section>`
    }
  }else{
    const shown=ts.filter(t=>view==='list'||t.status===4);
    html=shown.length?`<div class="table">${rows(shown)}</div><button class="plain" data-do="new">${ic('plus')}Добавить задачу</button>`:none
  }
  $('#workspace').innerHTML=html
}


function openBox(title,body,foot='',handler=null,wide=false){
  modal.className=wide?'wide':'';
  modal.innerHTML=`<form id="form"><div class="top"><h2 id="modal-heading">${title}</h2>${btn('close','Закрыть','x')}</div>
  <div class="inside"><div hidden id="conflict" class="danger">Доска изменилась в другой вкладке. Скопируй важный текст и открой карточку заново.</div>${body}</div>
  ${foot?`<div class="bottom">${foot}</div>`:''}</form>`;
  $('#form').onsubmit=e=>{e.preventDefault();if(!conflict&&handler)handler(new FormData(e.target))};
  if(!modal.open)modal.showModal();
  modal.querySelector('[autofocus]')?.focus()
}
function closeBox(){modal.close();if(conflict)refreshFromDisk()}
function finish(msg,undo){modal.close();save(msg,undo)}
const buttons=(ok='Сохранить',left='',extra='primary')=>left+`<span class="space"></span><button type="button" class="plain" data-do="close">Отмена</button><button type="submit" class="${extra}">${ok}</button>`;
const field=(l,name,v='',other='',type='text')=>`<label>${l}<input name="${name}" type="${type}" value="${esc(v)}" ${other}></label>`;
const pick=(l,name,arr,v)=>`<label>${l}<select name="${name}">${opts(arr,v)}</select></label>`;
function confirmBox(title,txt,label,fn){openBox(title,`<p>${esc(txt)}</p>`,buttons(label,'','red'),()=>{const before=JSON.stringify(db);fn();finish('Готово',before)})}
function editProject(id){
  const g=project(id),name=g?.name||'';
  openBox(g?'Настройки проекта':'Новый проект',field('Название','name',name,'autofocus required pattern=".*\\S.*" maxlength="60"')+
   `<fieldset><legend>Цвет проекта</legend><div class="palette">${hues.map((l,i)=>`<label title="${l}"><input type="radio" name="color" value="${i}" aria-label="${l}" ${i===(g?.color??db.projects.length%6)?'checked':''}><i class="swatch col${i}">${ic('check',16)}</i></label>`).join('')}</div></fieldset>`,
   buttons(g?'Сохранить':'Создать',g&&db.projects.length>1&&!db.tasks.some(t=>t.project===id)?btn('remove-project','Удалить пустой проект','trash',id,'icon danger'):''),
   f=>{let v={id:id||uid(),name:f.get('name').trim(),color:+f.get('color')};if(!v.name)return;
    if(g)Object.assign(g,v);else{db.projects.push(v);reset();scope=v.id}finish(g?'Проект изменён':'Проект создан')})
}
function editSprint(id){
  const s=iteration(id);
  openBox(s?'Настройки спринта':'Новый спринт',field('Название','name',s?.name??'Спринт '+(db.sprints.length+1),'autofocus required maxlength="60" pattern=".*\\S.*"')+
    `<div class="pair">${field('Начало','from',s?.from||today(),'required','date')}${field('Конец','to',s?.to||today(13),'required','date')}</div><span class="danger" id="bad"></span>`,
    buttons(s?'Сохранить':'Создать',s?btn('remove-sprint','Убрать спринт','trash',id,'icon danger'):''),
    f=>{let v={id:id||uid(),name:f.get('name').trim(),from:f.get('from'),to:f.get('to')};
      if(v.from>v.to||!v.name){$('#bad').textContent='Проверь название и даты спринта';return}
      if(s)Object.assign(s,v);else{db.sprints.unshift(v);sprint=''}finish(s?'Спринт изменён':'Спринт создан')})
}
function lines(){
  $('#steps').innerHTML=tmp.checks.map((c,i)=>`<div class="step"><input type="checkbox" aria-label="Выполнено" data-box="${i}" ${c.done?'checked':''}><input aria-label="Текст подзадачи" data-step="${i}" value="${esc(c.text)}" maxlength="250">${btn('drop-check','Убрать подзадачу','x',i)}</div>`).join('');
}
function addStep(){
  const v=$('#step').value.trim();if(!v)return;
  tmp.checks.push({text:v,done:false});$('#step').value='';lines();$('#step').focus()
}
function editTask(n,status,sp,dup=false){
  const t=task(n),old=!!t&&!dup,def=scope==='hot'?0:priority===''?1:+priority;
  tmp=t?JSON.parse(JSON.stringify(t)):{title:'',description:'',owner:'',project:project(scope)?.id||db.projects[0].id,
    priority:def,type:0,due:scope==='today'?today():'',sprint:sp??(iteration(sprint)?.id||''),status:status===''||status==null?(view==='backlog'?4:0):+status,checks:[],notes:[]};
  if(dup){tmp.title=('Копия · '+t.title).slice(0,200);tmp.notes=[];tmp.checks.forEach(c=>c.done=false)}
  openBox(old?ref(t)+' Задача':'Новая задача',
    `<input aria-label="Название задачи" name="title" class="task-title" placeholder="Что нужно сделать?" maxlength="200" value="${esc(tmp.title)}" ${old?'':'autofocus'} required pattern=".*\\S.*">
    <div class="editor"><div class="editor-main">
    <label>Описание<textarea name="description" rows="4" maxlength="15000" placeholder="Детали, ссылки и ожидаемый результат">${esc(tmp.description)}</textarea></label>
    <div class="lbl">${ic('ticks')}Подзадачи</div><div id="steps"></div>
    <div class="step"><input id="step" placeholder="Добавить подзадачу" aria-label="Добавить подзадачу" maxlength="250">${btn('check','Добавить подзадачу','plus')}</div>
    <div class="lbl">${ic('note')}Комментарии</div>
    ${tmp.notes.map(o=>`<div class="note"><time>${esc(o.time)}</time><p>${esc(o.text)}</p></div>`).join('')}
    <textarea name="note" aria-label="Комментарий" placeholder="Написать комментарий" maxlength="4000" rows="2"></textarea></div>
    <div class="props">${pick('Статус','status',indexed(states),tmp.status)}
    ${pick('Проект','project',pairs(db.projects),tmp.project)}
    ${pick('Приоритет','priority',indexed(priorities),tmp.priority)}
    ${pick('Тип','type',indexed(types),tmp.type)}
    ${field('Срок','due',tmp.due,'','date')}
    ${pick('Спринт','sprint',[['','Без спринта'],...pairs(db.sprints)],tmp.sprint)}
    ${field('Исполнитель','owner',tmp.owner,'placeholder="Не назначен" maxlength="50"')}</div></div>`,
    buttons(old?'Сохранить':'Создать',old?btn('delete','Удалить задачу','trash',n,'icon danger')+btn('copy','Создать копию сохранённой задачи','copy',n):''),
    f=>{
      if(!f.get('title').trim())return;
      addStep();tmp.checks=tmp.checks.filter(c=>c.text.trim());
      for(const k of ['title','project','due','owner','sprint','description'])tmp[k]=f.get(k).trim();
      for(const k of ['priority','type','status'])tmp[k]=+f.get(k);
      let note=f.get('note').trim();if(note)tmp.notes.push({text:note,time:new Date().toLocaleString('ru-RU',{dateStyle:'short',timeStyle:'short'})});
      tmp.demo=false;
      if(old)Object.assign(t,tmp);else{tmp.n=db.next++;db.tasks.unshift(tmp)}
      if(!visible().includes(old?t:tmp)&&!old){clearFilters();if(!inScope(tmp))scope=tmp.project}
      if(!old&&view==='board'&&tmp.status===4)view='backlog';
      if(!old&&view==='backlog'&&tmp.status!==4)view='board';
      finish(`${code(tmp)} · ${states[tmp.status]}`)
    },true);
  lines()
}
function dataMenu(){
  openBox('Данные и копии',`<p>Задачи хранятся в этом браузере. При очистке данных сайта они могут пропасть. Для переноса на другое устройство сохрани копию и загрузи её там.</p>
    <div class="hint">Проектов — ${db.projects.length} · Задач — ${db.tasks.length}</div>
    <button class="primary full" type="button" data-do="export">${ic('download')}Скачать копию JSON</button>
    <button class="outline full" type="button" data-do="import">${ic('upload')}Восстановить из файла</button>
    <div id="bad" role="alert" class="danger"></div>`)
}
function download(){
  const link=document.createElement('a');link.download='home-jira-'+today()+'.json';
  link.href=URL.createObjectURL(new Blob([JSON.stringify(db,null,2)],{type:'application/json'}));document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
$('#file').onchange=async e=>{
  const file=e.target.files[0];e.target.value='';if(!file)return;
  try{
    if(file.size>15e6)throw Error();
    let data=JSON.parse(await file.text());
    if(!valid(data))throw Error();
    if(!modal.open||!$('#bad')||conflict)return;
    confirmBox('Восстановить доску?',`В копии проектов — ${data.projects.length}, задач — ${data.tasks.length}. Восстановление заменит текущую доску полностью.`,'Восстановить',()=>{db=data;reset()})
  }catch{if($('#bad'))$('#bad').textContent='Файл не подходит. Выбери копию JSON до 15 МБ. Текущие задачи сохранены.'}
};
document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-do]');if(!b)return;
  const {do:a,id=''}=b.dataset;
  if(a==='menu'){document.body.classList.toggle('menu-open');return}
  document.body.classList.remove('menu-open');
  if(conflict&&a!=='close')return;
  switch(a){
    case 'scope':scope=id;clearFilters();if(view==='backlog')view='board';render();break;
    case 'view':view=id;render();break;
    case 'clear':clearFilters();render();break;
    case 'theme':{const dark=document.documentElement.classList.toggle('dark');try{localStorage.setItem(tabKey,dark?'dark':'light')}catch{}render();break}
    case 'storage':dataMenu();break;
    case 'export':download();break;
    case 'import':$('#file').click();break;
    case 'clear-demo':confirmBox('Убрать примеры?','Уберём только неизменённые карточки из примера. Твои задачи, проекты и спринты останутся.','Убрать',()=>{db.tasks=db.tasks.filter(t=>!t.demo);if(!db.tasks.length)db.next=1});break;
    case 'project':editProject(id);break;
    case 'iteration':editSprint(id);break;
    case 'new-sprint':editTask(null,0,id);break;
    case 'remove-project':if(db.projects.length>1&&!db.tasks.some(t=>t.project===id))confirmBox('Удалить проект?',project(id).name,'Удалить',()=>{db.projects=db.projects.filter(p=>p.id!==id);reset()});break;
    case 'remove-sprint':confirmBox('Убрать спринт?','Задачи сохранятся без привязки к спринту.','Убрать',()=>{db.sprints=db.sprints.filter(s=>s.id!==id);db.tasks.filter(t=>t.sprint===id).forEach(t=>t.sprint='');sprint=''});break;
    case 'new':editTask(null,id);break;
    case 'task':editTask(id);break;
    case 'copy':editTask(id,0,null,true);break;
    case 'close':closeBox();break;
    case 'delete':confirmBox('Удалить задачу?',task(id).title,'Удалить',()=>{db.tasks=db.tasks.filter(t=>t.n!==+id)});break;
    case 'check':addStep();break;
    case 'drop-check':tmp.checks.splice(+id,1);lines();break;
  }
});
modal.addEventListener('cancel',e=>{e.preventDefault();closeBox()});
document.addEventListener('input',e=>{
  let el=e.target;
  if(el.id==='search'){query=el.value;workspace()}
  if(el.dataset.step!==undefined)tmp.checks[+el.dataset.step].text=el.value;
  if(el.dataset.box!==undefined)tmp.checks[+el.dataset.box].done=el.checked
});
document.addEventListener('change',e=>{
  let el=e.target;
  if(el.id==='priority')priority=el.value;else if(el.id==='sprint')sprint=el.value;else if(el.id==='sort')sort=el.value;else return;
  workspace()
});
document.addEventListener('keydown',e=>{
  if(e.isComposing)return;
  if(modal.open){
    if(e.key==='Enter'&&(e.target.id==='step'||e.target.dataset.step!==undefined)){e.preventDefault();addStep();$('#step').focus()}
    else if(e.key==='Enter'&&(e.metaKey||e.ctrlKey)){e.preventDefault();$('#form').requestSubmit()}
    return
  }
  if(e.key==='Escape')document.body.classList.remove('menu-open');
  if(e.altKey||e.ctrlKey||e.metaKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
  if(e.code==='KeyN'){e.preventDefault();editTask()}
  if(e.code==='Slash'){e.preventDefault();$('#search').focus()}
});
function markClear(){ $$('.drop,.before').forEach(el=>el.classList.remove('drop','before')) }
function position(e){
  const lane=e.target.closest('.lane');if(!lane||!dragN)return;
  e.preventDefault();let next;
  if(!sort)next=[...lane.querySelectorAll('.card')].find(el=>{const r=el.getBoundingClientRect();return +el.dataset.id!==dragN&&e.clientY<r.top+r.height/2});
  return {lane,next}
}
document.addEventListener('dragstart',e=>{
  const card=e.target.closest('.card');if(!card)return;
  dragN=+card.dataset.id;e.dataTransfer.setData('text/plain',code(task(dragN)));e.dataTransfer.effectAllowed='move';card.classList.add('dragging')
});
document.addEventListener('dragover',e=>{
  const p=position(e);if(!p)return;markClear();p.lane.classList.add('drop');p.next?.classList.add('before')
});
document.addEventListener('dragend',()=>{dragN=0;markClear();$('.dragging')?.classList.remove('dragging')});
document.addEventListener('drop',e=>{
  let p=position(e);if(!p)return;
  const t=task(dragN),s=+p.lane.dataset.status;dragN=0;markClear();
  if(!t||sort&&s===t.status){render();return}
  let was=JSON.stringify(db);db.tasks.splice(db.tasks.indexOf(t),1);t.status=s;t.demo=false;
  db.tasks.splice(p.next?db.tasks.indexOf(task(p.next.dataset.id)):db.tasks.length,0,t);
  save(code(t)+' · '+states[s],was)
});
render();

