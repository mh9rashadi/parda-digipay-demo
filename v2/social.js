(()=>{
const k=location.pathname.split('/').pop().split('.')[0], S=sessionStorage,go=id=>location.href=id==='end'?'../index.html':id+'.html';
if(['setup','home'].includes(k)){
 S.setItem('entry',k);
 if(PD.q.get('path')){localStorage.removeItem('dp');S.setItem('scenario',PD.q.get('path'));S.removeItem('pending')}
}
if(k==='active'){localStorage.setItem('dp','on');S.removeItem('pending')}
if(k==='pending'||k==='fix')S.setItem('pending',k)
const data=e=>document.querySelector(e);
if(k==='methods'){
 data('.topbar a').dataset.back='';
 document.addEventListener('DOMContentLoaded',()=>{
 const dp=data('#m-digipay'),detail=data('#row-dp .d:last-child');
 const reflect=()=>{detail.textContent=dp.checked?'روشنه و خریدار دیجی‌پی رو می‌بینه.':'نمایش برای خریدار خاموشه.'};
 dp.addEventListener('change',reflect);reflect()
 })
}
if(k==='apply'){
 const field=document.querySelectorAll('.dpinput input')[1];
 field.readOnly=false;field.maxLength=31;field.autocomplete='off';field.spellcheck=false;
 field.value=S.getItem('pending')==='fix'?'@bahare.galery':'@bahare.gallery';
 field.addEventListener('input',()=>field.setCustomValidity(''));
}
if(k==='setup')data('.topbar a').dataset.next='home';
if(k==='preview'){
 const list=data('.dplist'),pm=PD.seller.get('payMethods')||{};
 if(localStorage.getItem('dp')==='off')list.lastElementChild.hidden=true;
 if(pm.card===false)list.children[1].hidden=true;
 if(pm.bnpl!==false)list.children[1].insertAdjacentHTML('afterend','<div class="li"><span class="icon-chip butter"><i data-i="percent"></i></span><span class="grow"><span class="t">خرید قسطی</span><span class="d">سایر روش‌های اعتباری فروشگاه</span></span></div>');
 PD.icons(list)
}
if(k==='later'&&S.getItem('pending')){data('.dplist button').dataset.next=S.getItem('pending');data('.dplist .d').textContent='پیگیری درخواست قبلی دیجی‌پی'}
document.addEventListener('click',e=>{
 if(e.target.closest('.cp-nb-go,.cp-nb,.cp-host'))return;
 let a=e.target.closest('[data-next],[data-back],a,button,[data-go]');if(!a||a.id==='save')return;
 e.preventDefault();e.stopImmediatePropagation();
 if(a.hasAttribute('data-back')){if(document.referrer.includes('/screens/')||history.length>1&&S.getItem('from'+k))history.back();else go(S.getItem('entry')||'end');return}
 let to=a.dataset.next;
 if(to){
 if(k==='apply'&&to==='contract'){
 let field=document.querySelectorAll('.dpinput input')[1];
 if(field.value.trim().replace(/^@/,'')!=='bahare.gallery'){field.setCustomValidity('شناسهٔ پیج متصل باید @bahare.gallery باشه.');field.reportValidity();return}
 S.removeItem('pending')
 }
 if(k==='methods'&&!data('#save').disabled){PD.toast('اول تغییراتت رو ذخیره کن.','info');return}
 S.setItem('from'+to,k);go(to);return
 }
 if(k==='setup'){go('home');return}
 PD.toast('این نمونه فقط مسیر دیجی‌پی رو نمایش می‌ده.','info')
},true)
})();

