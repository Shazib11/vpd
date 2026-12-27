(function(){
var C=window.VPD,D='০১২৩৪৫৬৭৮৯',$=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
function bn(x){return String(x).replace(/\d/g,function(d){return D[d]})}
function en(x){return String(x).replace(/[০-৯]/g,function(d){return D.indexOf(d)})}
function num(n,p){return bn(Number(n).toLocaleString('en-IN',{maximumFractionDigits:p||0}))}
function tk(n){return n>=1e7?num(n/1e7,2)+' কোটি':num(n/1e5,1)+' লাখ'}
function track(e,o){if(window.fbq)fbq('track',e,o||{})}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
// কোন বিজ্ঞাপন থেকে এসেছে
var q=new URLSearchParams(location.search),src=q.get('utm_campaign')||q.get('utm_source')||'';
var top=$('.top');if(top&&!top.classList.contains('fix')){var f=function(){top.classList.toggle('on',scrollY>40&&!inStage())};addEventListener('scroll',f,{passive:true});setTimeout(f)}
document.documentElement.classList.add('js');$$('.areas li').forEach(function(l,i){l.style.setProperty('--i',i)});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(E){E.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.25});$$('.lit').forEach(function(l){io.observe(l)})}else $$('.lit').forEach(function(l){l.classList.add('on')});
var mb=$('.mb'),mn=$('.menu');if(mb){var tg=function(o){mb.setAttribute('aria-expanded',o);mn.classList.toggle('on',o);top.style.color=o?'#fff':'';top.classList.toggle('open',o);document.body.style.overflow=o?'hidden':''};mb.onclick=function(){tg(mb.getAttribute('aria-expanded')!=='true')};mn.onclick=function(e){if(e.target.closest('a'))tg(false)};addEventListener('keydown',function(e){if(e.key==='Escape')tg(false)})}
var st=$('.stage');function inStage(){if(!st)return false;var r=st.getBoundingClientRect();return r.top<60&&r.bottom>60}
if(st){var P=$$('.pin picture',st),K=$$('.cap',st),cur=-1;$$('img[loading]',st).forEach(function(i){i.loading='eager'});
 var run=function(){var r=st.getBoundingClientRect(),h=r.height-innerHeight,t=Math.min(1,Math.max(0,-r.top/h))*4;
  for(var i=1;i<4;i++){P[i].style.opacity=Math.min(1,Math.max(0,(t-i+.18)/.36))}
  var n=Math.min(3,Math.floor(t));if(n!==cur){cur=n;K.forEach(function(k,i){k.classList.toggle('on',i===n)});if(inStage())top.style.color=n===3?'#fff':'#10231a'}
  if(!inStage())top.style.color='';else top.style.color=n===3?'#fff':'#10231a'};
 addEventListener('scroll',function(){requestAnimationFrame(run)},{passive:true});addEventListener('resize',run);run()}
var c=$('.calc');if(c){var pick=[2,0],I=$$('input[type=range]',c),mk=$('#mk',c);
 var go=function(){var v={};I.forEach(function(i){v[i.id]=+i.value;i.style.setProperty('--p',(i.value-i.min)/(i.max-i.min)*100+'%');var s=i.dataset.u.replace('#',num(i.value,1));$('output[for='+i.id+']',c).textContent=s;i.setAttribute('aria-valuetext',s)});
  var n=v.f*v.u,land=v.k*v.l*1e5,con=(v.f+1)*v.u*v.s*v.r,sh=(land+con)/n;
  pick[0]=Math.min(pick[0],v.f-1);pick[1]=Math.min(pick[1],v.u-1);
  var B=$('.flrs',c);if(B.dataset.k!==v.f+'-'+v.u){B.dataset.k=v.f+'-'+v.u;B.innerHTML='';for(var a=0;a<v.f;a++){var r=document.createElement('div');r.className='flr';for(var b=0;b<v.u;b++){var x=document.createElement('button');x.type='button';x.dataset.a=a;x.dataset.b=b;x.setAttribute('aria-label',num(a+2)+' তলা, ফ্ল্যাট '+num(b+1));r.appendChild(x)}B.appendChild(r)}}
  $$('button',B).forEach(function(x){x.setAttribute('aria-pressed',+x.dataset.a===pick[0]&&+x.dataset.b===pick[1])});
  $('.cap2',c).textContent='মোট '+num(n)+'টি ফ্ল্যাট, '+num(n)+'টি শেয়ার। আপনারটি '+num(pick[0]+2)+' তলায়।';
  $('.big',c).textContent=tk(sh)+' টাকা';$('#o1').textContent=tk(land/n);$('#o2').textContent=tk(con/n);$('#o3').textContent=num(sh/v.s)+' টাকা';
  var m=+en(mk.value).replace(/[^\d.]/g,''),o=$('.mk+p',c);if(m>500){var d=Math.round((1-sh/v.s/m)*100);o.textContent=d>0?'বাজারদরের চেয়ে '+num(d)+'% কম':d<0?'বাজারদরের চেয়ে '+num(-d)+'% বেশি':'বাজারদরের সমান'}else o.textContent=''};
 I.concat(mk).forEach(function(i){i.addEventListener('input',go)});$('.flrs',c).addEventListener('click',function(e){var b=e.target.closest('button');if(b){pick=[+b.dataset.a,+b.dataset.b];go()}});go()}
$$('[data-area]').forEach(function(a){a.addEventListener('click',function(){$$('form input[name=area]').forEach(function(i){if(i.value===a.dataset.area)i.checked=true})})});
$$('form[data-wa]').forEach(function(F){F.addEventListener('submit',function(e){e.preventDefault();var E=$('.err',F),n=F.elements.name,p=F.elements.phone,ph=en(p.value).replace(/\D/g,'').replace(/^88/,'');
 if(!n.value.trim()){E.textContent='আপনার নাম লিখুন।';n.focus();return}
 if(!/^01[3-9]\d{8}$/.test(ph)){E.textContent='মোবাইল নম্বরটি ১১ সংখ্যার হতে হবে, যেমন ০১৭১২৩৪৫৬৭৮।';p.focus();return}
 E.textContent='';var L=[F.dataset.wa,'নাম: '+n.value.trim(),'মোবাইল: '+ph];
 $$('fieldset',F).forEach(function(s){var v=$$('input:checked',s).map(function(i){return i.value});if(v.length)L.push(s.dataset.n+': '+v.join(', '))});
 $$('[data-n]',F).forEach(function(i){if(i.tagName!=='FIELDSET'&&i.value.trim())L.push(i.dataset.n+': '+i.value.trim())});
 if(src)L.push('('+src+')');track('Lead',{content_name:F.dataset.k});
 location.href='https://wa.me/88'+C.phone+'?text='+encodeURIComponent(L.join('\n'))})});
$$('a[href^="tel:"],a[href*="wa.me"]').forEach(function(a){a.addEventListener('click',function(){track('Contact',{content_name:a.href.indexOf('tel:')?'whatsapp':'call'})})});
})();
