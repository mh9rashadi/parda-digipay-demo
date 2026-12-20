for(const key of ['localStorage','sessionStorage']){
 const raw=window[key],prefix='digipay-lab-v2:';
 const store={getItem:k=>raw.getItem(prefix+k),setItem:(k,v)=>raw.setItem(prefix+k,v),removeItem:k=>raw.removeItem(prefix+k),clear:()=>Object.keys(raw).filter(k=>k.startsWith(prefix)).forEach(k=>raw.removeItem(k))};
 Object.defineProperty(window,key,{value:store,configurable:true})
}