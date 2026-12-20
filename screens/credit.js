function credit() {
  const bank = new URLSearchParams(location.search).get('bank');
  if(bank && sessionStorage.getItem('bankReturn')!==bank){location.replace('checkout.html?state=pay');return}
  if(!bank)sessionStorage.removeItem('bankReturn');
  const outcome = sessionStorage.getItem('providerOutcome') || 'four';
  sessionStorage.removeItem('providerOutcome');
  sessionStorage.removeItem('paymentResult');
  sessionStorage.removeItem('inquiryResult');
  const shop = 'گالری بهاره', total = '۱٬۰۴۰٬۰۰۰ تومان', part = '۲۶۰٬۰۰۰ تومان';
  let monthly = !bank && outcome === 'month', complete = false;
  const returnTo = state => go('checkout.html?state=' + state);
  const cancel = () => returnTo('pay');
  const backLabel = 'بازگشت به فروشگاه در پردا';
  const store = () => panel(line('store', shop, 'فروشگاه پذیرنده') + kv('مبلغ خرید', total));
  const style = `<style>
  .cr-pick{background:white;border:1px solid var(--line);border-radius:14px;display:flex;align-items:center;color:inherit;width:100%;padding:12px;gap:12px;font:inherit;text-align:right;cursor:pointer}
  .cr-pick[aria-pressed=true]{border-color:var(--brand);box-shadow:inset 0 0 0 1px var(--brand)}
  .cr-pick:before{content:"";width:18px;height:18px;border-radius:50%;border:1px solid #74777c;box-sizing:border-box;flex:none}
  .cr-pick[aria-pressed=true]:before{border:5px solid var(--brand)}
  .cr-pick small{display:block;font-size:12px;color:var(--muted);margin-top:3px}
  .cr-schedule{margin:0;padding:0;list-style:none}
  .cr-schedule li{display:flex;align-items:center;gap:10px;padding:9px 0;position:relative;line-height:1.85;font-size:13px}
  .cr-schedule li:before{content:"";border-radius:100%;width:10px;height:10px;box-sizing:border-box;background:white;border:2px solid #a6acb6;z-index:1}
  .cr-schedule li:first-child:before{background:var(--brand);border-color:var(--brand)}
  .cr-schedule li:not(:last-child):after{content:"";position:absolute;right:4px;top:50%;height:100%;width:2px;background:var(--line)}
  .cr-schedule b{margin-right:auto;white-space:nowrap}
  .cr-schedule li:first-child{color:var(--brand)}
  </style>`;
  // Read the next real Persian month boundaries, including Esfand and Nowruz.
  const dates = [];
  const fmt = new Intl.DateTimeFormat('fa-IR-u-ca-persian',{timeZone:'Asia/Tehran',day:'numeric',month:'long'});
  const now = Date.now();
  for(let n=1;n<=96 && dates.length<3;n++){
    const dt = new Date(now+n*86400000);
    if(fmt.formatToParts(dt).some(p=>p.type==='day' && p.value==='۱')) dates.push(fmt.format(dt));
  }
  function choose() {
    const option = (isMonth,label,desc) =>
      `<button class="cr-pick" type="button" aria-pressed="${monthly===isMonth}" ${bind(()=>{monthly=isMonth;choose()})}><span><b>${label}</b><small>${desc}</small></span></button>`;
    const schedule = ['امروز',...dates.slice(0,monthly?1:3)].map((d,i)=>
      '<li>'+d+'<b>'+(monthly?(i?total:'۰ تومان'):part)+'</b></li>').join('');
    render({
      title:'خرید اعتباری',
      body:style+store()+heading('انتخاب اعتبار')+'<div class="stack">'+
        option(false,'اعتبار چهارقسطی','یک قسط امروز و سه قسط در ماه‌های بعد')+
        option(true,'اعتبار ماهانه','بدون پرداخت اولیه')+'</div>'+
        panel('<b>برنامه بازپرداخت</b><ol class="cr-schedule">'+schedule+'</ol>'),
      footer:action(monthly?'تأیید خرید اعتباری':'پرداخت قسط اول · ۲۶۰٬۰۰۰ تومان',finish)+action('انصراف و بازگشت به فروشگاه',cancel,'text'),
      back:cancel
    });
  }
  function finish(){
    if(complete)return;
    complete=true;
    const state=['failed','unknown'].includes(outcome)?outcome:'success';
    localStorage.setItem('plan',monthly?'month':'four');
    if(!monthly){
      sessionStorage.setItem('bankOutcome',state);
      go('bank.html');
      return;
    }
    showResult(state);
  }
  function showResult(state){
    sessionStorage.setItem('paymentResult',state);
    if(state==='unknown')sessionStorage.setItem('inquiryResult','success');
    const [color,title,desc,dest]={
      success:['success','خرید اعتباری موفق بود','برای دریافت رسید سفارش به '+shop+' برگردید.','verify'],
      failed:['error','پرداخت انجام نشد','برای انتخاب مجدد روش پرداخت به فروشگاه برگردید.','failed'],
      unknown:['wait','نتیجه پرداخت مشخص نیست','دوباره پرداخت نکنید. وضعیت این سفارش را در فروشگاه پیگیری کنید.','unknown']
    }[state];
    const details=kv('پذیرنده',shop)+kv('مبلغ خرید',total)+kv('نوع اعتبار',monthly?'ماهانه':'چهارقسطی')+
      (state==='success'?kv('پرداخت امروز',monthly?'۰ تومان':part)+kv('سررسید بعدی',dates[0]):'');
    render({title:'نتیجه خرید اعتباری',body:result(color,title,desc)+panel(details),
      footer:action(backLabel,()=>returnTo(dest))});
  }
  if(['success','failed','unknown'].includes(bank))showResult(bank);
  else if(outcome==='low'||outcome==='apply'){
    const low=outcome==='low';
    render({
      title:'اعتبار خرید',
      body:result('wait',low?'اعتبار کافی نیست':'اعتبار خرید فعال ندارید',
        low?'اعتبار قابل استفاده کمتر از مبلغ این خرید است. روش پرداخت دیگری را در فروشگاه انتخاب کنید.':
        'برای درخواست اعتبار، بخش خرید اعتباری را در اپلیکیشن دیجی‌پی باز کنید. برای ادامه با روش پرداخت دیگر به فروشگاه برگردید.')+store(),
      footer:action(backLabel,cancel),back:cancel
    });
  }else choose();
}
