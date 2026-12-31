(function(){
var C=window.VPD,EN=C.lang==='en',T=function(b,e){return EN?e:b},D='০১২৩৪৫৬৭৮৯',$=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
function bn(x){return EN?String(x):String(x).replace(/\d/g,function(d){return D[d]})}
function en(x){return String(x).replace(/[০-৯]/g,function(d){return D.indexOf(d)})}
function num(n,p){return bn(Number(n).toLocaleString('en-IN',{maximumFractionDigits:p||0}))}
function tk(n){return n>=1e7?num(n/1e7,2)+T(' কোটি',' crore'):num(n/1e5,1)+T(' লাখ',' lakh')}
function track(e,o){if(window.fbq)fbq('track',e,o||{})}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
// কোন বিজ্ঞাপন থেকে এসেছে
var q=new URLSearchParams(location.search),src=q.get('utm_campaign')||q.get('utm_source')||'';
var top=$('.top');if(top&&!top.classList.contains('fix')){var f=function(){top.classList.toggle('on',scrollY>40&&!inStage())};addEventListener('scroll',f,{passive:true});setTimeout(f)}
$$('.areas li').forEach(function(l,i){l.style.setProperty('--i',i)});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(E){E.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.25});$$('.lit').forEach(function(l){io.observe(l)})}else $$('.lit').forEach(function(l){l.classList.add('on')});
var mb=$('.mb'),mn=$('.menu');if(mb){var tg=function(o){mb.setAttribute('aria-expanded',o);mn.classList.toggle('on',o);top.style.color=o?'#fff':'';top.classList.toggle('open',o);document.body.style.overflow=o?'hidden':''};mb.onclick=function(){tg(mb.getAttribute('aria-expanded')!=='true')};mn.onclick=function(e){if(e.target.closest('a'))tg(false)};addEventListener('keydown',function(e){if(e.key==='Escape')tg(false)})}
var st=$('.stage');function inStage(){if(!st)return false;var r=st.getBoundingClientRect();return r.top<60&&r.bottom>60}
if(st){var P=$$('.pin picture',st),K=$$('.cap',st),cur=-1;$$('img[loading]',st).forEach(function(i){i.loading='eager'});
 var run=function(){var r=st.getBoundingClientRect(),h=r.height-innerHeight,t=Math.min(1,Math.max(0,-r.top/h))*4;
  for(var i=1;i<4;i++){P[i].style.opacity=Math.min(1,Math.max(0,(t-i+.18)/.36))}
  var n=Math.min(3,Math.floor(t));if(n!==cur){cur=n;K.forEach(function(k,i){k.classList.toggle('on',i===n)});if(inStage())top.style.color=n===3?'#fff':'#10231a'}
  if(!inStage())top.style.color='';else top.style.color=n===3?'#fff':'#10231a'};
 addEventListener('scroll',function(){requestAnimationFrame(run)},{passive:true});addEventListener('resize',run);run()}
