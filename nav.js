window.ASCREEN_BUILD='20261231-1030'; // версия сборки: совпадает с <meta name="build"> и ?v= у общих файлов
/* На dev заявка проверяется только внутри браузера. */
(()=>{
  const form=document.querySelector('#ctaBlock form#mzForm[method="dialog"]');
  if(!form)return;
  const {name,email,tel,ok}=form.elements;
  const msg=form.querySelector('#mzMsg'),initial=msg.textContent;
  let checked=false;
  const digits=()=>tel.value.replace(/\D/g,'').replace(/^[78](?=\d{10}$)/,'');
  const validPhone=()=>/^\+?[\d ()-]+$/.test(tel.value.trim())&&digits().length===10;
  tel.addEventListener('blur',()=>{
    if(validPhone())tel.value=digits().replace(/^(\d{3})(\d{3})(\d{2})(\d{2})$/,'+7 ($1) $2-$3-$4');
  });
  const reset=()=>{
    checked=false;
    form.querySelectorAll('[aria-invalid]').forEach(el=>{el.removeAttribute('aria-invalid');el.removeAttribute('aria-errormessage')});
    msg.classList.remove('err');
    if(msg.textContent!==initial)msg.textContent=initial;
  };
  form.addEventListener('input',reset);
  form.addEventListener('reset',reset);
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(checked)return;
    const error=(field,text)=>{
      msg.classList.add('err');
      msg.textContent=text;
      field.setAttribute('aria-invalid','true');
      field.setAttribute('aria-errormessage',msg.id);
      field.focus();
    };
    if(!name.value.trim())return error(name,'Укажите имя.');
    if(!email.value&&!tel.value.trim())return error(email,'Укажите почту или телефон.');
    if(email.value&&(!email.validity.valid||!/@[^@]+\.[^@.]+$/.test(email.value)))return error(email,'Проверьте адрес почты.');
    if(tel.value.trim()&&!validPhone())return error(tel,'Проверьте номер телефона. После +7 должно быть 10 цифр.');
    if(!ok.checked)return error(ok,'Отметьте согласие на обработку данных.');
    checked=true;
    msg.classList.remove('err');
    msg.textContent='Проверка пройдена. Тестовая заявка не отправлена.';
    document.dispatchEvent(new CustomEvent('ascreen:form-checked'));
  });
  form.querySelector('button[type="submit"]').disabled=false;
})();
/* навигация между страницами прототипа: ссылки шапки и подвала + переключатель страниц */
(()=>{
  const me=document.currentScript;
  const base=new URL('.',me?me.src:location.href);
  const go=p=>new URL(p,base).href;
  const PAGES=[['главная','index.html'],['проекты','proekty/index.html'],['кейсы по сценарию','kejsy/index.html'],['новости','novosti/index.html'],['новость','news/index.html'],['контакты','kontakty/index.html'],['о нас','kompaniya/index.html']];
  const SLIDE={'мир навигационного приборостроения':'kejsy/index.html#epribor','история русской нефти':'kejsy/index.html#lukoil','музей истории денег':'kejsy/index.html#istoriya-deneg','у каждого свой петербург':'kejsy/index.html#gps'};
  const BY_TEXT={'смотреть все кейсы':'proekty/index.html','создание музеев':'muzei/index.html','компания':'kompaniya/index.html','о нас':'kompaniya/index.html','проекты':'proekty/index.html','все проекты':'proekty/index.html','← все проекты':'proekty/index.html','новости':'novosti/index.html','← все новости':'novosti/index.html','связаться':'kontakty/index.html'};
  const BY_HREF={'https://ascreen.ru/fakel':'kejsy/index.html#fakel','https://ascreen.ru/vef-25':'kejsy/index.html#vef-25','https://ascreen.ru/spbgu':'kejsy/index.html#spbgu','https://ascreen.ru/sibur':'kejsy/index.html#sibur','https://ascreen.ru/fizika':'kejsy/index.html#fizika','https://ascreen.ru/water-academy':'kejsy/index.html#water-academy','https://ascreen.ru/gps-integration':'kejsy/index.html#gps-integration','https://ascreen.ru/vehf-24':'kejsy/index.html#vef-24','https://ascreen.ru/boldino':'kejsy/index.html#boldino','https://ascreen.ru/vystavka-rossiya':'kejsy/index.html#vystavka-rossiya','https://ascreen.ru/schneider-electric':'kejsy/index.html#schneider-electric','https://ascreen.ru/bks-global-markets':'kejsy/index.html#bks','https://ascreen.ru/ofis-tgk-1':'kejsy/index.html#tgk-1','https://ascreen.ru/gk-diksi':'kejsy/index.html#diksi','https://ascreen.ru/jetbrains':'kejsy/index.html#jetbrains','https://ascreen.ru/teatr-opery-i-baleta':'kejsy/index.html#teatr-chelyabinsk','https://ascreen.ru/staraya-ladoga':'kejsy/index.html#staraya-ladoga','https://ascreen.ru/muzej-hleba':'kejsy/index.html#muzej-hleba','https://ascreen.ru/nazarbaev-centr':'kejsy/index.html#nazarbaev','https://ascreen.ru/odk-klimov':'kejsy/index.html#odk-klimov','https://ascreen.ru/gazprom-transgaz-tomsk':'kejsy/index.html#transgaz-tomsk','https://ascreen.ru/irkutskaya-neftyanaya-kompaniya':'kejsy/index.html#ink','https://ascreen.ru/muzej-vody':'kejsy/index.html#muzej-vody','https://ascreen.ru/dom-aviatorov':'kejsy/index.html#dom-aviatorov','https://ascreen.ru/istoriya-deneg':'kejsy/index.html#istoriya-deneg','https://ascreen.ru/proekty':'proekty/index.html','https://ascreen.ru/gps-museum':'kejsy/index.html#gps',
    'https://ascreen.ru/epribor':'kejsy/index.html#epribor','https://ascreen.ru/10line':'kejsy/index.html#spbgu-zal','https://ascreen.ru/hayoda':'kejsy/index.html#hayoda','https://ascreen.ru/muzej-lukojl':'kejsy/index.html#lukoil'};
  const target=a=>{
    if(a.hasAttribute('data-calc'))return null;
    const t=a.textContent.replace(/\s+/g,' ').trim(), h=a.getAttribute('href')||'';
    if(a.classList.contains('logo'))return 'index.html';
    if(a.classList.contains('cs-slide'))return SLIDE[(a.getAttribute('aria-label')||'').trim()]||null;
    if(a.classList.contains('cta')&&h==='#')return 'kontakty/index.html';
    if(BY_HREF[h.replace(/\/$/,'')])return BY_HREF[h.replace(/\/$/,'')];
    if((h.startsWith('#')||h.startsWith('https://ascreen.ru/proekty'))&&BY_TEXT[t])return BY_TEXT[t];
    return null;
  };
  /* перехват кликов: срабатывает и для карточек, которые дорисовываются скриптом */
  document.addEventListener('click',e=>{
    const a=e.target.closest&&e.target.closest('a');if(!a)return;
    const p=target(a);if(!p)return;
    e.preventDefault();e.stopImmediatePropagation();location.href=go(p);
  },true);
  /* подсказка в статусной строке: настоящие адреса у статичных ссылок */
  document.querySelectorAll('a[href]').forEach(a=>{const p=target(a);if(p){a.href=go(p);a.removeAttribute('target')}});

})();

