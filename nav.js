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
/* футер по макету: адрес — поле, разделы — колонки «презентация» и «калькулятор», контакты прижаты к правому краю
   (почта первой, все строки одного размера); в нижней строке «сделано в REB8T» — в колонке --cc, «наверх» — справа */
(function(){
  const st=document.createElement('style');st.textContent=
    '@media(min-width:901px){.f9-top{grid-template-columns:calc(336 * var(--k) - 44px) calc(317.333 * var(--k) - 24px) calc(316 * var(--k) - 24px) 1fr!important;column-gap:24px!important}'+
    '.f9-con{justify-self:end;align-items:flex-end;text-align:right;margin-left:0!important;gap:12px!important;font:400 clamp(18px,1.67vw,24px)/1.33 Inter,sans-serif!important;white-space:nowrap}'+
    '.f9-con .f9-mail{font:inherit!important}'+
    '.f9-bot{grid-template-columns:calc(336 * var(--k) - 44px) calc(317.333 * var(--k) - 24px) calc(316 * var(--k) - 24px) 1fr auto!important;column-gap:24px!important}}'+
    '.f9-bot{align-items:baseline}'+
    '.f9-made{margin:0;font:500 14px/22px Inter,sans-serif;color:rgba(255,255,255,.7)}.f9-made a{color:inherit;text-decoration:none;transition:opacity .3s}.f9-made a:hover{opacity:.55}'+
    '@media(max-width:900px){.f9-made{order:9}.f9-con .f9-mail{font-size:24px}}';
  document.head.appendChild(st);
  const k=document.querySelector('.f9-con');if(k){const m=k.querySelector('.f9-mail');if(m&&k.firstElementChild!==m)k.insertBefore(m,k.firstElementChild);k.style.marginLeft=''}
  const bot=document.querySelector('.f9-bot');if(bot&&!document.querySelector('.f9-made')){
    const m=document.createElement('p');m.className='f9-made';m.innerHTML='<a href="https://rebooot.me" target="_blank" rel="noopener">сделано в REB8T</a>';
    const top=bot.querySelector('#toTop');top?bot.insertBefore(m,top):bot.appendChild(m);}
})();
/* мобильная версия: общие поправки для всех страниц (≤900px) */
(function(){const st=document.createElement('style');st.id='mob-common';st.textContent='@media(max-width:900px){html{overflow-x:clip}.filters .chip{flex:none}.nhead h1{max-width:none!important;font-size:44px!important;line-height:1!important}.ncut{max-width:none!important}.cta-row input{flex:none!important;height:56px!important;border-right:1px solid rgba(255,255,255,.7)!important}.cta-row button{height:56px}.filters{scrollbar-width:none}.filters::-webkit-scrollbar{display:none}}';document.head.appendChild(st)})();

/* пиксельные переходы между белыми и чёрными блоками (референс cleverlee.com/about):
   на стыке белого и чёрного блока вставляется полоса из двух рядов крупных «пикселей» серых оттенков;
   при скролле клетки перещёлкивают оттенки. Ищет стыки среди блоков верхнего уровня (main, body, #track) */
