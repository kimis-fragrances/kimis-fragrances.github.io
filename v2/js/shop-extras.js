/* KIMI'S shop extras: trust strip, mood strip, filter/search/sort toolbar (homepage) */
(function(){
var svg=function(p){return '<svg viewBox="0 0 24 24">'+p+'</svg>'};
function detectAR(){var u=new URLSearchParams(location.search).get('lang');var l=(u==='ar'||u==='en')?u:(localStorage.getItem('kimis-lang')||document.documentElement.lang);return l==='ar'}
var TRUST=[
 {svg:'<path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="9"/>',en:['Long lasting','6 to 36 hours'],ar:['ثبات طويل','من 6 إلى 36 ساعة']},
 {svg:'<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/>',en:['Delivery in Egypt','To every governorate'],ar:['توصيل في مصر','لكل المحافظات']}
];
var MOODS=[
 {id:'fresh',svg:'<path d="M12 3c3 4 5 6.5 5 10a5 5 0 0 1-10 0c0-3.5 2-6 5-10z"/>',en:['Fresh','Clean and cool'],ar:['منعش','نظيف وبارد'],kw:['برغموت','ليمون','برتقال','جريب فروت','ماندرين','مندرين','يوسفي','نعناع','بحرية','ماء','كيوي','أخضر']},
 {id:'warm',svg:'<path d="M12 3c1 3 4 4 4 8a4 4 0 0 1-8 0c0-2 1-3 2-4-.5 2 .5 3 1.5 3C11 8 11 5 12 3z"/><path d="M8 19h8"/>',en:['Warm','Spicy and deep'],ar:['دافئ','حار وعميق'],kw:['قرفة','فلفل','هيل','زنجبيل','بخور','عنبر','تبغ','لابدانوم','أمبروكسان','إيليمي','إيلمي','كراوية']},
 {id:'sweet',svg:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.500-7 10-7 10z"/>',en:['Sweet','Vanilla and caramel'],ar:['حلو','فانيليا وكراميل'],kw:['فانيليا','كراميل','توفي','برالينيه','عسل','حلوى','كومارين','تونكا']},
 {id:'woody',svg:'<path d="M12 21v-8M12 13c-4 0-6-3-6-7 4 0 6 3 6 7zM12 15c3 0 5-2 5-5-3 0-5 2-5 5z"/>',en:['Woody','Oud and amber'],ar:['خشبي','عود وعنبر'],kw:['عود','خشب','أرز','صندل','ماهوجني','أبنوس','أمبروود','باتشولي','نجيل الهند','طحلب']},
 {id:'floral',svg:'<circle cx="12" cy="12" r="2.200"/><path d="M12 9.800C10 6 11 3 12 3s2 3 0 6.800zM14.200 12c3.800-2 6.800-1 6.800 0s-3 2-6.800 0zM12 14.200C14 18 13 21 12 21s-2-3 0-6.800zM9.800 12C6 14 3 13 3 12s3-2 6.800 0z"/>',en:['Floral','Rose and peony'],ar:['زهري','ورد وفاوانيا'],kw:['ورد','ياسمين','زهر','فاوانيا','فريزيا','ماجنوليا','أوركيد','بنفسج','هليوتروب','جاردينيا','إبرة الراعي','لافندر']},
 {id:'musky',svg:'<path d="M6 17c0-6 4-10 12-10 0 8-4 12-10 12"/><path d="M6 17c3-3 5-5 8-7"/>',en:['Musky','Soft and close'],ar:['مسكي','ناعم وقريب'],kw:['مسك']}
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
