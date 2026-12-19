/* широкие экраны (шире 1600 px, в т. ч. 2K и 4K): вся вёрстка масштабируется пропорционально макету 1440.
   Сетка и так считается от ширины экрана (--k = 100vw/1440), а шрифты, отступы и размеры в px были фиксированными —
   здесь каждое px-значение в стилях страницы умножается на ширину_экрана/1440 и округляется вниз до целого;
   кегли — вниз до ступени шкалы STEPS (clamp/min/max с vw считаются в px). Значения до 2px (линии) не трогаем.
   Работает и для стилей, добавленных позже (nav.js, калькулятор); при ресайзе пересчитывается от исходных значений. */
(function(){
  var MIN=1600, done=new WeakMap(), cur=1, RX=/(-?\d*\.?\d+)px/g;
  function scale(){return innerWidth>MIN?innerWidth/1440:1}
  /* целые значения: отступы и размеры округляем вниз до целого px,
     кегли — вниз до ближайшей ступени шкалы, интерлиньяж — пропорционально новому кеглю (тоже целый) */
  var STEPS=[10,11,12,13,14,15,16,18,20,22,24,26,28,32,36,40,44,48,52,56,60,64,72,80,88,96,100,110,120,140,160,180,200,240,280,320,400];
  function snap(x){var r=STEPS[0];for(var i=0;i<STEPS.length;i++){if(STEPS[i]<=x+.01)r=STEPS[i];else break}return x<STEPS[0]?Math.floor(x):r}
  function fl(x){return (x<0?-1:1)*Math.floor(Math.abs(x)+1e-6)}
  function lh(x){return x>=24?Math.floor(x/4+1e-6)*4:fl(x)} // интерлиньяж: от 24px — кратно 4
  function fix(v,s){return v.replace(RX,function(m,n){var x=parseFloat(n);return Math.abs(x)<=2?m:fl(x*s)+'px'})}
  function scaleRaw(v,s){return v.replace(RX,function(m,n){var x=parseFloat(n);return Math.abs(x)<=2?m:(x*s)+'px'})}
  function toPx(t){var m=t.trim().match(/^(-?\d*\.?\d+)(px|vw)$/);if(!m)return NaN;return m[2]==='px'?+m[1]:+m[1]*innerWidth/100}
  function evalFns(v){var re=/(clamp|min|max)\(([^()]*)\)/g,prev;do{prev=v;v=v.replace(re,function(all,f,a){a=a.split(',').map(toPx);if(a.some(isNaN))return all;
    var r=f==='min'?Math.min.apply(0,a):f==='max'?Math.max.apply(0,a):Math.min(Math.max(a[0],a[1]),a[2]);return r+'px'})}while(v!==prev);return v}
  function fixFS(v,s){var w=evalFns(scaleRaw(v,s)),m=w.match(/^\s*(\d*\.?\d+)px\s*$/);return m?snap(+m[1])+'px':fix(v,s)}
  function fixFont(v,s){var w=evalFns(scaleRaw(v,s));
    return w.replace(/(\d*\.?\d+)px(\s*\/\s*)(\d*\.?\d+)(px)?/,function(all,fs,sl,lhv,u){var o=+fs,n=snap(o);return n+'px'+sl+(u?lh(+lhv*n/o)+'px':lhv)})
      .replace(/^([^\/]*?)(\d*\.?\d+)px(?!\s*\/)/,function(all,pre,fs){return pre+snap(+fs)+'px'})}
  function walk(rules,s){
    for(var i=0;i<rules.length;i++){var r=rules[i];
      if(r.cssRules&&!r.style){walk(r.cssRules,s);continue}
      if(!r.style)continue;
      var orig=done.get(r);
      if(!orig){orig={};for(var j=0;j<r.style.length;j++){var p=r.style[j],v=r.style.getPropertyValue(p);if(v.indexOf('px')>-1)orig[p]=[v,r.style.getPropertyPriority(p)]}done.set(r,orig)}
      var fsO=orig['font-size'],ratio=null;
      if(fsO&&s!==1){var a=evalFns(scaleRaw(fsO[0],s)).match(/^\s*(\d*\.?\d+)px\s*$/);if(a)ratio=snap(+a[1])/(+a[1])}
      for(var p in orig){var o=orig[p],v;
        if(s===1)v=o[0];
        else if(p==='font-size')v=fixFS(o[0],s);
        else if(p==='font')v=fixFont(o[0],s);
        else if(p==='line-height'&&ratio&&/^\s*\d*\.?\d+px\s*$/.test(o[0]))v=lh(parseFloat(o[0])*s*ratio)+'px';
        else v=fix(o[0],s);
        r.style.setProperty(p,v,o[1])}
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
