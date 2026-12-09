(function(){
var root=document.documentElement,intro=document.getElementById('intro'),done=false,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var px=document.getElementById('px');for(var i=0;i<98;i++){var d=document.createElement('i');d.style.animationDelay=(Math.random()*3).toFixed(2)+'s';px.appendChild(d)}
root.classList.add('lock');scrollTo(0,0);
var cnt=document.getElementById('cnt'),t0=Date.now(),T=4300;
var iv=setInterval(function(){var p=Math.min(100,Math.round((Date.now()-t0)/T*100));cnt.textContent=p+'%'},60);
function start(){
 if(done)return;done=true;clearInterval(iv);cnt.textContent='100%';intro.classList.add('out');
 setTimeout(function(){intro.style.display='none';root.classList.remove('lock');document.body.classList.add('ready');go()},reduce?0:900)}
setTimeout(start,reduce?50:T);document.getElementById('skip').onclick=start;
function go(){
 document.querySelectorAll('.mk').forEach(function(h){var w=h.textContent.split(' ');h.innerHTML=w.map(function(x,i){return '<span style="transition-delay:'+i*.12+'s">'+x+'&nbsp;</span>'}).join('')});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);
  e.target.querySelectorAll('[data-n]').forEach(function(el){var t=+el.dataset.n,i=0,s=setInterval(function(){i+=Math.ceil(t/25);if(i>=t){i=t;clearInterval(s)}el.textContent=i},40)})})},{threshold:.15});
 document.querySelectorAll('.rv,.mk').forEach(function(el){io.observe(el)});
 var bar=document.getElementById('bar'),tv=document.getElementById('tv'),imgs=[].slice.call(document.querySelectorAll('.shot img'));
 function sc(){var h=root.scrollHeight-innerHeight;bar.style.width=(h>0?scrollY/h*100:0)+'%';if(reduce)return;
  var r=tv.parentNode.getBoundingClientRect(),p=(r.top+r.height/2-innerHeight/2)/innerHeight;tv.style.transform='translateY('+(p*-30)+'px)';
  imgs.forEach(function(im){var q=im.parentNode.getBoundingClientRect(),k=(q.top+q.height/2-innerHeight/2)/innerHeight,a=Math.min(Math.abs(k),1);
   im.style.transform='translateY('+(k*-50)+'px) rotate('+(k*4)+'deg) scale('+(1.05-a*.12)+')'})}
 addEventListener('scroll',sc,{passive:true});sc();
 var g=document.getElementById('glow');if(matchMedia('(pointer:fine)').matches)addEventListener('mousemove',function(e){g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'})}
})();
