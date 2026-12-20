// Bills2Book website help chat (AS, 20 Dec 2026) – own small box, no outside library.
// Talks to the n8n "Bills2Book Support AI Agent" chat webhook; answers come from kb.txt only.
// Replies are shown as plain text (never as HTML). Session id lives only in this tab (sessionStorage) – no cookies, no tracking.
(function(){
  var URL='https://n8n.bills2book.in/webhook/773aca95-a44f-49e5-9493-de3af0b6b597/chat', MAX=1000;
  var css='#b2bChatBtn{position:fixed;right:16px;bottom:16px;z-index:50;background:#2b55d8;color:#fff;border:0;border-radius:999px;padding:12px 20px;font:600 16px var(--body,system-ui,sans-serif);box-shadow:0 6px 20px rgba(17,26,53,.25);cursor:pointer}'+
    '#b2bChatBtn:hover{background:#1f3fae}'+
    '#b2bChat{position:fixed;right:16px;bottom:76px;z-index:51;width:380px;max-width:calc(100vw - 32px);height:520px;max-height:calc(100vh - 100px);background:#fff;border:1px solid #dde3ef;border-radius:14px;box-shadow:0 12px 40px rgba(17,26,53,.25);display:flex;flex-direction:column;overflow:hidden;font:15px/1.5 var(--body,system-ui,sans-serif);color:#111a35}'+
    '#b2bChat[hidden]{display:none}'+
    '#b2bChat header{background:#2b55d8;color:#fff;padding:10px 14px;display:flex;align-items:center;gap:8px}'+
    '#b2bChat header b{flex:1;font-size:16px}'+
    '#b2bChat header button{background:none;border:0;color:#fff;font-size:22px;line-height:1;cursor:pointer;padding:2px 6px}'+
    '#b2bLog{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px;background:#f5f7fb}'+
    '#b2bLog p{margin:0;padding:8px 12px;border-radius:12px;max-width:88%;white-space:pre-wrap;word-wrap:break-word}'+
    '#b2bLog .bot{background:#fff;border:1px solid #dde3ef;align-self:flex-start}'+
    '#b2bLog .me{background:#2b55d8;color:#fff;align-self:flex-end}'+
    '#b2bLog .err{background:#fdecea;color:#8a1c12;align-self:flex-start}'+
    '#b2bNote{font-size:12px;color:#56627a;padding:6px 12px;border-top:1px solid #dde3ef}'+
    '#b2bChat form{display:flex;gap:8px;padding:10px;border-top:1px solid #dde3ef}'+
    '#b2bIn{flex:1;resize:none;height:44px;border:1px solid #dde3ef;border-radius:10px;padding:10px;font:inherit}'+
    '#b2bSend{background:#1fbf95;color:#fff;border:0;border-radius:10px;padding:0 16px;font-weight:600;font-size:15px;cursor:pointer}'+
    '#b2bSend:disabled{opacity:.6;cursor:wait}';
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  var btn=document.createElement('button'); btn.id='b2bChatBtn'; btn.type='button'; btn.textContent='Help chat'; btn.setAttribute('aria-expanded','false'); btn.setAttribute('aria-controls','b2bChat');
  var box=document.createElement('section'); box.id='b2bChat'; box.hidden=true; box.setAttribute('aria-label','Bills2Book help chat');
  box.innerHTML='<header><b>Bills2Book Support</b><button type="button" id="b2bX" aria-label="Close chat">×</button></header>'+
    '<div id="b2bLog" aria-live="polite"></div>'+
    '<div id="b2bNote">Answers are written by an AI helper from our help notes and may be wrong. Never type passwords, OTPs, card or bank details.</div>'+
    '<form id="b2bF"><label for="b2bIn" style="position:absolute;left:-9999px">Your question</label><textarea id="b2bIn" maxlength="'+MAX+'" placeholder="Type your question…"></textarea><button id="b2bSend" type="submit">Send</button></form>';
  document.body.appendChild(btn); document.body.appendChild(box);
  var log=box.querySelector('#b2bLog'), inp=box.querySelector('#b2bIn'), send=box.querySelector('#b2bSend'), busy=false;

  function sid(){ var k='b2b-chat-sid', v=''; try{ v=sessionStorage.getItem(k)||''; }catch(_){}
    if(!v){ v='web-'+(window.crypto&&crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2)); try{ sessionStorage.setItem(k,v); }catch(_){} } return v; }
  function say(t,c){ var p=document.createElement('p'); p.className=c; p.textContent=t; log.appendChild(p); log.scrollTop=log.scrollHeight; return p; }
  function open(on){ box.hidden=!on; btn.setAttribute('aria-expanded',on?'true':'false');
    if(on){ if(!log.firstChild) say('Hello! I am the Bills2Book help assistant. Ask about plans, bills, GST returns or log-in – in English, Hindi or Hinglish.','bot'); inp.focus(); } else btn.focus(); }

  btn.addEventListener('click',function(){ open(box.hidden); });
  box.querySelector('#b2bX').addEventListener('click',function(){ open(false); });
  box.addEventListener('keydown',function(e){ if(e.key==='Escape'){ e.preventDefault(); open(false); } });
  inp.addEventListener('keydown',function(e){ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); box.querySelector('#b2bF').requestSubmit(); } });
  box.querySelector('#b2bF').addEventListener('submit',function(e){ e.preventDefault();
    var q=inp.value.trim().slice(0,MAX); if(!q||busy) return;
    busy=true; send.disabled=true; inp.value=''; say(q,'me'); var w=say('Typing…','bot');
    var ac=new AbortController(), tm=setTimeout(function(){ ac.abort(); },60000);
    fetch(URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'sendMessage',sessionId:sid(),chatInput:q}),signal:ac.signal})
      .then(function(r){ if(!r.ok) throw new Error('HTTP '+r.status); return r.json(); })
      .then(function(j){ var t=(j&&(j.output||j.text))||''; if(!t) throw new Error('empty'); w.textContent=t; })
      .catch(function(){ w.className='err'; w.textContent='Sorry, the chat is not answering right now. Please write to support@bills2book.in and our team will reply.'; })
      .then(function(){ clearTimeout(tm); busy=false; send.disabled=false; log.scrollTop=log.scrollHeight; inp.focus(); });
  });
})();