var shown=0,rt;function roll(to){var el=$('.big'),from=shown,t0=performance.now();cancelAnimationFrame(rt);if(!from||matchMedia('(prefers-reduced-motion:reduce)').matches){shown=to;el.textContent=money(to);return}(function f(n){var k=Math.min(1,Math.max(0,(n-t0)/420));k=1-Math.pow(1-k,3);shown=from+(to-from)*k;el.textContent=money(shown);if(k<1)rt=requestAnimationFrame(f)})(t0)}
function money(n){return T(tk(n)+' টাকা','Tk '+tk(n))}
var c=$('.calc');if(c){var pick=[2,0],I=$$('input[type=range]',c),mk=$('#mk',c);
 var go=function(){var v={};I.forEach(function(i){v[i.id]=+i.value;i.style.setProperty('--p',(i.value-i.min)/(i.max-i.min)*100+'%');var s=i.dataset.u.replace('#',num(i.value,1));$('output[for='+i.id+']',c).textContent=s;i.setAttribute('aria-valuetext',s)});
  var n=v.f*v.u,land=v.k*v.l*1e5,con=(v.f+1)*v.u*v.s*v.r,sh=(land+con)/n;
  pick[0]=Math.min(pick[0],v.f-1);pick[1]=Math.min(pick[1],v.u-1);
  var B=$('.flrs',c);if(B.dataset.k!==v.f+'-'+v.u){var was=+(B.dataset.k||'0').split('-')[0];B.dataset.k=v.f+'-'+v.u;B.innerHTML='';for(var a=0;a<v.f;a++){var r=document.createElement('div');r.className='flr'+(was&&a>=was?' new':'');for(var b=0;b<v.u;b++){var x=document.createElement('button');x.type='button';x.dataset.a=a;x.dataset.b=b;x.style.setProperty('--n',a);x.setAttribute('aria-label',T(num(a+2)+' তলা, ফ্ল্যাট '+num(b+1),'Floor '+(a+2)+', flat '+(b+1)));r.appendChild(x)}B.appendChild(r)}}
  $$('button',B).forEach(function(x){x.setAttribute('aria-pressed',+x.dataset.a===pick[0]&&+x.dataset.b===pick[1])});
  $('.cap2',c).textContent=T('মোট '+num(n)+'টি ফ্ল্যাট, '+num(n)+'টি শেয়ার। আপনারটি '+num(pick[0]+2)+' তলায়।',n+' flats, '+n+' shares. Yours is on floor '+(pick[0]+2)+'.');
  roll(sh);C.calc={k:v.k,l:v.l,f:v.f,u:v.u,s:v.s,r:v.r,land:land/n,con:con/n,share:sh};dispatchEvent(new Event('vpd:calc'));$('#o1').textContent=tk(land/n);$('#o2').textContent=tk(con/n);$('#o3').textContent=T(num(sh/v.s)+' টাকা','Tk '+num(sh/v.s));
  var m=+en(mk.value).replace(/[^\d.]/g,''),o=$('.mk+p',c);if(m>500){var d=Math.round((1-sh/v.s/m)*100);o.textContent=d>0?T('বাজারদরের চেয়ে '+num(d)+'% কম',d+'% below the market price'):d<0?T('বাজারদরের চেয়ে '+num(-d)+'% বেশি',-d+'% above the market price'):T('বাজারদরের সমান','Same as the market price')}else o.textContent=''};
 I.concat(mk).forEach(function(i){i.addEventListener('input',go)});$('.flrs',c).addEventListener('click',function(e){var b=e.target.closest('button');if(b){pick=[+b.dataset.a,+b.dataset.b];go()}});go()}
$$('form[data-wa]').forEach(function(F){F.addEventListener('submit',function(e){e.preventDefault();var E=$('.err',F),n=F.elements.name,p=F.elements.phone,ph=en(p.value).replace(/\D/g,'').replace(/^88/,'');
 if(!n.value.trim()){E.textContent=T('আপনার নাম লিখুন।','Please write your name.');n.focus();return}
 if(!/^01[3-9]\d{8}$/.test(ph)){E.textContent=T('মোবাইল নম্বরটি ১১ সংখ্যার হতে হবে, যেমন ০১৭১২৩৪৫৬৭৮।','The mobile number must have 11 digits, such as 01712345678.');p.focus();return}
 var X=F.more2?F.more2():{};if(X.bad){E.textContent=X.bad;return}
 E.textContent='';var val=function(k){return $$('input[name='+k+']:checked',F).map(function(i){return i.value})},L=[F.dataset.wa,T('নাম: ','Name: ')+n.value.trim(),T('মোবাইল: ','Mobile: ')+ph];
 var fe=F.elements;$$('fieldset',F).forEach(function(s){var v=$$('input:checked',s).map(function(i){return i.value});if(v.length)L.push((s.dataset.n||$('legend',s).textContent)+': '+(s.dataset.n?v:$$('input:checked+span',s).map(function(i){return i.textContent})).join(', '))});
 ['sizet','price'].forEach(function(k){var i=fe[k];if(i&&i.value.trim())L.push($('label[for='+i.id+']',F).textContent+': '+i.value.trim())});var more=F.elements.more;if(more&&more.value.trim())L.push(more.dataset.n+': '+more.value.trim());
 var body={kind:F.dataset.kind,name:n.value.trim(),phone:ph,area:val('area'),size:val('size')[0]||(fe.sizet&&fe.sizet.value),want:val('want'),budget:val('budget')[0],beds:val('beds')[0],when:val('when')[0],prop:fe.prop&&fe.prop.value,proj:fe.proj&&fe.proj.value,price:fe.price&&fe.price.value,road:val('road')[0],more:more&&more.value,lang:C.lang,src:src||C.sub||C.p,site:F.elements.site.value};for(var xk in X)body[xk]=X[xk];
 try{fetch('/api/lead',{method:'POST',keepalive:true,headers:{'content-type':'application/json'},body:JSON.stringify(body)}).then(function(r){if(r.ok)store('vpd_sent','1'),E.textContent=T('আপনার তথ্য পেয়েছি। আমরা যোগাযোগ করব।','We have your details and will contact you.'),E.className='err okk'}).catch(function(){})}catch(x){}
 track('Lead',{content_name:F.dataset.k});setTimeout(function(){location.href='https://wa.me/88'+C.phone+'?text='+encodeURIComponent(L.join('\n'))},350)})});