/* вариант шапки: основные пункты меню свёрнуты в бургер. Переключение — в «страницы ↑», выбор запоминается */
(()=>{
  const KEY='ascreenHdr';
  const q=new URLSearchParams(location.search).get('hdr');
  if(q){try{localStorage.setItem(KEY,q)}catch(e){}}
  let mode='burger';try{mode=localStorage.getItem(KEY)||'burger'}catch(e){}
  const hdr=document.querySelector('.hdr'),nav=hdr&&hdr.querySelector('.nav');
  if(!hdr||!nav)return;
  const css=document.createElement('style');
  css.textContent=`
html.hb .hdr .nav,html.hb .hdr .down{display:none!important}
.burger{display:none;margin-left:auto;margin-right:0;width:52px;height:52px;border:0;background:none;color:inherit;cursor:pointer;position:relative;pointer-events:auto}
html.hb .burger{display:block}
:root{--gut:24px;--ct:calc(652.889 * var(--k,1px));--cc:calc(969.333 * var(--k,1px));--cl:calc(1127.556 * var(--k,1px));--c3:calc(336.444 * var(--k,1px));--colw:calc((100vw - 40px - 8 * 24px) / 9)}
/* шапка S9: логотип · презентация (кол. 3) · калькулятор (кол. 5) · обсудить проект (кол. 8) · бургер у правого поля */
@media(min-width:901px){
html.hb .cta{top:29px!important;left:var(--cl)!important;right:auto!important;height:22px!important;padding:0!important;background:none!important;color:#fff!important;mix-blend-mode:difference!important;transition:opacity .3s!important}
html.hb .cta span{mix-blend-mode:normal!important}
html.hb .cta:hover{opacity:.55;background:none!important}
html.calc-open.hb .cta,html.mopen.hb .cta{mix-blend-mode:normal!important;color:#101010!important}
html.mopen.hb .cta{color:#fff!important}
/* главная: подписи кейса и название — как в макете S9/Case meta */
.c-y{left:var(--g)!important}.c-k{left:var(--c3)!important}.c-t{left:var(--ct)!important}.c-c{left:var(--cl)!important}
.c-n{left:auto!important;right:var(--g)!important;text-align:right}.c-n span{text-align:right}.c-n span.up{left:auto!important;right:0;width:100%}
.cs-t{font:400 clamp(44px,6.95vw,100px)/.9 Inter,sans-serif!important;letter-spacing:-.03em!important;max-width:calc(1154 * var(--k,1px));margin:0 auto!important}
}
.hlink{display:none;position:absolute;top:50%;transform:translateY(-50%);white-space:nowrap;pointer-events:auto;transition:opacity .3s}
.hlink:hover{opacity:.55}
html.hb .hlink{display:block}
.hlink.pres{left:var(--c3)}.hlink.hcalc{left:var(--ct)}
.burger i{position:absolute;left:15px;right:15px;height:1px;background:currentColor;transition:transform .5s var(--io,cubic-bezier(.76,0,.24,1)),top .5s var(--io,cubic-bezier(.76,0,.24,1))}
.burger i:nth-child(1){top:21px}.burger i:nth-child(2){top:29px}
html.mopen .burger i:nth-child(1){top:25px;transform:rotate(45deg)}
html.mopen .burger i:nth-child(2){top:25px;transform:rotate(-45deg)}
html.mopen .hdr{mix-blend-mode:normal!important;color:#fff!important}
html.mopen .cta{mix-blend-mode:normal!important;background:none!important;color:#fff!important}
html.mopen .cta span{mix-blend-mode:normal!important}
.mnu{position:fixed;inset:0;z-index:19;background:var(--red,#FF1D2E);color:#fff;clip-path:inset(15px 20px calc(100% - 67px) calc(100% - 72px));transition:clip-path .9s var(--io,cubic-bezier(.76,0,.24,1)),visibility 0s .9s;visibility:hidden;font:500 14px/22px Inter,system-ui,sans-serif}
html.mopen .mnu{clip-path:inset(0 0 0 0);visibility:visible;transition:clip-path .9s var(--io,cubic-bezier(.76,0,.24,1))}
.mnu ol{position:absolute;left:var(--ct,42.5vw);right:20px;top:140px;margin:0;padding:0;list-style:none;counter-reset:m}
.mnu li{overflow:hidden}
.mnu li a{display:flex;align-items:baseline;gap:var(--gut,24px);padding:8px 0;font:400 clamp(36px,4.17vw,60px)/1 Inter,sans-serif;color:#fff;text-decoration:none;transform:translateY(-110%);transition:transform .8s var(--p3,cubic-bezier(.215,.61,.355,1)),color .3s}
/* калькулятор разворачивается сверху вниз от кнопки в шапке */
.calc{transform:none!important;clip-path:inset(0 0 100% 0);transition:clip-path .8s var(--io,cubic-bezier(.76,0,.24,1)),visibility 0s .8s!important}
.calc.on{clip-path:inset(0 0 0 0);transition:clip-path .8s var(--io,cubic-bezier(.76,0,.24,1))!important}
html.mopen .mnu li a{transform:none;transition-delay:calc(.25s + var(--i) * 50ms),0s}
.mnu li a:hover{color:#101010}
.mnu li a[aria-current]{color:rgba(255,255,255,.6)}
.mnu .mc{position:absolute;left:20px;bottom:20px;width:calc(var(--ct,42.5vw) - 44px);display:grid;gap:12px;opacity:0;transition:opacity .6s .5s}
.mnu .mc a{color:#fff;text-decoration:none;font:400 clamp(18px,1.67vw,24px)/32px Inter,sans-serif;transition:opacity .3s}
.mnu .mc a:hover{opacity:.55}
.mnu .mc span{color:rgba(255,255,255,.6)}
.mnu .ms{position:absolute;left:var(--ct,42.5vw);bottom:20px;display:flex;gap:24px;opacity:0;transition:opacity .6s .5s}
.mnu .ms a{color:#fff;text-decoration:none;transition:opacity .3s}.mnu .ms a:hover{opacity:.55}
html.mopen .mnu .mc,html.mopen .mnu .ms{opacity:1}
html.mopen{overflow:hidden}
@media(max-width:375px){html.hb .hdr .logo svg{width:clamp(94px,calc(100vw - 228px),142px)!important;height:auto!important}}
@media(max-width:900px){html.hb .cta{left:auto!important;right:calc(var(--g,20px) + 52px + 8px)!important;top:29px!important;height:22px!important;padding:0!important;background:none!important;color:#fff!important;mix-blend-mode:difference!important}html.hb .cta span{mix-blend-mode:normal!important}html.mopen.hb .cta{mix-blend-mode:normal!important}.hlink{display:none!important}.mnu ol{left:20px;top:110px}.mnu .mc{display:none}.mnu .ms{left:20px}}
`;
  document.head.appendChild(css);
  if(mode==='burger')document.documentElement.classList.add('hb');
  /* кнопка */
  const b=document.createElement('button');b.type='button';b.className='burger';b.setAttribute('aria-label','Меню');b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','mnu');b.innerHTML='<i></i><i></i>';
  const down=hdr.querySelector('.down');down?hdr.insertBefore(b,down):hdr.appendChild(b);
  const pres=document.createElement('a');pres.className='hlink pres';pres.href='#';pres.textContent='презентация';pres.title='PDF-презентация — файл ещё не добавлен';
  const hc=document.createElement('a');hc.className='hlink hcalc';hc.href='#';hc.textContent='калькулятор';
  hc.addEventListener('click',e=>{e.preventDefault();const c=nav.querySelector('[data-calc]');const wasM=document.documentElement.classList.contains('mopen');if(wasM)window.__closeMenu&&window.__closeMenu();setTimeout(()=>c&&c.click(),wasM?350:0)});
  hdr.appendChild(pres);hdr.appendChild(hc);
  /* панель: пункты те же, что в шапке */
  const m=document.createElement('div');m.className='mnu';m.id='mnu';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','Меню');m.setAttribute('data-lenis-prevent','');
  const items=[...nav.querySelectorAll('a')];
  m.innerHTML=`<ol>${items.map((a,i)=>`<li><a href="${a.href}" style="--i:${i}"${a.hasAttribute('data-calc')?' data-mcalc':''}${a.getAttribute('aria-current')?' aria-current="page"':''}>${a.textContent.trim()}</a></li>`).join('')}</ol>
<div class="mc"><a href="tel:+78124570862">+7 (812) 457-08-62</a><a href="tel:+74951330163">+7 (495) 133-01-63</a><a href="mailto:info@ascreen.ru">info@ascreen.ru</a></div>
<div class="ms"><a href="https://t.me/ascreengroup" target="_blank" rel="noopener">Telegram</a><a href="https://vk.com/ascreen" target="_blank" rel="noopener">VK</a><a href="https://rutube.ru/channel/49380340/" target="_blank" rel="noopener">Rutube</a></div>`;
  document.body.appendChild(m);
  const L=()=>{try{return typeof lenis!=='undefined'?lenis:null}catch(e){return null}};
  const set=on=>{document.documentElement.classList.toggle('mopen',on);b.setAttribute('aria-expanded',on);b.setAttribute('aria-label',on?'Закрыть меню':'Меню');const l=L();l&&(on?l.stop&&l.stop():l.start&&l.start());if(on)setTimeout(()=>{if(document.documentElement.classList.contains('mopen'))m.querySelector('a').focus({preventScroll:true})},400);};
  window.__closeMenu=()=>set(false);
  /* один попап за раз: открытие меню закрывает калькулятор */
  b.addEventListener('click',()=>{const H=document.documentElement;if(!H.classList.contains('mopen')&&H.classList.contains('calc-open'))document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));set(!H.classList.contains('mopen'))});
  /* Переход к заявке закрывает перекрывающие её панели. */
  document.addEventListener('click',e=>{
    const a=e.target.closest?.('[data-calc], #ctaTop');
    if(!a||m.contains(a))return;
    if(document.documentElement.classList.contains('mopen'))set(false);
    if(a.id==='ctaTop'&&document.documentElement.classList.contains('calc-open'))document.querySelector('#calc [data-calc-close]')?.click();
  },true);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.documentElement.classList.contains('mopen')){set(false);b.focus()}});
  m.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;
    if(a.hasAttribute('data-mcalc')){e.preventDefault();e.stopImmediatePropagation();set(false);const c=nav.querySelector('[data-calc]');setTimeout(()=>c&&c.click(),350);return}
    const h=a.getAttribute('href')||'';if(h.endsWith('#')||h.includes('#')&&new URL(h).pathname===location.pathname){set(false)}
  });
})();
/* футер по макету: адрес — поле, разделы — колонки «презентация» и «калькулятор», контакты прижаты к правому краю
   (почта первой, все строки одного размера); в нижней строке «сделано в REB8T» — справа (кнопки «наверх» нет) */
