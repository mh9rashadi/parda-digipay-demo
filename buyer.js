/* Buyer journey. All addresses, approvals and payment outcomes are simulated. */
function buyer(id){
 const full='۴٬۰۰۰٬۰۰۰ تومان',monthly=state.plan==='monthly';
 const css=`<style>
 .by-img{width:100%;height:clamp(175px,29vh,265px);display:block;object-fit:contain;margin:auto}
 .by-line,.by-item{display:flex;align-items:center;gap:10px;justify-content:space-between;font-size:13px;line-height:1.9;margin:7px 0}
 .by-item{justify-content:flex-start}.by-item img{width:62px;height:64px;object-fit:contain;background:#f5f0e7;border-radius:16px}
 .by-t{font-size:19px;line-height:1.7;font-weight:800;margin:5px 0}.by-sub{font-size:13px;color:#534f60;line-height:1.95;margin:4px 0}
 .by-pick{display:flex;flex-wrap:wrap;background:#ffffff9c;border-radius:16px;padding:4px;gap:4px;margin:10px 0}
 .by-pick button,.by-opts button{cursor:pointer;font:inherit;font-size:13px;line-height:1.7;color:#323b66;flex:1 0 40%;border:0;padding:10px 5px;border-radius:13px;background:transparent}
 .by-pick button[aria-pressed=true]{background:#323b66;color:white;font-weight:700}
 .by-opts{display:flex;flex-wrap:wrap;gap:7px;margin-top:8px}.by-opts button{flex:auto;border:1px solid #323b6628;background:#ffffff80}
 .by-center{text-align:center;padding:14px 2px}.by-mark{width:55px;height:55px;background:#fff9;border-radius:50%;display:grid;place-items:center;margin:0 auto 10px;color:#323b66}.by-mark svg{width:27px;height:27px}
 .by-caption{font-size:12px;color:#534f60;margin:12px 0 3px}.by-dash{border-top:1px dashed #323b6636;margin:12px 0}.by-mini{background:#ffffffa6;border-radius:14px;padding:5px 11px;color:#323b66;font-size:12px;font-weight:700}
 </style>`;
 const show=(title,body,foot,back)=>page(title,css+body,foot,back);
 const line=(a,b)=>`<div class="by-line"><span>${a}</span><strong>${b}</strong></div>`;
 const title=(a,b='')=>`<div class="by-t">${a}</div><div class="by-sub">${b}</div>`;
 const status=(sym,a,b,tone)=>card(`<div class="by-center"><div class="by-mark">${icon(sym)}</div>${title(a,b)}</div>`,tone);
 const item=`<div class="by-item"><img alt="" src="bag.svg"><div><strong>کوله روزمره</strong><div class="by-sub">۱ عدد · فروشگاه نارون</div></div></div>`;
 const dash='<div class="by-dash"></div>';
 const summary=card(item+dash+line('ارسال با پست','رایگان')+line('جمع سفارش',full));
 const pick=(key,values)=>`<div class="by-pick">${values.map(([v,label],i)=>`<button type="button" aria-pressed="${(state[key]||values[0][0])===v}" onclick="state.${key}='${v}';go('${id}')">${label}</button>`).join('')}</div>`;
 const options=(label,items)=>`<div class="by-caption">${label}</div><div class="by-opts">${items.map(([k,l])=>`<button onclick="go('${k}')">${l}</button>`).join('')}</div>`;
 const addr=state.destination==='office'?'تهران، میدان ونک، خیابان خدامی، پلاک ۸':'تهران، خیابان بهار، کوچهٔ سرو، پلاک ۱۲';
 const shipInfo=card('<strong>سارا احمدی</strong><div class="by-sub">'+addr+'</div>');
 const external='<div class="by-line"><strong>دیجی‌پی</strong><span class="by-mini">شبیه‌سازی درگاه</span></div>';
 const methods=[['digipay','دیجی‌پی','dpVisible'],['card','کارت بانکی','dpBank'],['salam','سلام‌پی','dpSalam'],['torob','ترب‌پی','dpTorob']].filter(m=>state[m[2]]!==false);
 const [method,methodName]=methods.find(m=>m[0]===state.method)||methods[0]||[];
 state.method=method;
 switch(id){
 case 'product':return show('فروشگاه نارون',
 card('<img class="by-img" src="bag.svg" alt="کوله روزمره">'+title('کوله روزمره','یک کوله سبک برای رفت‌وآمد روزانه')+line('قیمت',full),'peach')+
 card(row('ارسال رایگان','با پست به سراسر کشور','','truck')+(state.dpVisible!==false?row('خرید اعتباری','طرح‌ها را در دیجی‌پی ببین','', 'card'):'')),
 btn('ادامه خرید','address'),'home');
 case 'address':return show('کجا تحویل می‌گیری؟',
 card('<strong>آدرس‌های من</strong>'+pick('destination',[['home','خانه'],['office','محل کار']])+'<strong>سارا احمدی</strong><div class="by-sub">'+addr+'</div>','lilac')+summary,
 btn('انتخاب روش پرداخت','pay'),'product');
 case 'pay':return show('چطور پرداخت می‌کنی؟',
 summary+card('<strong>روش پرداخت</strong>'+pick('method',methods)+
 (method==='digipay'?'<div class="by-sub">طرح‌های قابل استفاده و مبلغ پرداخت امروز را در دیجی‌پی می‌بینی.</div>':'<div class="by-sub">این نمونه فقط مسیر دیجی‌پی را نمایش می‌دهد.</div>'),'mint')+shipInfo,
 method==='digipay'?btn('ادامه در دیجی‌پی','gateway'):method?btn('ادامه با '+methodName,'alt'):btn('روش پرداخت در دسترس نیست','product'),'address');
 case 'gateway':return show('خرید اعتباری',
 card(external+line('خرید از نارون',full)+pick('plan',[['four','۴ قسط'],['monthly','ماهانه']])+dash+
 (monthly?line('پرداخت امروز','۰ تومان')+line('ابتدای ماه بعد',full):line('پرداخت امروز','۱٬۰۰۰٬۰۰۰ تومان')+line('سه ماه بعدی','ماهی ۱٬۰۰۰٬۰۰۰ تومان')),'blue')+
 card('<strong>بررسی طرح</strong><div class="by-sub">این برنامه برای نمایش نمونه است. پولی از حسابت کم نمی‌شود.</div>')+
 options('نمایش حالت‌های دیگر',[['low','کسری اعتبار'],['apply','بدون اعتبار'],['failed','پرداخت ناموفق'],['unknown','قطع ارتباط']]),
 btn(monthly?'تأیید خرید ماهانه':'پرداخت قسط اول','verify')+btn('انصراف و بازگشت','pay','ghost'),'pay');
 case 'verify':return show('بازگشت به نارون',status('clock','در حال بررسی پرداخت','پاسخ دیجی‌پی را بررسی می‌کنیم. لطفاً دوباره پرداخت نکن.','lilac')+summary,
 btn('نمایش تأیید نمونه','receipt')+btn('نتیجه هنوز مشخص نیست','unknown','ghost'),'unknown');
 case 'unknown':return show('وضعیت پرداخت',status('clock','منتظر پاسخ دیجی‌پی هستیم','اگر از حسابت کم شده، دوباره پرداخت نکن. سفارش در حال بررسی است.','peach')+card(line('شماره سفارش','۲۴۱۸')+line('جمع سفارش',full)),
 btn('بررسی دوباره وضعیت','verify')+btn('شبیه‌سازی شکست قطعی','failed','ghost'),'home');
 case 'receipt':
 state.paid=true;
 return show('رسید خرید',status('check','خریدت تأیید شد','فروشگاه نارون سفارش ۲۴۱۸ را دریافت کرد.','mint')+
 card(item+dash+line('جمع سفارش',full)+line('روش خرید',monthly?'دیجی‌پی · ماهانه':'دیجی‌پی · چهارقسطی')+line('پرداخت امروز',monthly?'۰ تومان':'۱٬۰۰۰٬۰۰۰ تومان'))+
 '<div class="by-sub">زمان‌بندی و پرداخت اقساطت را در دیجی‌پی پیگیری کن.</div>',
 btn('پیگیری سفارش','track')+btn('نمایش سفارش در پنل فروشنده','orders','secondary'),'home');
 case 'track':return show('سفارش ۲۴۱۸',
 card(item+dash+row('پرداخت تأیید شد','دیجی‌پی','','check')+row(state.shipped?'تحویل پست شد':'در حال آماده‌سازی',state.shipped?'مرسوله در مسیر مقصد است.':'نارون دارد سفارشت را آماده می‌کند.','',state.shipped?'truck':'clock'),'mint')+shipInfo,
 btn('رسید خرید','receipt')+btn('پنل فروشنده','orders','secondary'),'receipt');
 case 'low':case 'apply':case 'failed':{
 const [head,copy]={
 low:['اعتبارت کافی نیست','مبلغ این سفارش بیشتر از اعتبار در دسترس است. خرید انجام نشد.'],
 apply:['اعتبار فعال نداری','برای درخواست اعتبار، در اپ یا وب‌اپ دیجی‌پی وارد بخش خرید اعتباری شو و مراحل اعتبارسنجی را طی کن.'],
 failed:['پرداخت انجام نشد','دیجی‌پی ناموفق بودن پرداخت را تأیید کرد. آدرس و سبدت ذخیره شده‌اند.']
 }[id];
 return show('وضعیت خرید',status('info',head,copy,'peach')+summary,
 btn('تغییر روش پرداخت','pay')+btn(id==='apply'?'شبیه‌سازی دریافت اعتبار':'تلاش دوباره','gateway','secondary'),'pay');
 }
 case 'alt':return show('پرداخت با '+methodName,status('card',methodName,'این نمونه فقط مسیر دیجی‌پی را نمایش می‌دهد.','blue')+summary,btn('بازگشت به روش‌های پرداخت','pay'),'pay');
 }
}