$$('a[href^="tel:"],a[href*="wa.me"]').forEach(function(a){a.addEventListener('click',function(){track('Contact',{content_name:a.href.indexOf('tel:')?'whatsapp':'call'})})});
// গোনা: শুধু সংখ্যা
if(C.p&&navigator.sendBeacon&&location.hostname!=='localhost')try{navigator.sendBeacon('/api/hit',new Blob([JSON.stringify({p:C.p,s:src})],{type:'application/json'}))}catch(e){}
var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// সকাল থেকে রাত
$$('.cmp').forEach(function(c){var i=$('input',c),set=function(v){c.style.setProperty('--x',v+'%')},touched=0;i.addEventListener('input',function(){touched=1;set(i.value)});
 if(calm||!('IntersectionObserver' in window))return;new IntersectionObserver(function(E,o){if(!E[0].isIntersecting)return;o.disconnect();var t0=performance.now();(function f(n){if(touched)return;var t=Math.min(1,Math.max(0,(n-t0)/3600)),v=50+42*Math.sin(t*Math.PI*2)*(1-t*.35);i.value=v;set(v);if(t<1)requestAnimationFrame(f);else{i.value=50;set(50)}})(t0)},{threshold:.45}).observe(c)});
// আলোর ছটা আঙুল বা মাউসের সঙ্গে চলে
if(!calm&&matchMedia('(hover:hover)').matches)$$('.glow').forEach(function(g){g.addEventListener('pointermove',function(e){var r=g.getBoundingClientRect();g.style.setProperty('--gx',e.clientX-r.left+'px');g.style.setProperty('--gy',e.clientY-r.top+'px')})});
// হিরো: গভীরতা আর রাস্তায় গাড়ির আলো
var H=$('.hn');if(H&&!calm){var mv=$('.mv',H),air=$('.air',H),cv=$('.cars',H),g=cv.getContext('2d'),W,Hh,sc,ox,oy,tall,on=1,mx=0,my=0,cx=0,cy=0;
 var R={w:[[[.0274,.7329,138.3],[1.0897,.8483,21.5]],[[.0059,.7334,135.2],[1.107,.8708,18.5]],180,1920,1080],t:[[[-.2477,.7541,47.5],[1.1063,.7825,29.7]],[[-.2661,.7602,42.1],[1.3788,.7996,24.3]],45,960,1600]},Q;
 var size=function(){var r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);tall=innerWidth<=760;Q=tall?R.t:R.w;W=cv.offsetWidth;Hh=cv.offsetHeight;cv.width=W*d;cv.height=Hh*d;g.setTransform(d,0,0,d,0,0);sc=Math.max(W/Q[3],Hh/Q[4]);ox=(W-Q[3]*sc)*(tall?.5:.62);oy=(Hh-Q[4]*sc)*(tall?1:.6)};size();addEventListener('resize',size);
 var cars=[],next=1800,last=0,F=tall?1.55:1.15;
 var at=function(l,t){var a=l[0],b=l[1],z=a[2]*(1-t)+b[2]*t;return[(a[0]*a[2]*(1-t)+b[0]*b[2]*t)/z*Q[3]*sc+ox,(a[1]*a[2]*(1-t)+b[1]*b[2]*t)/z*Q[4]*sc+oy,Q[4]*sc*F/z]};
 var glow=function(x,y,r,c){var q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c[0]);q.addColorStop(.25,c[1]);q.addColorStop(1,c[2]);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};
 var WH=['rgba(255,248,228,.95)','rgba(255,226,168,.42)','rgba(255,210,140,0)'],RD=['rgba(255,120,90,.95)','rgba(240,50,30,.4)','rgba(220,30,20,0)'];
 var draw=function(n){requestAnimationFrame(draw);if(!on)return;var dt=Math.min(50,n-last);last=n;cx+=(mx-cx)*.05;cy+=(my-cy)*.05;var sy=Math.min(scrollY,innerHeight);mv.style.transform='translate3d('+(-cx*9)+'px,'+(sy*.16-cy*4)+'px,0)';air.style.setProperty('--py',sy*.32+'px');
  g.clearRect(0,0,W,Hh);next-=dt;if(next<0&&cars.length<4){var out=Math.random()<.5;cars.push({l:out?0:1,t:out?1.02:-.02,v:(out?-1:1)*(7+Math.random()*5)/Q[2]/1000,k:out?RD:WH});next=1400+Math.random()*3800}
  g.globalCompositeOperation='lighter';cars=cars.filter(function(c){c.t+=c.v*dt;if(c.t<-.05||c.t>1.05)return 0;for(var s=-1;s<2;s+=2){var p=at(Q[c.l],c.t+s*.75/Q[2]*.5),u=p[2];g.globalAlpha=1;glow(p[0],p[1],u*1.15,c.k);
    var h=u*5.2,q=g.createLinearGradient(0,p[1]+u*.9,0,p[1]+u*.9+h);q.addColorStop(0,c.k[1]);q.addColorStop(1,c.k[2]);g.globalAlpha=.6;g.fillStyle=q;g.fillRect(p[0]-u*.2,p[1]+u*.9,u*.4,h)}return 1});g.globalCompositeOperation='source-over'};
 requestAnimationFrame(draw);if('IntersectionObserver' in window)new IntersectionObserver(function(E){on=E[0].isIntersecting}).observe(H);
 if(matchMedia('(hover:hover)').matches)H.addEventListener('pointermove',function(e){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1})}
