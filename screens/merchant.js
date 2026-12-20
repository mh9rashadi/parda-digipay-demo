function firstBusiness() {
  const requested = new URLSearchParams(location.search).get('kind');
  const kind = ['yes','web','no'].includes(requested) ? requested : 'no';
  const existing = kind === 'yes', social = kind === 'no';
  const outlet = social ? 'پیج اینستاگرام' : 'فروشگاه اینترنتی';
  const home = 's-digipay-01.html';
  sessionStorage.setItem('merchantKind',kind);
  sessionStorage.removeItem('merchantResult');
  const leave = () => go(home+'?state='+kind);
  const business = panel(line('store','گالری بهاره','پوشاک و اکسسوری')+
    kv('نوع کسب‌وکار','شخص حقیقی')+kv('طرف قرارداد','مالک فروشگاه'));
  const screens = existing ? [
    ['اتصال فروشگاه',heading('اتصال گالری بهاره به پردا','فروشگاه ثبت‌شده در حساب دیجی‌پی‌تان را بررسی کنید.')+
      business+panel(kv('ابزار پذیرش','درگاه پرداخت اعتباری')+kv('وضعیت پذیرندگی','فعال'))+
      line('shield','دسترسی پردا','پردا وضعیت اتصال فروشگاه و نتیجهٔ پرداخت سفارش‌ها را دریافت می‌کند.'),
      'اتصال به پردا']
  ] : [
    ['عضویت در شبکه پذیرندگان',heading('ثبت فروشگاه در دیجی‌پی','برای فعال‌سازی فروش اعتباری، اطلاعات فروشگاهتان را بررسی کنید.')+
      panel(line('store','کسب‌وکار و طرف قرارداد','مشخصات فروشگاه و حساب تسویه')+
      line('card','شعبه و ابزار پذیرش','محل فروش و روش دریافت پرداخت')+
      line('file','مدارک و قرارداد','بررسی شرایط همکاری و ارسال درخواست')),
      'شروع'],
    ['اطلاعات کسب‌وکار',heading('کسب‌وکار و طرف قرارداد','مشخصات ثبت‌شده در حساب دیجی‌پی شما')+business+
      panel(line('wallet','حساب تسویه','شبای تأییدشده به نام مالک فروشگاه'))+
      line('info','پیگیری تسویه','گزارش و درخواست تسویه در پنل کسب‌وکارهای دیجی‌پی در دسترس است.'),
      'تأیید و ادامه'],
    ['شعبه و ابزار پذیرش',heading('فروشگاه آنلاین','ابزار پذیرش را برای شعبهٔ گالری بهاره بررسی کنید.')+
      panel(kv('نوع شعبه',outlet)+kv('محل خرید','پردا'))+
      panel(line('card','درگاه پرداخت اعتباری','درخواست فعال‌سازی در صفحهٔ پرداخت پردا'))+
      (social ? panel(line('info','بررسی امکان اتصال','فعال‌سازی درگاه برای پیج اینستاگرام به بررسی دیجی‌پی نیاز دارد. لینک پرداخت فروشگاه با درگاه پردا متفاوت است.'),'warning') : ''),
      'ادامه'],
    ['شرایط همکاری',heading('فروش اعتباری','روش‌های درخواستی برای گالری بهاره')+
      panel(line('calendar','اعتبار ماهانه','بازپرداخت یک‌جا در ابتدای ماه بعد')+
      line('card','اعتبار چهارقسطی','قسط اول هنگام خرید و سه قسط در ماه‌های بعد'))+
      panel(line('file','شرایط تسویه و کارمزد','شرایط مالی بر اساس صنف و قرارداد فروشگاه شما با دیجی‌پی تعیین می‌شود.'),'tint'),
      'بررسی مدارک'],
    ['مدارک و قرارداد',heading('مرور درخواست','مدارک ثبت‌شده همراه درخواست فروشگاه بررسی می‌شوند.')+
      panel(line('user','مدارک هویتی مالک','ثبت شده در حساب دیجی‌پی')+
      line('file',social ? 'اطلاعات پیج و مجوزهای صنفی' : 'اطلاعات سایت، اینماد و مجوزهای صنفی','برای بررسی پذیرندگی'))+
      panel(kv('فروشگاه','گالری بهاره')+kv('نوع شعبه',outlet)+kv('درخواست','اتصال به پردا'))+
      line('shield','قرارداد پذیرندگی','ارسال درخواست به‌معنای امضای قرارداد نیست. پیگیری و تکمیل قرارداد در پنل دیجی‌پی انجام می‌شود.'),
      'ارسال درخواست']
  ];
  function show(index) {
    const [title,content,label]=screens[index];
    const next=()=>index+1<screens.length ? show(index+1) : done();
    render({title,body:'<div class="stack">'+content+'</div>',
      footer:action(label,next)+action('انصراف و بازگشت به پردا',leave,'text'),
      back:index ? ()=>show(index-1) : leave,step:index+1,total:screens.length});
    window.scrollTo(0,0);
  }
  function done(){
    sessionStorage.setItem('merchantResult',social?'pending':'connected');
    const target=home+'?state='+(existing?'connected':'pending');
    render({title:existing?'نتیجهٔ اتصال':'نتیجهٔ درخواست',
      body:'<div class="stack">'+result(existing?'success':'wait',existing?'فروشگاه به پردا متصل شد':'درخواست شما ثبت شد',
        existing?'برای مدیریت نمایش دیجی‌پی در صفحهٔ خرید، به پردا برگردید.':'پس از بررسی درخواست، وضعیت اتصال را در روش‌های پرداخت پردا ببینید.')+
        panel(kv('فروشگاه','گالری بهاره')+kv('پلتفرم','پردا')+kv('وضعیت',existing?'متصل':'در حال بررسی'))+'</div>',
      footer:action('بازگشت به پردا',()=>go(target))});
    window.scrollTo(0,0);
  }
  show(0);
}

