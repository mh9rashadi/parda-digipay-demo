function merchant() {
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
    ['عضویت در شبکه پذیرندگان',heading('ثبت فروشگاه در دیجی‌پی','برای دریافت پرداخت اعتباری، اطلاعات فروشگاهتان را بررسی کنید.')+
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
