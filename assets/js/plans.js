/* VPS plan cards. SAMPLE plans and prices only: not approved offers. Edit PLANS before launch. */
(function(){
var PLANS=[
{id:'start',en:'Start',ar:'ستارت',cpu:1,ram:2,ssd:40,price:600,use:{en:'Small sites and bots',ar:'مواقع صغيرة وبوتات'}},
{id:'grow',en:'Grow',ar:'جرو',cpu:2,ram:4,ssd:80,price:1200,pop:1,use:{en:'Business sites and apps',ar:'مواقع وتطبيقات للأعمال'}},
{id:'scale',en:'Scale',ar:'سكيل',cpu:4,ram:8,ssd:160,price:2400,use:{en:'Busy apps and databases',ar:'تطبيقات وقواعد بيانات'}},
{id:'pro',en:'Pro',ar:'برو',cpu:8,ram:16,ssd:320,price:4800,use:{en:'Heavy workloads',ar:'أحمال تشغيل ثقيلة'}}];
var T={en:{eye:'VPS Cloud plans',title:'Pick the VPS that fits your work',sub:'Sample plans and prices for preview. Final plans are confirmed in a quote.',mo:'/ month',cta:'Ask about this plan',pop:'Most chosen',cpu:'vCPU',ram:'GB RAM',ssd:'GB SSD',cur:'EGP',note:'Sample prices in EGP, not an approved offer.'},
ar:{eye:'باقات VPS Cloud',title:'اختر الـ VPS المناسب لشغلك',sub:'باقات وأسعار تجريبية للمعاينة. تُؤكَّد الباقات النهائية في عرض السعر.',mo:'/ شهرياً',cta:'اسأل عن هذه الباقة',pop:'الأكثر اختياراً',cpu:'معالج',ram:'جيجا رام',ssd:'جيجا SSD',cur:'ج.م',note:'أسعار تجريبية بالجنيه المصري، وليست عرضاً معتمداً.'}};
var root=document.querySelector('.vx-site')||document.documentElement,host=document.getElementById('vxPlans');
if(!host)return;
function L(){return root.getAttribute('lang')==='ar'?'ar':'en';}
function render(){var l=L(),t=T[l];
host.innerHTML='<div class="vx-container"><p class="vx-eyebrow">'+t.eye+'</p><h2>'+t.title+'</h2><p class="vx-plans-sub">'+t.sub+'</p><div class="vx-plans-grid">'+
PLANS.map(function(p,i){var m=function(v,u){return '<li><b data-n="'+v+'">0</b> '+u+'</li>';};
return '<article class="vx-plan'+(p.pop?' vx-plan-pop':'')+'" style="--i:'+i+'">'+(p.pop?'<span class="vx-plan-badge">'+t.pop+'</span>':'')+
'<h3>'+p[l]+'</h3><p class="vx-plan-use">'+p.use[l]+'</p><div class="vx-plan-price"><b data-n="'+p.price+'">0</b><span>'+t.cur+'</span><small>'+t.mo+'</small></div>'+
'<ul>'+m(p.cpu,t.cpu)+m(p.ram,t.ram)+m(p.ssd,t.ssd)+'</ul><div class="vx-plan-bar"><i style="--w:'+(p.cpu*12.5)+'%"></i></div><a class="vx-btn vx-btn-teal" href="contact.html">'+t.cta+'</a></article>';}).join('')+
'</div><p class="vx-plans-note">'+t.note+'</p></div>';
host.classList.remove('vx-plans-in');count(false);watch();}
function count(go){host.querySelectorAll('b[data-n]').forEach(function(b){var n=+b.dataset.n;
if(!go){b.textContent=n.toLocaleString('en-US');return;}var s=null,d=900;
function f(ts){s=s||ts;var k=Math.min(1,(ts-s)/d);b.textContent=Math.round(n*(1-Math.pow(1-k,3))).toLocaleString('en-US');if(k<1)requestAnimationFrame(f);}requestAnimationFrame(f);});}
var io;function watch(){if(io)io.disconnect();
var go=function(){host.classList.add('vx-plans-in');if(!matchMedia('(prefers-reduced-motion:reduce)').matches)count(true);};
if(!('IntersectionObserver' in window)){go();return;}
io=new IntersectionObserver(function(e){if(e[0].isIntersecting){go();io.disconnect();}},{threshold:.25});io.observe(host);setTimeout(function(){var r=host.getBoundingClientRect();if(!host.classList.contains('vx-plans-in')&&r.top<innerHeight&&r.bottom>0){go();io.disconnect();}},800);}
render();
new MutationObserver(render).observe(root,{attributes:true,attributeFilter:['lang']});
})();
