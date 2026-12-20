const host=document.querySelector('#shell');
const businessFlow=new URLSearchParams(location.search).get('flow')==='merchant';
host.className=businessFlow?'merchant':'buyer';
const acts=new Map();let serial=0;
function bind(fn){acts.set(++serial,fn);return 'data-act="'+serial+'"'}
function action(label,fn,style='primary'){return '<button type="button" class="action '+style+'" '+bind(fn)+'>'+label+'</button>'}
function go(url){location.assign(url)}
function icon(name){
 const paths={
 bell:'M5 16v-6a7 7 0 0 1 14 0v6l2 2H3zM10 21q2 2 4 0',
 headset:'M3 13v-1a9 9 0 0 1 18 0v5q0 4-6 4M3 12h4v7H5q-2 0-2-2zM21 12h-4v6h4M14 21h-2',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 help:'M12 2a10 10 0 1 1-.01 0M9 9a3 3 0 1 1 5 2l-2 2v1m0 3h.01',
 coins:'M2 6a5 2 0 1 0 10 0a5 2 0 1 0-10 0M2 6v8q1 2 6 2M2 10q2 2 6 2m3-1a5.5 2 0 1 0 11 0a5.5 2 0 1 0-11 0M11 11v8q5 4 11 0v-8M11 15q5 4 11 0',
 receipt:'M4 3h16v18l-4-2-4 2-4-2-4 2zM8 8h.1m3 0h5M8 12h.1m3 0h5',
 store:'M3 10V8l2-5h14l2 5v2q-2 4-5 0-4 4-8 0-3 4-5 0M5 12v9h14v-9M10 21v-6h4v6',
 check:'M4 12l5 5L20 6',card:'M3 5h18v14H3ZM3 10h18M6 15h4',
 file:'M5 2h9l5 5v15H5ZM14 2v6h5M9 12h6m-6 4h4',clock:'M12 2a10 10 0 1 1-.01 0M12 6v6l4 3',
 shield:'M12 2l9 4q0 12-9 16Q3 18 3 6ZM8 12l3 3 5-6',back:'M4 12h16m-7-7 7 7-7 7',arrow:'M20 12H4m7-7-7 7 7 7',
 info:'M12 2a10 10 0 1 1-.01 0M12 11v5m0-9v.4',close:'M5 5l14 14m0-14L5 19',
 user:'M12 3a4 4 0 1 0 .01 0M4 21a8 7 0 0 1 16 0',link:'M9 15l6-6M13 6l2-2a4 4 0 0 1 6 6l-4 4M11 18l-2 2a4 4 0 0 1-6-6l4-4',
 calendar:'M3 5h18v16H3ZM3 10h18M7 3v4m10-4v4M8 15h2',wallet:'M20 8H3V5l15-3v6m2 0v13H3V8m17 5h-6v4h6',alert:'M12 3 2 21h20ZM12 10v4m0 3v.1',bag:'M4 8h16l1 13H3zM8 9V6a4 4 0 0 1 8 0v3'};
 return '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"><path d="'+(paths[name]||paths.info)+'"/></svg>'
}
function panel(html,tone=''){return '<section class="panel '+tone+'">'+html+'</section>'}
function kv(label,value){return '<div class="kv"><span>'+label+'</span><b>'+value+'</b></div>'}
function heading(title,description=''){return '<div class="heading"><h2>'+title+'</h2>'+(description?'<p>'+description+'</p>':'')+'</div>'}
function line(ic,title,desc=''){return '<div class="line"><span class="glyph">'+icon(ic)+'</span><div><b>'+title+'</b>'+(desc?'<p>'+desc+'</p>':'')+'</div></div>'}
function result(status,title,desc){return '<section class="result '+status+'"><div class="symbol">'+icon(({wait:'clock',success:'check',error:'close'})[status])+'</div><h2>'+title+'</h2><p>'+desc+'</p></section>'}
function render({title,body,footer,back,step,total}){
 if(businessFlow)return merchantPage({title,body,footer,back,step,total});
 document.title='دیجی‌پی | '+title;
 const fa=n=>n.toLocaleString('fa-IR');
 const progress=total>1?'<div class="progress">'+Array.from({length:total},(_,i)=>'<span class="'+(i<step?'on':'')+'"></span>').join('')+'</div>':'';
 const same=host.querySelector('h1')?.textContent===title;
 host.innerHTML='<header><div class="brand"><div class="identity"><img src="dp.svg" alt="">دیجی‌پی</div><span>'+(businessFlow?'پنل کسب‌وکارها':'درگاه پرداخت اعتباری')+'</span></div><div class="bar">'+(back?'<button aria-label="بازگشت" '+bind(back)+'>'+icon('back')+'</button>':'')+'<h1>'+title+'</h1>'+(total>1?'<small>مرحله '+fa(step)+' از '+fa(total)+'</small>':'')+'</div>'+progress+'</header><main>'+body+'</main><footer>'+footer+'</footer>';
 if(!same)scrollTo(0,0);
}
host.addEventListener('click',event=>{const b=event.target.closest('[data-act]');if(b)acts.get(Number(b.dataset.act))?.()});
if(businessFlow)merchant();else credit();