function merchantPage({title,body,footer='',back,step,total,dashboard=false,caption=''}){
 const fa=n=>n.toLocaleString('fa-IR');
 document.title=title+' | دیجی‌پی';
 host.className='merchant'+(dashboard?' dashboard':'');
 const progress=total>1?'<div class="step"><div><b>'+(caption||'عضویت در شبکه پذیرندگان')+'</b><small>'+fa(step)+' از '+fa(total)+'</small></div><div class="progress">'+Array.from({length:total},(_,k)=>'<span class="'+(k<step?'on':'')+'"></span>').join('')+'</div></div>':'';
 const right=back?'<button aria-label="بازگشت" '+bind(back)+'>'+icon('back')+'</button>':'<span></span>';
 const left=dashboard?'<span>'+icon('bell')+icon('user')+'</span>':'<span></span>';
 host.innerHTML='<header><div class="bar">'+right+'<h1>'+title+'</h1>'+left+'</div></header>'+progress+'<main>'+body+'</main>'+(footer?'<footer>'+footer+'</footer>':'');
 scrollTo(0,0)
}
function merchant(){
 const kind=new URLSearchParams(location.search).get('kind');
 if(kind==='web')return firstBusiness();
 const returning=kind==='yes';
 sessionStorage.setItem('merchantKind',returning?'yes':'no');
 sessionStorage.removeItem('merchantResult');
 const exit=()=>go('s-digipay-01.html?state='+(returning?'yes':'no'));
 let online=false,platform='',active=false,category=0;
 const chip=(s,t='')=>'<span class="tag '+t+'">'+s+'</span>';
 const note=t=>'<div class="note"><b>'+icon('info')+'توجه داشته باشید</b>'+t+'</div>';
 const primary=(title,fn,disabled=false)=>'<button class="action primary" '+bind(fn)+(disabled?' disabled':'')+'>'+title+'</button>';
 const info=(title,copy,back)=>merchantPage({title,body:panel(heading(title,copy)),footer:action('بازگشت',back),back});
 const serviceNames=[
 ['help','آموزش‌ها و سوالات پرتکرار','برای ثبت صفحهٔ اینستاگرام از «مدیریت کسب و کار» وارد بخش شعبه‌ها شوید.'],
 ['receipt','مدیریت فروش و تراکنش‌ها','تراکنشی برای این شعبه ثبت نشده است.'],
 ['calendar','تقویم مالی تسویه','تسویه‌ای برای این دوره ثبت نشده است.'],
 ['wallet','مدیریت بازگشت وجه (ریفاند)','درخواست بازگشت وجهی ثبت نشده است.'],
 ['headset','پشتیبانی و تیکت','تیکت بازی ندارید.'],
 ['bag','مدیریت کالاها و موجودی'],['wallet','دارایی و کیف پول'],['card','آمار و عملکرد']];
 const tools=[['store','شعبه‌ها'],['coins','شرایط تسویه'],['bag','کسب‌وکار',1],['file','مدارک و مجوز',1],['user','کارکنان',1],['file','قراردادها'],['shield','دسترسی',2],['grid','همه',1]];
 function dashboard(){
  const business=panel('<div class="businessDP"><span class="tileDP">'+icon('store')+'</span><div><b>گالری بهاره</b><br><small>'+(active?'لینک پرداخت فعال است':'بعضی ابزارهای پذیرش فعال شده‌اند')+'</small></div>'+chip('فعال','green')+'</div>');
  const list='<section class="services">'+serviceNames.map(([ic,t,d])=>d?'<button class="service" '+bind(()=>info(t,d,dashboard))+'>'+icon(ic)+t+'</button>':'<div class="service soon">'+icon(ic)+t+chip('به‌زودی')+'</div>').join('')+'</section>';
  const guide='<button class="guideDP" '+bind(branches)+'>'+icon('store')+'<span>فروش در شبکه‌های اجتماعی<br><b>افزودن شعبهٔ آنلاین</b></span>'+icon('arrow')+'</button>';
  const management=panel('<b>مدیریت کسب و کار</b><div class="toolsDP">'+tools.map(([ic,t,state],i)=>{
   const label='<span class="tileDP">'+icon(ic)+'</span>'+t+(state?'<i class="'+(state===2?'newDP':'')+'">'+(state===2?'جدید':'به‌زودی')+'</i>':'');
   const detail=['','شرایط هر ابزار پذیرش در قرارداد همان شعبه مشخص می‌شود.','','','','قرارداد فروش اعتباری · گالری بهاره','مدیریت دسترسی‌های صاحب کسب‌وکار'];
   return state===1?'<span>'+label+'</span>':'<button '+bind(i===0?branches:()=>info(t,detail[i],dashboard))+'>'+label+'</button>'
  }).join('')+'</div>');
  merchantPage({dashboard:true,title:'پنل پذیرندگان دیجی‌پی',body:business+(active?panel(line('link','لینک پرداخت',platform+' · گالری بهاره')+kv('وضعیت',chip('فعال','green'))):'')+list+guide+management,
    footer:active?action('بازگشت به پردا',()=>go('s-digipay-01.html?state=pending')):action('بازگشت به پردا',exit,'text')})
 }
 function branches(){
  const tabs=['همه‌ی شعبه‌ها','شعبه‌های حضوری','شعبه‌های آنلاین'];
  merchantPage({title:'شعبه‌ها',back:dashboard,body:'<input class="searchDP" type="search" maxlength="50" aria-label="جست‌وجوی شعبه" placeholder="جست‌وجوی شعبه" autocomplete="off"><div class="tabs">'+tabs.map((t,j)=>'<button aria-pressed="'+(category===j)+'" '+bind(()=>{category=j;branches()})+'>'+t+'</button>').join('')+'</div><div id="branches" class="stack"></div>',
    footer:primary('＋ افزودن شعبه جدید',selectKind)});
  const input=host.querySelector('.searchDP');
  function refresh(){
   let list='';
   if(category!==1&&'گالری بهاره'.includes(input.value.trim())){
    if(returning)list+='<button class="branch" '+bind(detail)+'><div><b>گالری بهاره</b>'+chip('آنلاین','blue')+'</div><small>پوشاک و اکسسوری</small><small dir="ltr">bahareh.example</small><p>درگاه پرداخت یکپارچه (UPG)</p></button>';
    if(active)list+='<button class="branch" '+bind(dashboard)+'><div><b>گالری بهاره</b>'+chip(platform,'blue')+'</div><p>لینک پرداخت</p></button>';
   }
   host.querySelector('#branches').innerHTML=list||result('wait','شعبه‌ای پیدا نشد','برای اضافه کردن فروشگاه، «افزودن شعبه جدید» را انتخاب کنید.')
  }
  input.oninput=refresh;refresh()
 }
 function detail(){
  merchantPage({title:'گالری بهاره',back:branches,body:panel(line('store','گالری بهاره','پوشاک و اکسسوری')+kv('سایت','bahareh.example'))+heading('ابزار پذیرش‌ها')+panel(line('card','درگاه پرداخت یکپارچه','فعال'))+line('shield','اتصال به پردا','با تأیید شما، وضعیت اتصال فروشگاه و نتیجهٔ پرداخت سفارش‌ها در اختیار پردا قرار می‌گیرد.'),
    footer:action('اتصال فروشگاه به پردا',()=>{
     sessionStorage.setItem('merchantResult','connected');
     merchantPage({title:'اتصال به پردا',body:result('success','فروشگاه به پردا متصل شد','نمایش دیجی‌پی به خریدار را در تنظیمات پردا مدیریت کنید.'),footer:primary('بازگشت به پردا',()=>go('s-digipay-01.html?state=connected'))})
    })})
 }
 function selectKind(){
  const choice=(title,mode,ic)=>'<button class="choice" role="radio" aria-checked="'+(online===mode)+'" '+bind(()=>{online=mode;selectKind()})+'><span class="badge">'+icon(ic)+'</span>'+title+'<span class="dot"></span></button>';
  merchantPage({title:'افزودن شعبه جدید',back:branches,body:heading('نوع فروشگاه خود را انتخاب کنید.')+choice('شعبه حضوری','offline','store')+choice('فروشگاه آنلاین','online','card'),
   footer:note('اگر چند فروشگاه دارید، هر شعبه را جداگانه ثبت کنید.')+primary('تایید و ادامه',()=>online==='online'?showTools():info('شعبه حضوری','برای فروش از طریق پردا، فروشگاه آنلاین را انتخاب کنید.',selectKind),!online)})
 }
 function showTools(){
  const dialog=document.createElement('dialog');dialog.className='sheetDP';dialog.setAttribute('aria-label','ابزار پذیرش‌ها');
  function paint(){
   dialog.innerHTML='<h2><button aria-label="بستن" '+bind(()=>dialog.close())+'>'+icon('close')+'</button>ابزار پذیرش‌ها</h2><section><p>برای افزودن شعبه جدید ابتدا یک ابزار پذیرش را انتخاب کنید.</p>'+['اینستاگرام','بله','به‌زودی'].map((label,n)=>'<button class="tool" role="radio" aria-checked="'+(platform===label)+'" '+(n===2?'disabled':bind(()=>{platform=label;paint()}))+'><span class="dot"></span>'+(n===2?'درگاه پرداخت یکپارچه (UPG)':'لینک پرداخت')+chip(label,n===2?'':'blue')+'</button>').join('')+primary('تایید و ادامه',()=>{dialog.close();form()},!platform)+'</section>'
  }
  paint();dialog.onclose=()=>dialog.remove();host.appendChild(dialog);dialog.showModal()
 }
 function stage(step,body,next,back,foot=''){
  merchantPage({title:'افزودن شعبه آنلاین',caption:'لینک پرداخت/'+platform,step,total:3,body,back,footer:foot||primary('تایید و ادامه',next)})
 }
 function form(){
  const field=(label,value,required=false,hint='',locked=false)=>'<div class="fieldWrap"><div class="fieldDP'+(locked?' lock':'')+'"><span>'+label+(required?' <i>*</i>':'')+'</span><b><bdi>'+value+'</bdi></b></div>'+(hint?'<small>'+hint+'</small>':'')+'</div>';
  stage(1,heading('اطلاعات زیر را وارد کنید.')+field('آیدی صفحه '+platform,'bahareh.shop',true)+field('تعداد دنبال کننده','۲٬۴۸۰')+field('ایمیل','shop@bahareh.example',true,'ایمیل برای اطلاع‌رسانی دیجی‌پی استفاده می‌شود.')+field('اصناف و دسته‌بندی‌ها','پوشاک و اکسسوری',true,'همهٔ شعب باید در یک صنف فعالیت کنند.',true)+field('زیرمجموعه دسته‌بندی','شال و روسری',true,'',true),terms,()=>{selectKind();showTools()})
 }
 function terms(){
  stage(2,heading('بند تسویه')+panel(kv('فروشگاه','گالری بهاره')+kv('ابزار پذیرش','لینک پرداخت')+kv('شبکه',platform))+heading('شبکه مشتریان دیجی‌پی')+panel(kv('نوع پرداخت','خرید اعتباری')+kv('تسویه','مستقیم با فروشگاه')+kv('کارمزد و دورهٔ تسویه','طبق قرارداد پذیرنده'))+note('شرایط مالی هر ابزار را پیش از تایید در قرارداد شعبه بررسی کنید.'),agreement,form)
 }
 function agreement(){
  stage(3,heading('الحاقیه قرارداد همکاری')+panel(line('file','افزودن شعبه آنلاین','گالری بهاره · '+platform)+kv('ابزار پذیرش','لینک پرداخت'))+heading('شرایط همکاری','شرایط تسویه، کارمزد و تعهدات این شعبه در الحاقیه قرارداد پذیرندگی مشخص می‌شود.')+'<label class="contractDP"><input type="checkbox"><span>الحاقیه قرارداد را خوانده‌ام و می‌پذیرم.</span></label>',null,terms,primary('تایید',()=>{
   active=true;sessionStorage.setItem('merchantKind','no');sessionStorage.setItem('merchantResult','pending');dashboard()
  },true));
  host.querySelector('input').onchange=e=>host.querySelector('footer button').disabled=!e.target.checked
 }
 dashboard()
}
