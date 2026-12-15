(function(){
var H=document.documentElement;
window.LANG=H.classList.contains('en')?'en':'ko';
window.T=function(v){if(v&&typeof v==='object'&&!Array.isArray(v))return v[LANG]!=null?v[LANG]:(v.ko!=null?v.ko:v.en);return v};
window.ONLY_ONE=function(v){return !(v&&typeof v==='object'&&v.ko!=null&&v.en!=null)};
function mark(){document.querySelectorAll('[data-setlang]').forEach(function(b){b.classList.toggle('on',b.dataset.setlang===LANG)});if(window.TT)document.title=TT[LANG]}
window.setLang=function(l){LANG=l;H.classList.toggle('en',l==='en');H.lang=l;try{localStorage.setItem('creedLang',l)}catch(e){}mark();document.dispatchEvent(new CustomEvent('langchange'))};
document.addEventListener('click',function(e){var b=e.target.closest('[data-setlang]');if(b){setLang(b.dataset.setlang)}});
mark();
})();