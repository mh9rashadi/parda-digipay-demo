function seller(id) {
  const css = `<style>
  .sl-copy{margin:4px 0 10px;line-height:1.95;font-size:14px;color:#534b60}
  .sl-kicker{font-size:12px;color:#444b74;display:block;font-weight:600;margin-bottom:5px}
  .sl-h{font-size:19px;font-weight:750;line-height:1.65;display:block;margin:3px 0}
  .sl-line,.sl-switch{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 0;font-size:14px}
  .sl-line+.sl-line,.sl-switch+.sl-switch{border-top:1px solid #323b6617}
  .sl-switch{width:100%;text-align:right;background:none;color:inherit;border:none;font:inherit;cursor:pointer}
  .sl-switch small{display:block;font-size:12px;color:#655d6b;margin-top:3px}
  .sl-switch i{flex:none;display:block;width:44px;height:26px;border-radius:20px;background:#c9c6cc;padding:3px;box-sizing:border-box}
  .sl-switch i:after{content:"";display:block;width:20px;height:20px;border-radius:50%;background:white;box-shadow:0 1px 4px #0002}
  .sl-switch[aria-checked=true] i{background:#277558}
  .sl-switch[aria-checked=true] i:after{margin-right:18px}
  .sl-note{font-size:12px;color:#625968;line-height:1.9;margin:10px 3px}
  .sl-progress{display:flex;gap:5px;margin:0 0 16px}.sl-progress i{flex:1;height:5px;background:#323b6619;border-radius:6px}.sl-progress .done{background:#277558}
  </style>`;
  const screen = (title, body, foot, back) => page(title,css+body,foot,back);
  const note = t=>'<p class="sl-note">'+t+'</p>';
  const hero = (tag,title,copy,tone='blue',step=0) => card(
    (step?'<div class="sl-progress">'+[1,2,3,4].map(n=>'<i class="'+(n<=step?'done':'')+'"></i>').join('')+'</div>':'')+
    '<span class="sl-kicker">'+tag+'</span><strong class="sl-h">'+title+'</strong><div class="sl-copy">'+copy+'</div>',tone);
  const line = (a,b)=>'<div class="sl-line"><span>'+a+'</span><b>'+b+'</b></div>';
  const toggle = (name,desc,key)=>`<button type="button" role="switch" aria-checked="${state[key]!==false}" class="sl-switch" onclick="sellerToggle('${key}','${id}')"><span><b>${name}</b><small>${desc}</small></span><i></i></button>`;
  const alt=(label,to)=>btn(label,to,'secondary');
  const enabled=state.dpVisible!==false;
  const warn=state.dpWarn?note('دست‌کم یک روش پرداخت باید روشن بماند.'):'';
  const connected=state.dpConnected;
  const status={pending:'در حال بررسی',fix:'نیاز به اصلاح مدارک',refused:'درخواست تأیید نشد',connect:'آمادهٔ اتصال'};
  switch(id){
    case 'seller':
      return screen('روش‌های پرداخت',
        hero('فروشگاه نارون','مشتری چطور پرداخت کنه؟','روش‌هایی که روشن می‌کنی در صفحهٔ پرداخت فروشگاهت دیده می‌شن.','lilac')+
        card(row('دیجی‌پی',connected?(enabled?'وصل و روشن است':'وصل است، نمایش خاموش است'):status[state.dpStage]||'افزودن خرید اعتباری',connected?'active':state.dpStage||'intro','link'),'blue')+
        card(toggle('پرداخت با کارت','پرداخت یک‌جای مبلغ سفارش','dpBank')+toggle('سلام‌پی','خرید اعتباری','dpSalam')+toggle('ترب‌پی','خرید در چهار قسط','dpTorob'))+warn+
        note('برای محصول‌های «فقط نقدی» روش‌های اعتباری نمایش داده نمی‌شن.'),
        btn(connected?'مدیریت دیجی‌پی':status[state.dpStage]?'پیگیری درخواست':'اتصال دیجی‌پی',connected?'active':state.dpStage||'intro'),'home');
    case 'intro':
      return screen('اتصال دیجی‌پی',
        hero('گام ۱ از ۴ · انتخاب مسیر','خرید قسطی با دیجی‌پی','مشتری با اعتبار خودش خرید می‌کنه. برای تسویه مستقیم به پنل دیجی‌پی خودت می‌ری.','blue',1)+
        card(row('سایت فروشگاهی دارم','درخواست درگاه برای فروشگاه اینترنتی','signup','shop')+
             row('فقط پیج دارم','بررسی امکان اتصال پیج','social','link')+
             row('قبلاً پذیرنده شدم','اتصال حساب موجود دیجی‌پی','existing','user'))+
        note('تأیید فروشگاه، کارمزد و زمان تسویه تابع قرارداد خودت با دیجی‌پی است.'),btn('بازگشت به روش‌های پرداخت','seller','ghost'),'seller');
    case 'social':
      return screen('فروش از طریق پیج',hero('فروشگاه شبکهٔ اجتماعی','لینک پرداخت داری؟','دیجی‌پی برای پیج‌ها لینک پرداخت ارائه می‌ده. برای فعال شدن در پردا باید بشه پرداخت رو به سفارش مشخصی وصل کرد.','peach')+
        card(row('اتصال هنوز تأیید نشده','تا روشن شدن امکان اتصال پیج، روش‌های قبلی فروشگاه فعال می‌مونن.','','info')),
        btn('بازگشت به انتخاب مسیر','intro'),'intro');
    case 'signup':
    case 'existing': {
      const old=id==='existing';
      return screen(old?'اتصال حساب قبلی':'ثبت‌نام پذیرنده',
        hero('گام ۲ از ۴ · شبیه‌سازی دیجی‌پی',old?'فروشگاهت رو انتخاب کن':'عضویت در شبکهٔ پذیرندگان',old?'برای اتصال، مالکیت حساب و درگاه فروشگاه باید تأیید بشه.':'اطلاعات و مدارک رو در پنل خود دیجی‌پی وارد می‌کنی.','blue',2)+
        card(old?line('فروشگاه','نارون')+line('ابزار فعال','درگاه اینترنتی')+line('مالکیت حساب','تأیید شده'):
        row('اطلاعات مالک','موبایل مالک، کارت ملی و شبای شخصی','','user')+
        row('اطلاعات فروشگاه','نشانی، کد پستی، اینماد و مجوزهای لازم برای صنف','','shop')+
        row('قرارداد','انتخاب درگاه و امضای آنلاین قرارداد','','shield'))+
        note('این صفحه نمایشی است. هیچ مدرک یا اطلاعات بانکی دریافت نمی‌شود.'),
        btn(old?'تأیید حساب و برگشت به پردا':'ارسال درخواست نمونه',old?'connect':'pending')+btn('انصراف','intro','ghost'),'intro');
    }
    case 'pending':
      state.dpStage='pending';
      return screen('وضعیت درخواست',hero('گام ۳ از ۴ · فروشگاه نارون','درخواستت در حال بررسیه','دیجی‌پی درخواست رو دریافت کرده. می‌تونی برگردی و بعداً از روش‌های پرداخت نتیجه رو ببینی.','peach',3)+
        card(row('نتیجه‌های دیگر در دمو','برای بررسی مسیرهای جایگزین','','info')+
        row('نقص مدارک','نیاز به اصلاح اطلاعات','fix','user')+row('رد درخواست','پیگیری در دیجی‌پی','refused','close')),
        btn('شبیه‌سازی تأیید دیجی‌پی','connect')+alt('بازگشت به تنظیمات','seller'),'seller');
    case 'fix':
    case 'refused': {
      state.dpStage=id;
      const fix=id==='fix';
      return screen('وضعیت درخواست',hero('پاسخ نمونهٔ دیجی‌پی',status[id],fix?'نشانی فروشگاه با اطلاعات مجوز مطابقت نداره. در دیجی‌پی نشانی رو اصلاح کن و دوباره بفرست.':'برای دریافت دلیل و امکان بررسی دوباره، از بخش پشتیبانی پنل دیجی‌پی پیگیری کن.','peach')+
        note('این نتیجه روی روش‌های پرداخت قبلی فروشگاه اثری نداره.'),
        (fix?btn('اصلاح در دیجی‌پی','signup'):'')+alt('بازگشت به تنظیمات','seller'),'seller');
    }
    case 'connect':
      state.dpStage='connect';
      return screen('تأیید اتصال',hero('گام ۴ از ۴ · تأیید پذیرندگی','نارون تأیید شد','با اتصال، دیجی‌پی به روش‌های پرداخت فروشگاه اضافه و برای مشتری‌ها روشن می‌شه.','mint',4)+
        card(line('فروشگاه','نارون')+line('شیوهٔ پرداخت','خرید اعتباری')+line('تسویه','مستقیم با دیجی‌پی'))+
        note('بعداً می‌تونی نمایش این روش رو خاموش کنی.'),
        btn('اتصال و روشن کردن دیجی‌پی','active')+btn('بعداً','seller','ghost'),'seller');
    case 'active':
      if(!connected){state.dpConnected=true;state.dpVisible=true}
      return screen('مدیریت دیجی‌پی',hero('نارون · حساب متصل',enabled?'دیجی‌پی فعال شد':'نمایش دیجی‌پی خاموشه',enabled?'از این به بعد مشتری‌های واجد شرایط می‌تونن با اعتبار دیجی‌پی خرید کنن.':'حساب هنوز متصله. برای خریدهای جدید دیجی‌پی رو دوباره روشن کن.',enabled?'mint':'peach')+
        card(toggle('نمایش در صفحهٔ پرداخت','فقط روی خریدهای بعدی اثر می‌ذاره','dpVisible'))+warn+
        card(row('تسویه با دیجی‌پی','راهنمای پیگیری در پنل پذیرنده','settlement','card')),
        (enabled?btn('دیدن مسیر خریدار','product'):'')+alt('روش‌های پرداخت','seller'),'seller');
    case 'orders':
    case 'shipped': {
      if(id==='shipped')state.shipped=true;
      const sent=state.shipped;
      return screen('سفارش ۲۴۱۸',hero('نارون · پرداخت تأیید شده',sent?'سفارش ارسال شد':'آمادهٔ ارسال',sent?'خریدار از لینک سفارش می‌تونه مرسوله رو پیگیری کنه.':'پرداخت با دیجی‌پی تأیید شده. سفارش رو برای ارسال آماده کن.','mint')+
        card(row('کوله روزمره','یک عدد','','bag')+line('ارسال','رایگان')+line('جمع سفارش','۴٬۰۰۰٬۰۰۰ تومان')+
        (sent?line('کد رهگیری نمونه','۱۲۳۴۵۶۷۸۹۰'):row('تحویل به مشتری','تهران، خیابان بهار، پلاک ۲۴','','truck')))+
        card(row('پیگیری تسویه','از پنل پذیرندگان دیجی‌پی','settlement','link')),
        sent?btn('بازگشت به شروع','home'):btn('ثبت ارسال با کد نمونه','shipped'),'home');
    }
    case 'settlement':
      return screen('پیگیری تسویه',hero('راهنمای فروشنده','تسویه در پنل دیجی‌پی','وارد حساب پذیرندهٔ خودت در دیجی‌پی شو. گزارش تراکنش‌ها رو بررسی کن و تسویه رو طبق قراردادت از همون‌جا پیگیری کن.','blue')+
        card(row('تأیید پرداخت و تسویه فرق دارن','پردا وضعیت خرید رو نشون می‌ده. مبلغ سفارش وارد حساب پردا نمی‌شه.','','shield')),
        btn('روش‌های پرداخت','seller'),'seller');
  }
}
function sellerToggle(key,id){
  const last=['dpBank','dpSalam','dpTorob',...(state.dpConnected?['dpVisible']:[])].filter(k=>state[k]!==false).length===1;
  state.dpWarn=last&&state[key]!==false;
  if(!state.dpWarn)state[key]=state[key]===false;
  go(id);
}