(function(){
  const st=document.createElement('style');st.textContent=
    '@media(min-width:901px){.f9-top{grid-template-columns:calc(336 * var(--k) - 44px) calc(317.333 * var(--k) - 24px) calc(316 * var(--k) - 24px) 1fr!important;column-gap:24px!important}'+
    '.f9-con{justify-self:end;align-items:flex-end;text-align:right;margin-left:0!important;gap:12px!important;font:400 clamp(18px,1.67vw,24px)/32px Inter,sans-serif!important;white-space:nowrap}'+
    '.f9-con .f9-mail{font:inherit!important}'+
    '.f9-bot{grid-template-columns:calc(336 * var(--k) - 44px) calc(317.333 * var(--k) - 24px) calc(316 * var(--k) - 24px) 1fr!important;column-gap:24px!important}.f9-made{justify-self:end;text-align:right}}'+
    '.f9-bot{align-items:baseline}'+
    '.f9-made{margin:0;font:500 14px/22px Inter,sans-serif;color:rgba(255,255,255,.7)}.f9-made a{color:inherit;text-decoration:none;transition:opacity .3s}.f9-made a:hover{opacity:.55}'+
    '@media(max-width:900px){.f9-made{order:9}.f9-con .f9-mail{font-size:24px}}';
  document.head.appendChild(st);
  const k=document.querySelector('.f9-con');if(k){const m=k.querySelector('.f9-mail');if(m&&k.firstElementChild!==m)k.insertBefore(m,k.firstElementChild);k.style.marginLeft=''}
  const bot=document.querySelector('.f9-bot');if(bot&&!document.querySelector('.f9-made')){
    const m=document.createElement('p');m.className='f9-made';m.innerHTML='<a href="https://rebooot.me" target="_blank" rel="noopener">сделано в REB8T</a>';
    const tt=bot.querySelector('#toTop');if(tt)tt.remove();bot.appendChild(m);}
})();
/* мобильная версия: общие поправки для всех страниц (≤900px) */
(function(){const st=document.createElement('style');st.id='mob-common';st.textContent='@media(max-width:900px){html{overflow-x:clip}.filters .chip{flex:none}.nhead h1{max-width:none!important;font-size:44px!important;line-height:1!important}.ncut{max-width:none!important}.cta-row input{flex:none!important;height:56px!important;border-right:1px solid rgba(255,255,255,.7)!important}.cta-row button{height:56px}.filters{scrollbar-width:none}.filters::-webkit-scrollbar{display:none}}';document.head.appendChild(st)})();