// শিরোনাম পর্দা থেকে উঠে আসে
if('IntersectionObserver' in window){var ro=new IntersectionObserver(function(E){E.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');ro.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});$$('.rv,.gl li').forEach(function(x){ro.observe(x)})}else $$('.rv,.gl li').forEach(function(x){x.classList.add('on')});
var ri=$('.rise i');if(ri&&st)addEventListener('scroll',function(){var r=st.getBoundingClientRect();ri.style.transform='scaleY('+Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)))+')'},{passive:true});
// ৩ডি প্রজেক্ট: কাছে এলে কোড আসে
$$('.d3').forEach(function(x){if('IntersectionObserver' in window)new IntersectionObserver(function(E){document.documentElement.classList.toggle('see3',E[0].isIntersecting)},{rootMargin:'-45% 0px -8% 0px'}).observe(x.querySelector('.d3w'));var b=x.querySelector('.d3w'),go=function(){if(go.d)return;go.d=1;var s=document.createElement('script');s.src='/t3.js?'+VPD.v;s.onload=function(){try{if(!VPD3D.ok())throw 0;var d=JSON.parse(x.querySelector('script').textContent);var nk=x.nextElementSibling;nk=nk&&nk.querySelector('.nks');if(nk){var g=function(){VPD3D.gallery(nk,d,{lang:VPD.lang})};if('IntersectionObserver' in window)new IntersectionObserver(function(E,o){if(E[0].isIntersecting){o.disconnect();g()}},{rootMargin:'600px'}).observe(nk);else g()}window.v3=VPD3D.mount(b,d,{lang:VPD.lang,phone:VPD.phone,step:(location.hash.match(/^#3d-(\w+)$/)||[0,"done"])[1],onflat:function(l){open('https://wa.me/88'+VPD.phone+'?text='+encodeURIComponent((VPD.lang==='en'?'Assalamu alaikum, I would like to know about: '+(d.nameEn||d.nameBn)+', ':'আসসালামু আলাইকুম, জানতে চাই: '+d.nameBn+', ')+l),'_blank','noopener')}})}catch(e){no()}};var no=function(){var p=b.querySelector('p');if(p)p.textContent=VPD.lang==='en'?'This phone cannot show the 3D view.':'এই ফোনে ৩ডি চালানো গেল না।'};s.onerror=no;document.head.append(s)};
if('IntersectionObserver' in window){new IntersectionObserver(function(E,o){if(E[0].isIntersecting){o.disconnect();go()}},{rootMargin:'500px'}).observe(x)}else go();if(/^#3d/.test(location.hash)){go();setTimeout(function(){x.scrollIntoView()},60)}});
})();
