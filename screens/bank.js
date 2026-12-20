const bankOutcome=sessionStorage.getItem('bankOutcome');
const bankReturn=status=>{
 sessionStorage.removeItem('bankOutcome');
 sessionStorage.setItem('bankReturn',status);
 location.replace('digipay.html?flow=buyer&bank='+status);
};
if(!['success','failed','unknown'].includes(bankOutcome))location.replace('checkout.html?state=pay');
document.getElementById('confirm').onclick=()=>bankReturn(bankOutcome);
document.getElementById('cancel').onclick=()=>bankReturn('cancel');
