const groups=['اتصال فروشنده','خرید مشتری','پیگیری سفارش'];
const $=id=>document.getElementById(id);

const labels=['همه','فروشنده','خریدار','سفارش'];
function filter(i){
 
 $('filters').innerHTML=labels.map((l,j)=>'<button aria-pressed="'+(i===j)+'" onclick="filter('+j+')">'+l+'</button>').join('');
 $('catalog').innerHTML=groups.map((g,j)=>{
 const items=flows.filter(f=>f[1]===j);
 if(i && i!==j+1)return '';
 return '<h2 class="sec-label">'+g+' · '+items.length.toLocaleString('fa-IR')+'</h2><section class="glass list">'+items.map(([id,,title,desc],k)=>'<a class="li" target="_blank" rel="noopener" href="start.html#'+id+'"><span class="icon-chip '+['mint','butter','sky'][j]+'">'+(k+1).toLocaleString('fa-IR')+'</span><span class="grow"><span class="t">'+title+'</span><span class="d">'+desc+'</span></span><i class="chev ic-18" data-i="chev">'+PD.svg('chev','ic-18')+'</i></a>').join('')+'</section>'
 }).join('');
}
filter(0);