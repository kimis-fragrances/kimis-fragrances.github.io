/* KIMI'S shop extras: trust strip, mood strip, filter/search/sort toolbar (homepage) */
(function(){
var svg=function(p){return '<svg viewBox="0 0 24 24">'+p+'</svg>'};
function detectAR(){var u=new URLSearchParams(location.search).get('lang');var l=(u==='ar'||u==='en')?u:(localStorage.getItem('kimis-lang')||document.documentElement.lang);return l==='ar'}
var TRUST=[
 {svg:'<path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="9"/>',en:['Long lasting','6 to 36 hours'],ar:['ثبات طويل','من 6 إلى 36 ساعة']},
 {svg:'<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/>',en:['Delivery in Egypt','To every governorate'],ar:['توصيل في مصر','لكل المحافظات']}
];
var MOODS=[
 {id:'fresh',svg:'<path d="M17.536 3.393c3.905 3.906 3.905 10.237 0 14.143c-3.906 3.905 -10.237 3.905 -14.143 0l14.143 -14.143" />
  <path d="M5.868 15.06a6.5 6.5 0 0 0 9.193 -9.192" />
  <path d="M10.464 10.464l4.597 4.597" />
  <path d="M10.464 10.464v6.364" />
  <path d="M10.464 10.464h6.364" />',en:['Fresh','Clean and cool'],ar:['منعش','نظيف وبارد'],kw:['برغموت','ليمون','برتقال','جريب فروت','ماندرين','مندرين','يوسفي','نعناع','بحرية','ماء','كيوي','أخضر']},
 {id:'warm',svg:'<path d="M9.3 5.2l5.9 12.9M12 4l5.9 12.9"/><path d="M9.3 5.2c-.9-1-.1-2.4 1.2-2.3.9.1 1.5.5 1.5 1.1"/><path d="M15.2 18.1c.9 1 .1 2.4-1.2 2.3-.9-.1-1.5-.5-1.5-1.1"/><path d="M6.3 13.2l.8 1.9 2.1-.3-1.2 1.6 1.2 1.7-2.1-.3-.8 1.9-.8-1.9-2.1.3 1.2-1.7-1.2-1.6 2.1.3z"/>',en:['Warm','Spicy and deep'],ar:['دافئ','حار وعميق'],kw:['قرفة','فلفل','هيل','زنجبيل','بخور','عنبر','تبغ','لابدانوم','أمبروكسان','إيليمي','إيلمي','كراوية']},
 {id:'sweet',svg:'<path d="M7.05 11.293l4.243 -4.243a2 2 0 0 1 2.828 0l2.829 2.83a2 2 0 0 1 0 2.828l-4.243 4.243a2 2 0 0 1 -2.828 0l-2.829 -2.831a2 2 0 0 1 0 -2.828z" />
  <path d="M16.243 9.172l3.086 -.772a1.5 1.5 0 0 0 .697 -2.516l-2.216 -2.217a1.5 1.5 0 0 0 -2.44 .47l-1.248 2.913" />
  <path d="M9.172 16.243l-.772 3.086a1.5 1.5 0 0 1 -2.516 .697l-2.217 -2.216a1.5 1.5 0 0 1 .47 -2.44l2.913 -1.248" />',en:['Sweet','Vanilla and caramel'],ar:['حلو','فانيليا وكراميل'],kw:['فانيليا','كراميل','توفي','برالينيه','عسل','حلوى','كومارين','تونكا']},
 {id:'woody',svg:'<path d="M12 5.5m-6 0a6 2.5 0 1 0 12 0a6 2.5 0 1 0 -12 0" />
  <path d="M18 5.5v4.626a1.415 1.415 0 0 1 1.683 2.18l-.097 .108l-1.586 1.586v4c0 1.61 -2.54 2.925 -5.725 3l-.275 0c-3.314 0 -6 -1.343 -6 -3v-2l-1.586 -1.586a1.414 1.414 0 0 1 1.586 -2.287v-6.627" />
  <path d="M10 12.5v1.5" />
  <path d="M14 16v1" />',en:['Woody','Oud and amber'],ar:['خشبي','عود وعنبر'],kw:['عود','خشب','أرز','صندل','ماهوجني','أبنوس','أمبروود','باتشولي','نجيل الهند','طحلب']},
 {id:'floral',svg:'<path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" />
  <path d="M12 2a3 3 0 0 1 3 3c0 .562 -.259 1.442 -.776 2.64l-.724 1.36l1.76 -1.893c.499 -.6 .922 -1 1.27 -1.205a2.968 2.968 0 0 1 4.07 1.099a3.011 3.011 0 0 1 -1.09 4.098c-.374 .217 -.99 .396 -1.846 .535l-2.664 .366l2.4 .326c1 .145 1.698 .337 2.11 .576a3.011 3.011 0 0 1 1.09 4.098a2.968 2.968 0 0 1 -4.07 1.098c-.348 -.202 -.771 -.604 -1.27 -1.205l-1.76 -1.893l.724 1.36c.516 1.199 .776 2.079 .776 2.64a3 3 0 0 1 -6 0c0 -.562 .259 -1.442 .776 -2.64l.724 -1.36l-1.76 1.893c-.499 .601 -.922 1 -1.27 1.205a2.968 2.968 0 0 1 -4.07 -1.098a3.011 3.011 0 0 1 1.09 -4.098c.374 -.218 .99 -.396 1.846 -.536l2.664 -.366l-2.4 -.325c-1 -.145 -1.698 -.337 -2.11 -.576a3.011 3.011 0 0 1 -1.09 -4.099a2.968 2.968 0 0 1 4.07 -1.099c.348 .203 .771 .604 1.27 1.205l1.76 1.894c-1 -2.292 -1.5 -3.625 -1.5 -4a3 3 0 0 1 3 -3z" />',en:['Floral','Rose and peony'],ar:['زهري','ورد وفاوانيا'],kw:['ورد','ياسمين','زهر','فاوانيا','فريزيا','ماجنوليا','أوركيد','بنفسج','هليوتروب','جاردينيا','إبرة الراعي','لافندر']},
 {id:'musky',svg:'<path d="M2 9a10 10 0 1 0 20 0" />
  <path d="M12 19a10 10 0 0 1 10 -10" />
  <path d="M2 9a10 10 0 0 1 10 10" />
  <path d="M12 4a9.7 9.7 0 0 1 2.99 7.5" />
  <path d="M9.01 11.5a9.7 9.7 0 0 1 2.99 -7.5" />',en:['Musky','Soft and close'],ar:['مسكي','ناعم وقريب'],kw:['مسك']}
];
var CHIPS=[['all','All','الكل'],['men','Men','رجالي'],['women','Women','نسائي'],['unisex','Unisex','للجنسين'],['musk','Musk','مسك']];
var P=[],state={q:'',g:'all',s:'def',mood:''};
function price(p){return p.size_prices?Math.min.apply(null,Object.values(p.size_prices)):p.price}
var MOODMAP=window.KIMIS_MOODMAP||{fivar:['sweet','warm'],fruza:['fresh'],prestige:['fresh'],aura:['warm'],phantom:['sweet','warm'],tropica:['fresh'],symphoria:['fresh'],inferno:['sweet'],glaze:['sweet'],fairy:['floral'],desire:['floral'],clean:['fresh'],'musk-pomegranate':['musky'],'musk-vanilla':['musky'],'musk-powder':['musky'],'caramel-elixir':['sweet'],athar:['floral','warm','woody'],priscus:['fresh'],royal:['musky','floral'],berry:['sweet','floral']};
window.KIMIS_MOODMAP=MOODMAP;
function moodOk(id,p){
 if(!state.mood)return true;
 return (MOODMAP[id]||[]).indexOf(state.mood)>-1;
}
function apply(){
 var AR=detectAR();
 var map={};P.forEach(function(p){map[p.id]=p});
 var shown=0,seen={};
 document.querySelectorAll('.products-grid').forEach(function(g){
  var n=0;var cs=[].slice.call(g.querySelectorAll('.product-card'));
  cs.forEach(function(c,i){c._i=i;var id=(c.querySelector('a.card__link[href]').getAttribute('href').match(/id=([^&]+)/)||[])[1];var p=map[id]||{};c._p=p;
   var hay=[p.id,p.name_ar,p.inspired_en,p.brand_en,p.name_en,c.getAttribute('aria-label')].join(' ').toLowerCase();
   var ok=(!state.q||hay.indexOf(state.q)>-1)&&(state.g=='all'||p.gender==state.g||(p.also_in||[]).indexOf(state.g)>-1)&&moodOk(id,p);
   if(ok)n++;c.style.display=ok?'':'none';c.classList.add('visible');if(ok&&!seen[id]){seen[id]=1;shown++}});
  cs.sort(function(a,b){var pa=price(a._p),pb=price(b._p);
   if(state.s=='lo')return pa-pb||a._i-b._i;if(state.s=='hi')return pb-pa||a._i-b._i;
   if(state.s=='az')return (a.getAttribute('aria-label')||'').localeCompare(b.getAttribute('aria-label')||'');return a._i-b._i}).forEach(function(c){g.appendChild(c)});
  var sec=g.closest('section');sec.querySelectorAll('.section-header').forEach(function(x){x.classList.add('visible')});sec.setAttribute('data-n',n+'/'+cs.length);sec.style.display=(n>0)?'block':'none';
 });
 var tbc=document.getElementById('tbc');if(tbc)tbc.textContent=shown+(AR?' عطر':' perfumes');
 var tbe=document.getElementById('tbe');if(tbe)tbe.style.display=shown?'none':'block';
}
function run(){
 var AR=detectAR();
 document.querySelectorAll('.trust,.mood,.tb,.tb__empty').forEach(function(e){e.remove()});
 var mq=document.querySelector('.marquee'),w=document.getElementById('winter');
 if(!mq)return;
 var trust=document.createElement('div');trust.className='trust';
 trust.innerHTML='<div class="trust__in">'+TRUST.map(function(i){var t=AR?i.ar:i.en;return '<div class="trust__it"><span class="trust__ic">'+svg(i.svg)+'</span><div><div class="trust__t">'+t[0]+'</div>'+(t[1]?'<div class="trust__d">'+t[1]+'</div>':'')+'</div></div>'}).join('')+'</div>';
 mq.parentNode.insertBefore(trust,mq.nextSibling);
 var mood=document.createElement('section');mood.className='mood';
 mood.innerHTML='<div class="mood__h">'+(AR?'تسوّق حسب المزاج':'Shop by mood')+'</div><div class="mood__row">'+MOODS.map(function(x){var t=AR?x.ar:x.en;return '<div class="mood__it'+(x.id==state.mood?' on':'')+'" data-m="'+x.id+'">'+svg(x.svg)+'<b>'+t[0]+'</b><i>'+t[1]+'</i></div>'}).join('')+'</div>';
 trust.parentNode.insertBefore(mood,trust.nextSibling);
 var tb=document.createElement('div');tb.className='tb';
 tb.innerHTML='<div class="tb__in"><label class="tb__search">'+svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>')+'<input id="tbq" type="search" placeholder="'+(AR?'ابحث بالاسم أو الموديل...':'Search by name or inspired by...')+'"></label><div class="tb__chips">'+CHIPS.map(function(c){return '<button class="tb__chip'+(c[0]==state.g?' on':'')+'" data-g="'+c[0]+'">'+(AR?c[2]:c[1])+'</button>'}).join('')+'</div><select class="tb__sort" id="tbs"><option value="def"'+(state.s=='def'?' selected':'')+'>'+(AR?'ترتيب: المميز':'Sort: Featured')+'</option><option value="lo"'+(state.s=='lo'?' selected':'')+'>'+(AR?'السعر: الأقل أولاً':'Price: low to high')+'</option><option value="hi"'+(state.s=='hi'?' selected':'')+'>'+(AR?'السعر: الأعلى أولاً':'Price: high to low')+'</option><option value="az"'+(state.s=='az'?' selected':'')+'>'+(AR?'الاسم: أ إلى ي':'Name: A to Z')+'</option></select><span class="tb__count" id="tbc"></span></div>';
 if(w){w.parentNode.insertBefore(tb,w);
 var em=document.createElement('div');em.className='tb__empty';em.id='tbe';
 em.textContent=AR?'لا توجد عطور مطابقة. جرّب اسمًا آخر أو امسح الفلاتر.':'No perfumes match. Try another name or clear the filters.';
 w.parentNode.insertBefore(em,w);
 tb.querySelector('#tbq').value=state.q;}
 mood.addEventListener('click',function(e){
  var t=e.target.closest('.mood__it');if(!t)return;
  location.href='mood.html?m='+t.dataset.m;
 });
 if(w){tb.addEventListener('click',function(e){var b=e.target.closest('.tb__chip');if(!b)return;state.g=b.dataset.g;tb.querySelectorAll('.tb__chip').forEach(function(x){x.classList.toggle('on',x==b)});apply()});
 tb.querySelector('#tbq').addEventListener('input',function(e){state.q=e.target.value.trim().toLowerCase();apply()});
 tb.querySelector('#tbs').addEventListener('change',function(e){state.s=e.target.value;apply()});}
 document.querySelectorAll('.sec-all').forEach(function(a){a.textContent=AR?(a.dataset.ar||a.textContent):(a.dataset.en||a.textContent)});
 if(P.length)apply();
}
run();
var h=new URLSearchParams(location.search);
if(h.get('g'))state.g=h.get('g');
if(h.get('s'))state.s=h.get('s');
if(h.get('q'))state.q=h.get('q').toLowerCase();
if(h.get('mood'))state.mood=h.get('mood');
fetch('../data/products.json').then(function(r){return r.json()}).then(function(d){P=d.products;
 var t=0;(function wf(){if(document.querySelector('.product-card')||t++>40){run()}else setTimeout(wf,100)})();
});
var lastL=document.documentElement.lang;
new MutationObserver(function(){if(document.documentElement.lang!==lastL){lastL=document.documentElement.lang;run()}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