/* плавная смена фона по скроллу между белыми и чёрными блоками:
   у блоков на стыке «светлый ↔ тёмный» свой фон снимается, цвет фона страницы плавно перетекает
   из одного в другой, пока граница блоков проходит через середину экрана */
(function(){
  if(window.__bgfx)return;window.__bgfx=1;
  const rgb=c=>{const m=(c||'').match(/[\d.]+/g);if(!m||m.length<3||(m.length>3&&+m[3]<.9))return null;return[+m[0],+m[1],+m[2]]};
  const lum=c=>(.299*c[0]+.587*c[1]+.114*c[2])/255;
  const host=el=>{if(rgb(getComputedStyle(el).backgroundColor))return el;const ch=el.firstElementChild;
    if(ch&&ch.offsetHeight>=el.offsetHeight*.4&&rgb(getComputedStyle(ch).backgroundColor))return ch;return null};
  const ok=el=>el&&!/^(SCRIPT|STYLE|LINK|TEMPLATE|MAIN|FOOTER)$/.test(el.tagName)&&el.offsetHeight>60&&getComputedStyle(el).position!=='fixed';
  const WHITE=[255,255,255];
  let seq=[],base=WHITE;
  function build(){
    base=rgb(getComputedStyle(document.body).backgroundColor)||WHITE;
    const lists=[];const m=document.querySelector('main');if(m)lists.push([...m.children]);lists.push([...document.body.children]);
    // все блоки верхнего уровня идут в последовательность; фон снимается у белых/светлых и чёрных — иначе их собственный фон
    // остаётся «заплаткой» поверх перетекающего фона страницы (швы). Переход есть, только если на странице есть стык светлый↔тёмный
    const mark=new Map();let pair=false;
    lists.forEach(arr=>{const els=arr.filter(ok);
      els.forEach(e=>{if(mark.has(e))return;const h=host(e),c=h?rgb(getComputedStyle(h).backgroundColor):base,l=lum(c);
        mark.set(e,{el:e,h:(l>.85||l<.15)?h:null,c,keep:!(l>.85||l<.15)})});
      for(let k=0;k<els.length-1;k++){const la=lum(mark.get(els[k]).c),lb=lum(mark.get(els[k+1]).c);if((la>.85&&lb<.15)||(la<.15&&lb>.85))pair=true}});
    if(!pair)return;
    for(const [e,o] of mark)if(o.keep)mark.delete(e);
    if(!mark.size)return;
    seq=[...mark.values()].sort((x,y)=>x.el.compareDocumentPosition(y.el)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1);
    seq.forEach(o=>{if(o.h)o.h.style.backgroundColor='transparent'});
    document.documentElement.style.backgroundColor='';document.body.style.transition='none';
    tick();
  }
  const mix=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')})`;
  const sm=t=>t*t*(3-2*t);
  let raf=0;
  function tick(){raf=0;if(!seq.length)return;const H=innerHeight,mid=H*.5,span=H*.6;
    // цвет блока, который сейчас в середине экрана; рядом с границей двух соседних — смесь их цветов
    let col=null;
    for(let i=0;i<seq.length;i++){const r=seq[i].el.getBoundingClientRect();
      if(r.top<=mid&&r.bottom>mid){col=seq[i].c;
        const nx=seq[i+1],pv=seq[i-1];
        if(nx){const t=(mid+span/2-r.bottom)/span;if(t>0&&nx.el.getBoundingClientRect().top-r.bottom<H*.5){col=mix(seq[i].c,nx.c,sm(Math.min(1,t)));break}}
        if(pv){const t=(r.top-(mid-span/2))/span;if(t>0&&r.top-pv.el.getBoundingClientRect().bottom<H*.5){col=mix(seq[i].c,pv.c,sm(Math.min(1,t)));break}}
        col=`rgb(${col.join(',')})`;break}}
    if(!col){ // середина экрана в промежутке между блоками: берём ближайший
      let best=null,bd=1e9;for(const o of seq){const r=o.el.getBoundingClientRect(),d=Math.min(Math.abs(r.top-mid),Math.abs(r.bottom-mid));if(d<bd){bd=d;best=o}}
      col=`rgb(${(best?best.c:base).join(',')})`}
    document.body.style.backgroundColor=col;
  }
  addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(tick)},{passive:true});
  addEventListener('resize',()=>{if(!raf)raf=requestAnimationFrame(tick)});
  const go=()=>setTimeout(build,60);
  if(document.readyState==='complete')go();else addEventListener('load',go);
})();

