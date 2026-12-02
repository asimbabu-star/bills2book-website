// Screens tabs: real screenshots, arrow keys move between tabs
(function(){
  var S={
    home:["Home","Bills2Book – Home","The month at a glance: sales, purchase, cash and bank, money to receive and to pay, GST to pay and your last entries. The menu bar opens every screen."],
    sale:["Sale bill","Bills2Book – Sale (F8)","Pick the party and items; GST, place of supply, HSN and stock are filled in. The last rate for the party shows under the rate. Alt+A saves."],
    gstr3b:["GSTR-3B","Bills2Book – GSTR-3B","Worked out from your bills and purchases, table by table, with JSON, Excel and PDF for filing."],
    ledger:["Ledger","Bills2Book – Ledger","Any party's account with the running balance, bill-wise view, GST confirmation, and Excel / PDF / e-mail."],
    stock:["Stock summary","Bills2Book – Stock Summary","Opening, purchase, sale, returns and closing for every item, with average cost and item-wise gross profit."],
    lan:["Multi-User","Bills2Book – Multi-User (LAN)","One Main PC keeps the books. Other PCs press Find Main PC, type the password once and open any company."]
  };
  var tabs=[].slice.call(document.querySelectorAll('.tab')), img=document.getElementById('shotImg'), panel=document.getElementById('shot');
  function show(t,focus){
    var k=t.dataset.k, d=S[k];
    tabs.forEach(function(x){ var on=x===t; x.setAttribute('aria-selected',on); x.tabIndex=on?0:-1; });
    img.src='images/screen-'+k+'.webp'; img.alt='Bills2Book '+d[0]+' screen with sample data';
    document.getElementById('shotBar').textContent=d[1];
    document.getElementById('shotH').textContent=d[0];
    document.getElementById('shotP').textContent=d[2];
    panel.setAttribute('aria-labelledby',t.id);
    if(focus) t.focus();
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){ show(t); });
    t.addEventListener('keydown',function(e){
      var n=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:e.key==='Home'?0:e.key==='End'?tabs.length-1:null;
      if(n===null) return; e.preventDefault(); show(tabs[(n+tabs.length)%tabs.length],true);
    });
  });
  show(tabs[0]);
  Object.keys(S).forEach(function(k){ var p=new Image(); p.src='images/screen-'+k+'.webp'; });
})();
