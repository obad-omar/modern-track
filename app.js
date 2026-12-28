(function(){
var D=document,$=function(s){return D.querySelector(s)},$$=function(s){return [].slice.call(D.querySelectorAll(s))},en=D.documentElement.lang==='en';
function sc(){$('.top').classList.toggle('sc',scrollY>50)}addEventListener('scroll',sc,{passive:true});sc();
D.addEventListener('click',function(e){var m=$('.menu[open]');if(m&&!m.contains(e.target))m.open=false});
D.addEventListener('keydown',function(e){var m=$('.menu[open]');if(m&&e.key==='Escape'){m.open=false;m.firstElementChild.focus()}});
/* الفيديو ينزل بعد اكتمال الصفحة، والصورة تظهر فوراً */
var v=$('#hv'),p=$('#pp');if(v){var lab=function(){p.textContent=v.paused?p.dataset.play:p.dataset.pause};v.onpause=lab;v.onplay=lab;v.onplaying=function(){v.classList.add('on')};
 var load=function(){if(!v.src)v.src=v.dataset.v+(matchMedia('(max-width:760px)').matches?'m':'d')+'.mp4'},play=function(){load();var q=v.play();if(q)q.catch(lab)};
 p.onclick=function(){v.paused?play():v.pause()};lab();
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&!(navigator.connection&&navigator.connection.saveData))D.readyState==='complete'?play():addEventListener('load',play)}
/* مقطع الشارع */
var c=$('#cut');if(c){var set=function(k){c.dataset.on=k;$$('.lay button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===k)})};
 $$('.lay button,.ly').forEach(function(b){b.addEventListener('click',function(){set(b.dataset.l)})})}
/* طلب عرض السعر: يجهز رسالة، والزائر هو اللي يرسلها */
var f=$('#qf');if(f)f.onsubmit=function(e){e.preventDefault();var t=en?{h:'Quote request',n:'Name: ',c:'Location: ',s:'Work: ',d:'Details: '}:{h:'طلب عرض سعر',n:'الاسم: ',c:'الموقع: ',s:'نوع العمل: ',d:'التفاصيل: '},
 s=$$('#qf [name=s]:checked').map(function(x){return x.value}).join(en?', ':'، '),m=[t.h,t.n+f.n.value,t.c+f.c.value];if(s)m.push(t.s+s);if(f.d.value.trim())m.push(t.d+f.d.value.trim());m=encodeURIComponent(m.join('\n'));
 if(e.submitter&&e.submitter.value==='mail')location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent(f.dataset.sub)+'&body='+m;else open('https://wa.me/'+f.dataset.wa+'?text='+m,'_blank','noopener')};
/* التوظيف: يفتح إيميل جاهز، والمتقدم يرفق سيرته ويرسله */
var j=$('#jf'),job='';$$('[data-job]').forEach(function(b){b.onclick=function(){var n=$('#jn');job=b.dataset.job;n.textContent=n.dataset.t+job;n.hidden=false;j.scrollIntoView({block:'center'});j.n.focus({preventScroll:true})}});if(j)j.onsubmit=function(e){e.preventDefault();var t=en?['Name: ','Mobile: ','City: ','Years of experience: ','Job: ','About: ']:['الاسم: ','الجوال: ','المدينة: ','سنوات الخبرة: ','الوظيفة: ','نبذة: '],
 a=[j.n.value,j.t.value,j.c.value,j.y.value,job,j.d.value],m=[];a.forEach(function(x,i){if(x.trim())m.push(t[i]+x.trim())});
 location.href='mailto:'+j.dataset.mail+'?subject='+encodeURIComponent(j.dataset.sub+' - '+j.n.value.trim())+'&body='+encodeURIComponent(m.join('\r\n'))};
})();