/* светлая тема бывших чёрных блоков: внутри них белый текст, белые рамки и иконки перекрашиваются в чёрный
   (с той же прозрачностью); белые кнопки становятся чёрными с белым текстом; чёрные кнопки не трогаем */
(function(){
  const SEL='.aw,.mz-form,.mz-dark,.cta-block,.ab-geo,.mz-build,.mz-strip,.calc-total';
  const rgba=c=>{const m=(c||'').match(/[\d.]+/g);if(!m||m.length<3)return null;return[+m[0],+m[1],+m[2],m.length>3?+m[3]:1]};
  const lum=c=>(.299*c[0]+.587*c[1]+.114*c[2])/255;
  const ink=a=>`rgba(16,16,16,${a})`;
  function walk(el,dark){
    if(/^(IMG|VIDEO|CANVAS|SCRIPT|STYLE|PICTURE)$/.test(el.tagName)||el.closest('.mz-fill'))return;
    const cs=getComputedStyle(el),bg=rgba(cs.backgroundColor);
    if(bg&&bg[3]>.5){const l=lum(bg);
      if(l<.3&&!el.matches(SEL))dark=true; // своя тёмная плашка — содержимое оставляем светлым
      else if(l>.85&&!el.matches(SEL)&&el!==document.body&&!(el.tagName==='INPUT'&&/checkbox|radio/.test(el.type))&&!el.closest('.push')){
        if(el.offsetWidth<900){el.classList.add('lt-inv');dark=true}}}
    if(!dark){
      const c=rgba(cs.color);if(c&&lum(c)>.75)el.style.setProperty('color',ink(c[3]),'important');
      ['Top','Right','Bottom','Left'].forEach(s=>{if(parseFloat(cs['border'+s+'Width'])>0){const b=rgba(cs['border'+s+'Color']);if(b&&lum(b)>.75&&b[3]>0)el.style.setProperty('border-'+s.toLowerCase()+'-color',ink(b[3]),'important')}});
      if(el instanceof SVGElement){const f=rgba(cs.fill);if(f&&lum(f)>.75)el.style.setProperty('fill',ink(f[3]),'important');const st=rgba(cs.stroke);if(st&&lum(st)>.75)el.style.setProperty('stroke',ink(st[3]),'important')}
    }
    for(const ch of el.children)walk(ch,dark);
  }
  const css=document.createElement('style');css.id='lt-inv';
  css.textContent='html body .lt-inv.lt-inv{background-color:#101010!important;color:#fff!important;border-color:#101010!important;transition:background-color .3s,border-color .3s!important}'+
    'html body button.lt-inv.lt-inv:hover,html body a.lt-inv.lt-inv:hover{background-color:var(--red,#FF1D2E)!important;border-color:var(--red,#FF1D2E)!important}'+
    '.mz-form .mz-f button[type=submit]{min-width:round(down,calc(203 * var(--k,1px)),1px);padding:0 32px!important;margin-top:8px}'+
    'html body .mz-form .mz-ok input{outline:none!important;box-shadow:none!important;background-clip:padding-box!important;-webkit-tap-highlight-color:transparent}'+
    'html body .mz-form .mz-ok input:focus-visible{outline:1px solid #101010!important;outline-offset:3px!important}'+
    'html body .mz-form .mz-ok input{position:relative;overflow:visible}html body .mz-form .mz-f .mz-ok input:focus,html body .mz-form .mz-f .mz-ok input:checked{border-color:#101010!important}html body .mz-form .mz-ok input:checked::after{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:var(--red,#FF1D2E)!important}'+
    'html body .mz-form .mz-f input::placeholder,html body .mz-form .mz-f textarea::placeholder{color:#8c8c8c!important}'+
    '@media(max-width:900px){.mz-form .mz-f button[type=submit]{min-width:0}}';
  document.head.appendChild(css);
  css.textContent+='html body .aw .aw-btn.aw-btn{border-color:#101010!important;color:#101010!important}html body .aw .aw-btn.aw-btn:hover{background:#101010!important;color:#fff!important}';
  const run=()=>{document.querySelectorAll(SEL).forEach(r=>walk(r,false));document.querySelectorAll('.aw .aw-btn').forEach(b=>{b.removeAttribute('style');b.classList.remove('lt-inv')})};
  if(document.readyState==='complete')setTimeout(run,0);else addEventListener('load',()=>setTimeout(run,0));
  window.__lightRun=run;
})();

