/* калькулятор: подгружает разметку calc.html и включает панель */
(async()=>{
  if(!document.getElementById('calc')){
    const base=document.currentScript?document.currentScript.src:'';
    const r=await fetch(new URL('calc.html',base||location.href));
    document.body.insertAdjacentHTML('beforeend',await r.text());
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
    setTimeout(()=>{scrim.hidden=true},500);back&&back.focus&&back.focus()};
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
    const a=parseInt(area.value,10)||0;
    pres.forEach(b=>b.classList.toggle('on',+b.dataset.a===a));
    const n=prods.filter(p=>p.classList.contains('on')).length;
    box.querySelector('#calcHint').textContent=n?`площадь ${a} м², класс ${['S','M','L','XL'][ct]}, выбрано разделов: ${n}. Цены подставляются позже — структура готова.`:'Выберите хотя бы один раздел.';
  };
  tiers.forEach((b,i)=>b.addEventListener('click',()=>{ct=i;calc()}));
  depth.forEach((b,i)=>b.addEventListener('click',()=>{cd=i;calc()}));
  pres.forEach(b=>b.addEventListener('click',()=>{area.value=b.dataset.a;calc()}));
  area.addEventListener('input',calc);
  prods.forEach(p=>{
    const c=p.querySelector('.calc-chk'),m=p.querySelector('.calc-more');
    c.addEventListener('click',()=>{c.setAttribute('aria-pressed',p.classList.toggle('on'));calc()});
    m.addEventListener('click',()=>m.setAttribute('aria-expanded',p.classList.toggle('open')));
  });
  calc();
})();