(function(){
  if(window.__px)return;window.__px=1;
  const rgb=c=>{const m=(c||'').match(/[\d.]+/g);if(!m||m.length<3||(m.length>3&&+m[3]<.9))return null;return[+m[0],+m[1],+m[2]]};
  const lum=c=>(.299*c[0]+.587*c[1]+.114*c[2])/255;
  const bgOf=el=>{let c=rgb(getComputedStyle(el).backgroundColor);if(c)return c;const ch=el.firstElementChild;
    if(ch&&ch.offsetHeight>=el.offsetHeight*.4){c=rgb(getComputedStyle(ch).backgroundColor);if(c)return c}return[255,255,255]};
  const ok=el=>el&&!/^(SCRIPT|STYLE|LINK|TEMPLATE)$/.test(el.tagName)&&el.offsetHeight>60&&getComputedStyle(el).position!=='fixed'&&!el.classList.contains('px-band');
  const st=document.createElement('style');st.textContent=
    '.px-band{position:relative;z-index:1;display:grid;grid-template-rows:repeat(var(--pxr,5),var(--pxh));pointer-events:none}'+
    '.px-row{display:flex}.px-row i{display:block;height:100%;transition:background-color .18s steps(1,end)}'+
    '.px-d{display:block;height:var(--pxdh)}.px-d canvas{display:block;width:100%;height:100%;image-rendering:pixelated}'+
    '@media(prefers-reduced-motion:reduce){.px-row i{transition:none}}';
  document.head.appendChild(st);
  // вариант перехода: dither (по умолчанию) — мелкие пиксели с упорядоченным дизерингом; blocks — крупные клетки рядами. ?px=blocks|dither, запоминается
  let PXV='dither';try{const q=new URLSearchParams(location.search).get('px');if(q)localStorage.setItem('ascreenPx',q);PXV=localStorage.getItem('ascreenPx')||'dither'}catch(e){}
  const bands=[];
  const mix=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')})`;
  const LV=[0,.1,.22,.36,.5,.64,.78,.9,1],NL=LV.length-1,ROWS=5;
  function band(top,bot){
    const el=document.createElement('div');el.className='px-band';el.setAttribute('aria-hidden','true');
    const cols=innerWidth<900?10:20;
    const cells=[];
    // ряды идут от цвета верхнего блока к цвету нижнего: каждый следующий ряд темнее (или светлее), внутри ряда — разброс ±1,5 ступени
    for(let r=0;r<ROWS;r++){const row=document.createElement('div');row.className='px-row';let c=0;const base=(r+.5)/ROWS*NL;
      while(c<cols){const span=Math.min(cols-c,[1,1,1,1,2,2,3][Math.floor(Math.random()*7)]);
        const i=document.createElement('i');i.style.flex=span+' 0 0';row.appendChild(i);
        cells.push({i,b:base+(Math.random()*2-1)*1.5,k:(Math.random()*2-1)*2});c+=span}
      el.appendChild(row)}
    return{el,cells,top,bot,last:''};
  }
  const BAYER=[0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21].map(v=>(v+.5)/64);
  function dband(top,bot){
    const el=document.createElement('div');el.className='px-band px-d';el.setAttribute('aria-hidden','true');
    const cv=document.createElement('canvas');el.appendChild(cv);
    return{el,cv,top,bot,dither:1,jit:null};
  }
  function dpaint(B,p){
    const W=B.el.clientWidth,H=B.el.clientHeight;if(!W||!H)return;
    const cs=innerWidth<900?12:Math.max(14,Math.round(W/72)),cols=Math.ceil(W/cs),rows=Math.ceil(H/cs);
    // порог на клетку: половина — матрица Байера (ровная фактура), половина — случай (живой, «рассыпающийся» край)
    if(B.cv.width!==cols||B.cv.height!==rows){B.cv.width=cols;B.cv.height=rows;B.th=new Float32Array(cols*rows).map((_,k)=>.5*BAYER[((Math.floor(k/cols))%8)*8+(k%cols)%8]+.5*Math.random())}
    const ctx=B.cv.getContext('2d'),img=ctx.createImageData(cols,rows),d=img.data;
    const MID=B.top.map((v,i)=>v+(B.bot[i]-v)*.5);
    const sh=(p-.5)*.35;
    for(let y=0;y<rows;y++){let g=(y+.5)/rows+sh;g=Math.max(0,Math.min(1,g));g=g*g*(3-2*g);
      for(let x=0;x<cols;x++){const k=y*cols+x,t=B.th[k];
        // три тона: верхний цвет, средний серый, нижний; серый появляется на краю перехода
        const c=g>t?(g-t<.12?MID:B.bot):(t-g<.12?MID:B.top);
        d[k*4]=c[0];d[k*4+1]=c[1];d[k*4+2]=c[2];d[k*4+3]=255}}
    ctx.putImageData(img,0,0);
  }
  function paint(B,p){
    if(B.dither)return dpaint(B,p);
    for(const c of B.cells){const v=Math.max(0,Math.min(NL,Math.round(c.b+(p-.5)*c.k)));
      const col=mix(B.top,B.bot,LV[v]);if(c.v!==v){c.v=v;c.i.style.backgroundColor=col}}
  }
  function build(){
    const lists=[];const m=document.querySelector('main');if(m)lists.push([...m.children]);
    lists.push([...document.body.children]);
    lists.forEach(arr=>{
      const els=arr.filter(ok);
      for(let k=0;k<els.length-1;k++){
        const a=els[k],b=els[k+1];if(a.nextElementSibling&&a.nextElementSibling.classList.contains('px-band'))continue;
        if(a.tagName==='MAIN'||b.tagName==='MAIN'||b.tagName==='FOOTER')continue;
        const ca=bgOf(a),cb=bgOf(b),la=lum(ca),lb=lum(cb);
        if(!((la>.85&&lb<.15)||(la<.15&&lb>.85)))continue;
        const B=PXV==='blocks'?band(ca,cb):dband(ca,cb);a.after(B.el);bands.push(B);paint(B,0);
        // отступ между блоками переносим над полосой, чтобы полоса вплотную касалась тёмного/светлого блока
        const mt=parseFloat(getComputedStyle(b).marginTop)||0,mb=parseFloat(getComputedStyle(a).marginBottom)||0;
        if(lum(cb)<.15&&mt){B.el.style.marginTop=mt+'px';b.style.marginTop='0'}
        if(lum(ca)<.15&&mb){B.el.style.marginBottom=mb+'px';a.style.marginBottom='0'}
      }
    });
    const h=()=>document.documentElement.style.setProperty('--pxh',(innerWidth<900?innerWidth/10:Math.min(innerWidth/20,96))+'px');document.documentElement.style.setProperty('--pxdh',(innerWidth<900?220:Math.min(innerHeight*.55,480))+'px');h();
    addEventListener('resize',()=>{h();tick()});
    if(bands.length)dispatchEvent(new Event('resize'));
  }
  let raf=0;
  const tick=()=>{raf=0;const H=innerHeight;for(const B of bands){const r=B.el.getBoundingClientRect();if(r.bottom<-50||r.top>H+50)continue;
    paint(B,Math.max(0,Math.min(1,(H-r.top)/(H+r.height))))}};
  addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(tick)},{passive:true});
  const go=()=>setTimeout(()=>{build();tick()},60);
  if(document.readyState==='complete')go();else addEventListener('load',go);
})();