/* ховер кнопок: новый цвет заливки наезжает слева направо.
   Цвет ховера берётся из правил :hover в стилях страницы; цвет в покое фиксируется инлайном,
   поверх него растёт градиент цвета ховера (background-size 0 → 100%). */
(function(){
  const TAGS='button,a,[role=button],input[type=submit],input[type=button]';
  const SKIP='.pr-c,.calc button:not(.calc-btn):not(.btn):not(.btn-o)'; // карточки и переключатели состояний не трогаем
  const css=document.createElement('style');css.id='btn-wipe';
  css.textContent='html body .bw.bw.bw{background-repeat:no-repeat!important;background-position:left center!important;background-size:0% 100%!important;'+
    'transition:background-size .5s cubic-bezier(.76,0,.24,1),color .35s .1s,border-color .35s!important}'+
    'html body .bw.bw.bw:hover,html body .bw.bw.bw:focus-visible{background-size:100% 100%!important}'+
    '@media(prefers-reduced-motion:reduce){html body .bw.bw.bw{transition:none!important}}';
  document.head.appendChild(css);
  const empty=v=>!v||/^(initial|transparent|inherit|unset|none|rgba\(0, 0, 0, 0\))$/.test(v.trim());
  function hoverMap(){
    const map=new Map();
    const visit=rules=>{for(const r of rules){
      if(r.cssRules&&r.media){if(matchMedia(r.media.mediaText).matches)visit(r.cssRules);continue}
      if(!r.selectorText||!r.selectorText.includes(':hover'))continue;
      let bg=r.style.getPropertyValue('background-color'),imp=r.style.getPropertyPriority('background-color')==='important';
      if(!bg){const sh=r.style.getPropertyValue('background');if(sh&&!/url|gradient/.test(sh)){bg=sh.trim();imp=r.style.getPropertyPriority('background')==='important'}}
      if(!bg)continue;
      for(const sel of r.selectorText.split(/,(?![^(]*\))/)){
        if(!/:hover\s*$/.test(sel.trim()))continue; // только когда :hover на самой кнопке
        let base=sel.trim().replace(/:hover$/,'');
        try{document.querySelectorAll(base).forEach(el=>{if(!el.matches(TAGS)||el.matches(SKIP))return;const o=map.get(el);if(!o||imp||!o.imp)map.set(el,{bg,imp})})}catch(e){}
      }}};
    for(const s of document.styleSheets){try{visit(s.cssRules)}catch(e){}}
    return map;
  }
  function run(){
    hoverMap().forEach(({bg},el)=>{
      if(el.classList.contains('bw')||el.matches(':hover'))return;
      if(empty(bg))return;
      el.style.setProperty('transition','none','important');void el.offsetWidth; // цвет в покое без незавершённых переходов
      const rest=getComputedStyle(el).backgroundColor;el.style.removeProperty('transition');
      el.style.setProperty('background-color',rest,'important');
      el.style.setProperty('background-image',`linear-gradient(${bg},${bg})`,'important');
      el.classList.add('bw');
    });
  }
  const go=()=>setTimeout(run,120);
  if(document.readyState==='complete')go();else addEventListener('load',go);
  let t;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(run,300)}).observe(document.documentElement,{childList:true,subtree:true});
  window.__btnWipe=run;
})();

