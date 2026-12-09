/* широкие экраны (шире 1600 px, в т. ч. 2K и 4K): вся вёрстка масштабируется пропорционально макету 1440.
   Сетка и так считается от ширины экрана (--k = 100vw/1440), а шрифты, отступы и размеры в px были фиксированными —
   здесь каждое px-значение в стилях страницы умножается на ширину_экрана/1440. Значения до 2px (линии) не трогаем.
   Работает и для стилей, добавленных позже (nav.js, калькулятор); при ресайзе пересчитывается от исходных значений. */
(function(){
  var MIN=1600, done=new WeakMap(), cur=1, RX=/(-?\d*\.?\d+)px/g;
  function scale(){return innerWidth>MIN?innerWidth/1440:1}
  function fix(v,s){return v.replace(RX,function(m,n){var x=parseFloat(n);return Math.abs(x)<=2?m:(Math.round(x*s*100)/100)+'px'})}
  function walk(rules,s){
    for(var i=0;i<rules.length;i++){var r=rules[i];
      if(r.cssRules&&!r.style){walk(r.cssRules,s);continue}
      if(!r.style)continue;
      var orig=done.get(r);
      if(!orig){orig={};for(var j=0;j<r.style.length;j++){var p=r.style[j],v=r.style.getPropertyValue(p);if(v.indexOf('px')>-1)orig[p]=[v,r.style.getPropertyPriority(p)]}done.set(r,orig)}
      for(var p in orig){var o=orig[p];r.style.setProperty(p,s===1?o[0]:fix(o[0],s),o[1])}
    }
  }
  function apply(force){
    var s=scale();if(!force&&s===cur&&s===1)return;cur=s;
    for(var i=0;i<document.styleSheets.length;i++){var sh=document.styleSheets[i],rs;try{rs=sh.cssRules}catch(e){continue}if(rs)walk(rs,s)}
    document.documentElement.style.setProperty('--wide',s);
  }
  window.__wideApply=apply;
  apply(true);
  document.addEventListener('DOMContentLoaded',function(){apply(true)});
  addEventListener('load',function(){apply(true);if(scale()>1)dispatchEvent(new Event('resize'))});
  // стили, которые скрипты добавят позже
  new MutationObserver(function(ms){for(var i=0;i<ms.length;i++)for(var j=0;j<ms[i].addedNodes.length;j++){var n=ms[i].addedNodes[j];if(n.tagName==='STYLE'||n.tagName==='LINK'){setTimeout(function(){apply(true)},0);if(n.tagName==='LINK')n.addEventListener('load',function(){apply(true)});return}}})
    .observe(document.documentElement,{childList:true,subtree:true});
  var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(function(){if(scale()!==cur)apply(true)},120)});
})();
