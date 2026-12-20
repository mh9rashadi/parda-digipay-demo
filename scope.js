(()=>{
const tab=window.sessionStorage,id='parda-dp-run-v3';
if(!location.pathname.includes('/screens/'))tab.removeItem(id)
const run=JSON.parse(tab.getItem(id)||'null');
if(!run){
for(const key of ['localStorage','sessionStorage']){
 const raw=window[key],prefix='digipay-lab-v2:';
 const store={getItem:k=>raw.getItem(prefix+k),setItem:(k,v)=>raw.setItem(prefix+k,v),removeItem:k=>raw.removeItem(prefix+k),clear:()=>Object.keys(raw).filter(k=>k.startsWith(prefix)).forEach(k=>raw.removeItem(k))};
 Object.defineProperty(window,key,{value:store,configurable:true})
}
return;
}
const save=()=>tab.setItem(id,JSON.stringify(run));
for(const key of ['localStorage','sessionStorage']){
 const obj=run[key];
 const store={getItem:k=>obj[k]??null,setItem:(k,v)=>{obj[k]=String(v);save()},removeItem:k=>{delete obj[k];save()},clear:()=>{Object.keys(obj).forEach(k=>delete obj[k]);save()}};
 Object.defineProperty(window,key,{value:store,configurable:true})
}
const state=new URLSearchParams(location.search).get('state'),out=run.outcome;
if(state==='gateway'&&out==='month')window.addEventListener('load',()=>document.querySelector('[data-v="month"]').click());
const match=state==='pending'&&['fix','reject'].includes(out)||state==='gateway'&&['unknown','failed'].includes(out)||state==='pay'&&['apply','low'].includes(out);
if(match)window.addEventListener('click',e=>{
 const target=e.target.closest('footer .btn-primary');
 if(!target||state==='pay'&&!target.href.includes('gateway'))return;
 e.preventDefault();e.stopImmediatePropagation();run.outcome=null;save();
 location.href='checkout.html?state='+out;
},true);
})();