/* стрелки: символы ← → ↑ ↓ ↗ в тексте заменяются одной SVG-стрелкой с поворотом — форма везде одинаковая
   (в веб-шрифте Inter от Google нет ← → ↗, браузер брал их из системного шрифта, и они выглядели по-разному) */
(function(){
  const P='M1.5 8h12.2M9 3.3 13.7 8 9 12.7';
  const ROT={'→':0,'↗':-45,'↑':-90,'←':180,'↓':90};
  const RX=/[←→↑↓↗]/;
  const svgURL=r=>"url(\"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'><path d='${P}' fill='none' stroke='#000' stroke-width='1.4' transform='rotate(${r} 8 8)'/></svg>`)+"\")";
  const css=document.createElement('style');css.id='arr-css';
  css.textContent='.ar{display:inline-block;width:.86em;height:.86em;vertical-align:-.08em;overflow:visible;flex:none}'+
    '.ar path{fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:butt;stroke-linejoin:miter}'+
    'html body .tp-r .pv::after,html body .tch-cs a::after{content:"";width:.86em;height:.86em;vertical-align:-.08em;background:currentColor;'+
    '-webkit-mask:var(--ar) center/contain no-repeat;mask:var(--ar) center/contain no-repeat}'+
    'html body .tp-r .pv::after{--ar:'+svgURL(0)+';display:inline-block}html body .tch-cs a::after{--ar:'+svgURL(0)+';display:inline-block;transform:rotate(-45deg);transition:transform .3s,color .3s}'+
    /* текстовые ссылки (контакты, подвал, меню, «все новости», «← главная»): ховер/фокус/нажатие — красный вместо полупрозрачности; логотипы не трогаем */
    'html body :is(.kv a,a.big,a.lnk,.mgr .acts a,.f9 a,.ft-col a,.head .back,.crumb,.share a,.share button,.nlist a,.more-h a,.mnu .ms a,.mnu .mc a,.hlink,.f9-made a,a.all):not(.f9-logo,.ft-logo){transition:color .3s,opacity .3s}'+
    'html body :is(.kv a,a.big,a.lnk,.mgr .acts a,.f9 a,.ft-col a,.head .back,.crumb,.share a,.share button,.nlist a,.more-h a,.mnu .ms a,.mnu .mc a,.hlink,.f9-made a,a.all):not(.f9-logo,.ft-logo):is(:hover,:focus-visible,:active){color:var(--red,#FF1D2E);opacity:1}'+
    /* ссылки со стрелкой ↗: ховер/фокус/нажатие — текст красный, стрелка поворачивается в → */
    '.ar-ne{transform:rotate(-45deg);transition:transform .3s}.ar-c,html body .tch-cs a{transition:color .3s,opacity .3s}'+
    'html body :is(a,button):is(:hover,:focus-visible,:active) .ar-c,html body :is(a,button).ar-c:is(:hover,:focus-visible,:active),html body .tch-cs a:is(:hover,:focus-visible,:active),html body .tch-cs a:is(:hover,:focus-visible,:active)::after{color:var(--red,#FF1D2E)}'+
    'html body a.ar-c.ar-c:is(:hover,:focus-visible,:active),html body a:has(.ar-c):has(.ar-c):is(:hover,:focus-visible,:active),html body .tch-cs a:is(:hover,:focus-visible,:active){opacity:1}'+
    'html body :is(a,button):is(:hover,:focus-visible,:active) .ar-c>.ar-ne,html body :is(a,button).ar-c:is(:hover,:focus-visible,:active)>.ar-ne,html body .tch-cs a:is(:hover,:focus-visible,:active)::after{transform:rotate(0)}';
  document.head.appendChild(css);
  const mk=ch=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','ar');s.setAttribute('viewBox','0 0 16 16');s.setAttribute('aria-hidden','true');
    const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',P);if(ch==='↗')s.classList.add('ar-ne');else if(ROT[ch])p.setAttribute('transform','rotate('+ROT[ch]+' 8 8)');s.appendChild(p);return s};
  const BTN='.btn-o,.calc-btn,.btn,[class*="btn-"]';
  const mark=()=>document.querySelectorAll('.ar-ne').forEach(v=>{const t=v.closest('a,button');if(!t||t.matches(BTN))return;v.parentElement.classList.add('ar-c')});
  const SKIP=/^(SCRIPT|STYLE|TEXTAREA|INPUT|SELECT|OPTION|svg|NOSCRIPT|TITLE)$/i;
  function fix(root){
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const e=n.parentElement;if(!e||!RX.test(n.data))return 2;
      for(let a=e;a&&a!==document.body;a=a.parentElement){if(SKIP.test(a.tagName)||a.isContentEditable)return 2}return 1}});
    const list=[];let n;while(n=w.nextNode())list.push(n);
    list.forEach(n=>{const f=document.createDocumentFragment();n.data.split(/([←→↑↓↗])/).forEach(t=>{if(!t)return;f.appendChild(ROT[t]!==undefined?mk(t):document.createTextNode(t))});n.replaceWith(f)});
  }
  const go=()=>{fix(document.body);mark()};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
  let t;new MutationObserver(ms=>{if(ms.some(m=>m.type==='characterData'?RX.test(m.target.data):[...m.addedNodes].some(x=>RX.test(x.textContent||''))))
    {clearTimeout(t);t=setTimeout(go,30)}}).observe(document.body,{childList:true,subtree:true,characterData:true});
})();

