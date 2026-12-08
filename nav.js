/* навигация между страницами прототипа: ссылки шапки и подвала + переключатель страниц */
(()=>{
  const me=document.currentScript;
  const base=new URL('.',me?me.src:location.href);
  const go=p=>new URL(p,base).href;
  const PAGES=[['главная','index.html'],['проекты','proekty/index.html'],['кейсы по сценарию','kejsy/index.html'],['новости','novosti/index.html'],['новость','news/index.html'],['контакты','kontakty/index.html']];
  const SLIDE={'мир навигационного приборостроения':'kejsy/index.html#epribor','история русской нефти':'kejsy/index.html#lukoil','музей истории денег':'kejsy/index.html#istoriya-deneg','у каждого свой петербург':'kejsy/index.html#gps'};
  const BY_TEXT={'смотреть все кейсы':'proekty/index.html','создание музеев':'muzei/index.html','компания':'index.html','проекты':'proekty/index.html','все проекты':'proekty/index.html','← все проекты':'proekty/index.html','новости':'novosti/index.html','← все новости':'novosti/index.html','связаться':'kontakty/index.html'};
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
.mnu .mc{position:absolute;left:20px;bottom:20px;width:calc(var(--ct,42.5vw) - 44px);display:grid;gap:8px;opacity:0;transition:opacity .6s .5s}
.mnu .mc a{color:#fff;text-decoration:none;font:400 clamp(28px,2.78vw,40px)/1 Inter,sans-serif;transition:opacity .3s}
.mnu .mc a:hover{opacity:.55}
.mnu .mc span{color:rgba(255,255,255,.6)}
.mnu .ms{position:absolute;left:var(--ct,42.5vw);bottom:20px;display:flex;gap:24px;opacity:0;transition:opacity .6s .5s}
.mnu .ms a{color:#fff;text-decoration:none;transition:opacity .3s}.mnu .ms a:hover{opacity:.55}
html.mopen .mnu .mc,html.mopen .mnu .ms{opacity:1}
html.mopen{overflow:hidden}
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
  const set=on=>{document.documentElement.classList.toggle('mopen',on);b.setAttribute('aria-expanded',on);b.setAttribute('aria-label',on?'Закрыть меню':'Меню');const l=L();l&&(on?l.stop&&l.stop():l.start&&l.start());if(on)setTimeout(()=>m.querySelector('a').focus({preventScroll:true}),400);};
  window.__closeMenu=()=>set(false);
  /* один попап за раз: открытие меню закрывает калькулятор */
  b.addEventListener('click',()=>{const H=document.documentElement;if(!H.classList.contains('mopen')&&H.classList.contains('calc-open'))document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}));set(!H.classList.contains('mopen'))});
  /* любая другая кнопка калькулятора (футер, страницы) закрывает меню */
  document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-calc]');if(a&&!m.contains(a)&&document.documentElement.classList.contains('mopen'))set(false)},true);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.documentElement.classList.contains('mopen')){set(false);b.focus()}});
  m.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;
    if(a.hasAttribute('data-mcalc')){e.preventDefault();e.stopImmediatePropagation();set(false);const c=nav.querySelector('[data-calc]');setTimeout(()=>c&&c.click(),350);return}
    const h=a.getAttribute('href')||'';if(h.endsWith('#')||h.includes('#')&&new URL(h).pathname===location.pathname){set(false)}
  });
})();
/* силовая линия «обсудить проект» (колонка --cl): контакты в футере начинаются по её левому краю — чистым CSS, без замеров */
(function(){
  const st=document.createElement('style');st.textContent='@media(min-width:901px){.f9-con{font-size:clamp(14px,1.39vw,20px);line-height:1.4;white-space:nowrap}.f9-con .f9-mail{font-size:clamp(22px,2.22vw,32px);line-height:1.25}}';document.head.appendChild(st);
  /* сдвиг контактов = разница между левым краем «обсудить проект» и контактов; сверяем каждый кадр */
  (function f(){const c=document.querySelector('a.cta'),k=document.querySelector('.f9-con');
    if(c&&k&&innerWidth>900){const rg=document.createRange();rg.selectNodeContents(c);const cr=rg.getBoundingClientRect(),kr=k.getBoundingClientRect(),d=cr.left-kr.left;
      if(Math.abs(d)>.5&&kr.width){const sc=k.offsetWidth/kr.width;k.style.marginLeft=((parseFloat(getComputedStyle(k).marginLeft)||0)+d*sc)+'px'}}
    else if(k)k.style.marginLeft='';
    requestAnimationFrame(f)})();
})();

/* «сделано в REB8T» — в нижней строке футера, мелко, в колонке «обсудить проект» (между копирайтом и «наверх») */
(function(){
  const bot=document.querySelector('.f9-bot');if(!bot||document.querySelector('.f9-made'))return;
  const st=document.createElement('style');st.textContent='.f9-bot{align-items:baseline}'+
    '@media(min-width:901px){.f9-bot{grid-template-columns:calc(var(--c3) - var(--g) - var(--gut)) calc(var(--ct) - var(--c3) - var(--gut)) calc(var(--cl) - var(--ct) - var(--gut)) 1fr auto!important}}'+
    '.f9-made{margin:0;font:500 12px/16px Inter,sans-serif;color:rgba(255,255,255,.6)}.f9-made a{color:inherit;text-decoration:none;transition:color .3s}.f9-made a:hover{color:#fff;opacity:1}'+
    '@media(max-width:900px){.f9-made{order:9}}';document.head.appendChild(st);
  const m=document.createElement('p');m.className='f9-made';m.innerHTML='<a href="https://rebooot.me" target="_blank" rel="noopener">сделано в REB8T</a>';
  const top=bot.querySelector('#toTop');top?bot.insertBefore(m,top):bot.appendChild(m);
  // в узком окне просмотра шапка перестраивается — держим начало строки точно под текстом «обсудить проект»
  (function f(){const c=document.querySelector('a.cta');
    if(c&&innerWidth>900){const rg=document.createRange();rg.selectNodeContents(c);const cr=rg.getBoundingClientRect();const a=m.firstChild;const ar=a.getBoundingClientRect(),d=cr.left-ar.left;
      if(Math.abs(d)>.5&&ar.width){m.style.marginLeft=((parseFloat(m.style.marginLeft)||0)+d)+'px'}}
    else m.style.marginLeft='';
    requestAnimationFrame(f)})();
})();
/* мобильная версия: общие поправки для всех страниц (≤900px) */
(function(){const st=document.createElement('style');st.id='mob-common';st.textContent='@media(max-width:900px){html{overflow-x:clip}.filters .chip{flex:none}.nhead h1{max-width:none!important;font-size:44px!important;line-height:1!important}.ncut{max-width:none!important}.cta-row input{flex:none!important;height:56px!important;border-right:1px solid rgba(255,255,255,.7)!important}.cta-row button{height:56px}.filters{scrollbar-width:none}.filters::-webkit-scrollbar{display:none}}';document.head.appendChild(st)})();
