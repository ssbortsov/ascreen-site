/* калькулятор: подгружает разметку calc.html и включает панель */
(async()=>{
  let pending=false;
  if(!document.getElementById('calc')){
    const script=new URL(document.currentScript?.src||location.href);
    const template=new URL('calc.html',script);
    const version=script.searchParams.get('v');
    if(version)template.searchParams.set('v',version);
    // На медленном соединении не теряем первый клик, пока загружается разметка.
    const triggers=document.querySelectorAll('[data-calc]');
    const loading=e=>{e.preventDefault();pending=true};
    triggers.forEach(a=>a.addEventListener('click',loading));
    try{
      const response=await fetch(template);
      if(!response.ok)throw new Error('calc.html');
      const html=await response.text();
      if(!html.includes('id="calc"'))throw new Error('calc.html');
      document.body.insertAdjacentHTML('beforeend',html);
    }catch{
      const unavailable=e=>{
        e.preventDefault();
        const msg=document.getElementById('mzMsg');
        if(msg)msg.textContent='Калькулятор не загрузился. Обновите страницу или проверьте заявку без расчёта.';
        document.getElementById('ctaBlock')?.scrollIntoView();
      };
      triggers.forEach(a=>a.addEventListener('click',unavailable));
      if(pending)triggers[0]?.click();
      return;
    }finally{
      triggers.forEach(a=>a.removeEventListener('click',loading));
    }
  }

  const box=document.getElementById('calc'),scrim=document.getElementById('calcScrim');
  if(!box)return;
  const L=()=>{try{return typeof lenis!=='undefined'?lenis:null}catch(e){return null}};
  let back=null;
  const open=e=>{e&&e.preventDefault();if(box.classList.contains('on')){shut();return}back=document.activeElement;scrim.hidden=false;
    requestAnimationFrame(()=>{scrim.classList.add('on');box.classList.add('on')});
    box.setAttribute('aria-hidden','false');document.documentElement.classList.add('calc-open');
    const l=L();l&&l.stop&&l.stop();setTimeout(()=>box.focus(),50)};
  const shut=()=>{if(!box.classList.contains('on'))return;
    scrim.classList.remove('on');box.classList.remove('on');box.setAttribute('aria-hidden','true');
    document.documentElement.classList.remove('calc-open');const l=L();l&&l.start&&l.start();
    setTimeout(()=>{if(!box.classList.contains('on'))scrim.hidden=true},500);back&&back.focus&&back.focus()};
  document.querySelectorAll('[data-calc]').forEach(a=>a.addEventListener('click',open));
  box.querySelector('[data-calc-close]').addEventListener('click',shut);
  scrim.addEventListener('click',shut);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});

  const EX=['<b>примеры:</b> зона ресепшен ГК «Дикси» — 18&nbsp;м², входная зона центрального офиса ТГК-1',
    '<b>примеры:</b> музей ВК «Факел Ямал», ИВЦ ПАО «Электроприбор», музей авиадвигателей «ОДК-Климов»',
    '<b>примеры:</b> музей ФК «Спартак-Москва», павильон «Нефть» на&nbsp;ВДНХ, корпоративный музей «Лукойл»',
    '<b>примеры:</b> «Вселенная воды» — 1500&nbsp;м², музей «Газпром трансгаз Томск», экспозиция «История денег»'];
  const DEPTH=['Эскизная — 30 позиций: идея, структура, зонирование, стайлборд, перечень инсталляций, 3D.','Полная — 90 позиций: плюс партитура, развёртки, состав каждой инсталляции, контент и&nbsp;координация со&nbsp;зданием.'];
  let ct=1,cd=0;
  /* ориентировочные цены за м² по классам S/M/L/XL (заглушки для проверки, заменить на утверждённые) */
  const PR=[[[6000,4500,3500,2800],[11000,8000,6500,5000]],[9000,7000,5500,4500],[220000,180000,150000,120000],[6000,4500,3500,2800]];
  const fmt=v=>String(v).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f');
  const tiers=[...box.querySelectorAll('[data-t]')],prods=[...box.querySelectorAll('.calc-prod')],
    area=box.querySelector('#calcArea'),pres=[...box.querySelectorAll('[data-a]')],depth=[...box.querySelectorAll('[data-d]')];
  const calc=()=>{
    tiers.forEach((b,i)=>b.setAttribute('aria-checked',i===ct));
    box.querySelector('#calcEx').innerHTML=EX[ct];
    box.querySelector('#calcDnote').innerHTML=DEPTH[cd];
    box.querySelectorAll('.calc-prod').forEach((p,i)=>{const s=p.querySelector('.calc-pr');if(!s||!PR[i])return;const v=i===0?PR[0][cd][ct]:PR[i][ct];s.textContent=fmt(v)+' ₽/м²'+(i===3?' в год':'')});
    depth.forEach((b,i)=>b.classList.toggle('on',i===cd));
    const a=area.valueAsNumber;
    pres.forEach(b=>b.classList.toggle('on',+b.dataset.a===a));
    const n=prods.filter(p=>p.classList.contains('on')).length;
    /* итог: разовые разделы (концепция, проектирование, реализация) × площадь, диапазон −15% / +20%; сервис отдельно, в год */
    const on=prods.map(p=>p.classList.contains('on')),pr=i=>i===0?PR[0][cd][ct]:PR[i][ct];
    const once=[0,1,2].filter(i=>on[i]).reduce((s,i)=>s+pr(i)*a,0),svc=on[3]?pr(3)*a:0;
    const M=v=>v>=1e6?String(Math.round(v/1e5)/10).replace('.',',')+'\u00a0млн':Math.round(v/1e3)+'\u00a0тыс.';
    const val=box.querySelector('.calc-val'),hint=box.querySelector('#calcHint');
    const valid=area.validity.valid&&Number.isFinite(a)&&a>0&&Number.isSafeInteger(Math.ceil(once*1.2+svc));
    area.setAttribute('aria-invalid',String(!valid));
    if(!valid){
      if(val)val.textContent='—';
      hint.classList.remove('calc-tags');
      hint.textContent=area.validity.stepMismatch?'Укажите площадь с шагом '+area.step+' м².':'Проверьте площадь. Минимум '+area.min+' м².';
      box.dataset.sum='';
      return;
    }
    if(val)val.textContent=once?`от ${M(once*.85)} до ${M(once*1.2)} ₽`:(svc?`${M(svc)} ₽ в год`:'—');
    const names=['концепция ('+(cd?'полная':'эскизная')+')','проектирование','реализация','сервис'].filter((_,i)=>on[i]&&!(i===3&&once));
    const sum=`площадь ${a} м², класс ${['S','M','L','XL'][ct]}`+(names.length?': '+names.join(', '):'')+(svc?(once?'; сервис':'')+` — ${M(svc)} ₽ в год`:'');
    const tags=[`${a} м²`,`класс ${['S','M','L','XL'][ct]}`,...names,...(once&&svc?[`сервис — ${M(svc)} ₽ в год`]:[])];
    hint.classList.toggle('calc-tags',!!n);
    if(n)hint.innerHTML=tags.map(t=>'<span>'+t+'</span>').join('');else hint.textContent='Выберите хотя бы один раздел.';
    box.dataset.sum=n?sum+(once?`. Порядок бюджета: от ${M(once*.85)} до ${M(once*1.2)} ₽`:''):'';
  };
  tiers.forEach((b,i)=>b.addEventListener('click',()=>{ct=i;calc()}));
  depth.forEach((b,i)=>b.addEventListener('click',()=>{cd=i;calc()}));
  pres.forEach(b=>b.addEventListener('click',()=>{area.value=b.dataset.a;calc()}));
  area.addEventListener('input',calc);

  /* «приложить расчёт»: закрыть калькулятор, приложить расчёт к форме внизу страницы и прокрутить к ней */
  const sendBtn=box.querySelector('[data-calc-send]');
  sendBtn&&sendBtn.addEventListener('click',e=>{
    const f=document.getElementById('mzForm')||document.querySelector('#ctaBlock form'),blk=document.getElementById('ctaBlock');
    if(!f||!blk)return;e.preventDefault();
    calc();
    if(!box.dataset.sum){
      const target=area.getAttribute('aria-invalid')==='true'?area:box.querySelector('.calc-chk');
      target.focus();
      return;
    }
    let h=f.querySelector('input[name=calc]');if(!h){h=document.createElement('input');h.type='hidden';h.name='calc';f.prepend(h)}
    h.value=box.dataset.sum||'';
    h.dispatchEvent(new Event('input',{bubbles:true}));
    let note=f.querySelector('.calc-att');if(!note){note=document.createElement('p');note.className='calc-att';f.prepend(note)}
    note.textContent=h.value?'К заявке приложен расчёт: '+h.value+'.':'';
    shut();
    setTimeout(()=>{const l=L();if(l&&l.scrollTo)l.scrollTo(blk,{offset:-80});else blk.scrollIntoView({behavior:'smooth'});
      setTimeout(()=>{const n=f.querySelector('input[name=name]');n&&n.focus({preventScroll:true})},900)},450);
  });
  prods.forEach(p=>{
    const c=p.querySelector('.calc-chk'),m=p.querySelector('.calc-more');
    c.addEventListener('click',()=>{c.setAttribute('aria-pressed',p.classList.toggle('on'));calc()});
    m.addEventListener('click',()=>m.setAttribute('aria-expanded',p.classList.toggle('open')));
  });
  calc();
  if(pending)open();
})();