/* мягкое раскрытие аккордеонов: все <details> на сайте и «состав» в калькуляторе.
   Высота анимируется через Web Animations; без анимации, если пользователь просил меньше движения. */
(function(){
  const RM=matchMedia('(prefers-reduced-motion: reduce)');
  const EASE='cubic-bezier(.22,.61,.36,1)',DUR=420;
  const css=document.createElement('style');css.id='acc-anim';
  css.textContent='.calc-prod.closing .calc-body{display:block!important}';
  document.head.appendChild(css);
  /* <details> */
  document.addEventListener('click',e=>{
    const s=e.target.closest('summary');if(!s||RM.matches)return;
    const d=s.parentElement;if(!d||d.tagName!=='DETAILS'||d.dataset.anim==='off'||d._busy)return;
    e.preventDefault();d._busy=true;
    const start=d.offsetHeight;d.style.overflow='hidden';
    const done=()=>{d.style.height='';d.style.overflow='';d._busy=false};
    if(!d.open){
      d.open=true;const end=d.scrollHeight;
      const a=d.animate({height:[start+'px',end+'px']},{duration:DUR,easing:EASE});a.onfinish=a.oncancel=done;
      [...d.children].filter(c=>c!==s).forEach(c=>c.animate({opacity:[0,1],transform:['translateY(-4px)','none']},{duration:DUR,easing:EASE}));
    }else{
      const end=s.offsetHeight+(parseFloat(getComputedStyle(d).paddingTop)||0)+(parseFloat(getComputedStyle(d).paddingBottom)||0)+(parseFloat(getComputedStyle(d).borderTopWidth)||0)+(parseFloat(getComputedStyle(d).borderBottomWidth)||0);
      const a=d.animate({height:[start+'px',end+'px']},{duration:DUR*.8,easing:EASE});
      a.onfinish=()=>{d.open=false;done()};a.oncancel=done;
    }
  },true);
  /* калькулятор: «состав» (.calc-more) раскрывает .calc-body — класс .open ставит код калькулятора, здесь только анимация */
  document.addEventListener('click',e=>{
    const m=e.target.closest('.calc-more');if(!m||RM.matches)return;
    const p=m.closest('.calc-prod'),b=p&&p.querySelector('.calc-body');if(!b)return;
    const wasOpen=p.classList.contains('open');
    if(wasOpen)p.classList.add('closing');
    requestAnimationFrame(()=>{
      b.style.overflow='hidden';
      const h=b.scrollHeight,fin=()=>{b.style.overflow='';p.classList.remove('closing')};
      if(!wasOpen){const a=b.animate({height:['0px',h+'px'],opacity:[0,1]},{duration:DUR,easing:EASE});a.onfinish=a.oncancel=fin}
      else{const a=b.animate({height:[h+'px','0px'],opacity:[1,0]},{duration:DUR*.8,easing:EASE});a.onfinish=a.oncancel=fin}
    });
  },true);
})();
