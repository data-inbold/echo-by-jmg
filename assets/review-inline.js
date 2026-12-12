/*!
 * InBold review kit, inline version: the review bar is added to the page itself, with no frame.
 * For platforms that forbid framing (Shopify sends X-Frame-Options: DENY) or folder uploads.
 * Add once to the site's layout, before </body>:
 *   <script src=".../inline.js" data-endpoint="APPS_SCRIPT_EXEC_URL" data-lang="fr" defer></script>
 * Options: data-endpoint (required), data-lang (Translate target, default "da"),
 *          data-fonts (URL of inbold-fonts.css, default fonts/ next to this script),
 *          data-assets (folder of feedback.js and proof.js, default next to this script).
 * Visitors see nothing. Open any page with ?review=1 to turn review mode on for this browser
 * (it stays on while browsing), and ?review=0 or the "Exit" button to turn it off.
 * Login, roles, Feedback and Proof work as in the framed kit (same Apps Script and Sheet).
 */
(function(){
  if(window.InBoldInline)return;window.InBoldInline=true;
  var me=document.currentScript||document.querySelector('script[src*="inline.js"]');if(!me)return;
  var ON='inbold-review-on',KEY='inbold-review-session',MODE='inbold-review-mode';
  var q=new URLSearchParams(location.search).get('review');
  try{if(q==='1')localStorage.setItem(ON,'1');if(q==='0')localStorage.removeItem(ON)}catch(e){}
  var on=false;try{on=localStorage.getItem(ON)==='1'}catch(e){}
  if(!on)return;
  var EP=me.dataset.endpoint||'',LANG=me.dataset.lang||'',base=new URL(me.dataset.assets||'./',me.src).href;
  var FONTS=new URL(me.dataset.fonts||'fonts/inbold-fonts.css',me.src).href;
  var user=null;try{user=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
  if(user&&!(user.exp>Date.now()))user=null;
  var mode='feedback';try{mode=localStorage.getItem(MODE)||'feedback'}catch(e){}
  var fb=0,pr=0,loaded=false;
  var call=function(b){return fetch(EP,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(b)}).then(function(r){return r.json()})};
  if(!document.querySelector('link[href="'+FONTS+'"]')){var fl=document.createElement('link');fl.rel='stylesheet';fl.href=FONTS;document.head.appendChild(fl)}

  var F="'InBold Montserrat',Montserrat,Helvetica,Arial,sans-serif";
  var host=document.createElement('div');host.id='inbold-inline-bar';
  host.style.cssText='display:block!important;position:fixed;top:0;left:0;right:0;z-index:2147483646';
  var sh=host.attachShadow({mode:'open'});
  sh.innerHTML='<style>'+
  '#bar{background:#0b3d32;color:#fff;font:600 14px/1.3 '+F+';display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;padding:8px 14px;box-shadow:0 2px 8px rgba(0,0,0,.3)}'+
  '#bar b{font-weight:800}.sw{display:inline-flex;background:rgba(255,255,255,.12);border-radius:999px;padding:3px}'+
  '.sw button{min-height:32px;padding:5px 13px;border:0;border-radius:999px;background:transparent;color:#fff;font:700 14px '+F+';cursor:pointer}'+
  '.sw button[aria-pressed=true]{background:#f15a29}.sw button[hidden]{display:none}#hint{font-weight:500}.sp{flex:1}'+
  'label{display:flex;align-items:center;gap:6px;cursor:pointer}input[type=checkbox]{accent-color:#f15a29;width:18px;height:18px}'+
  '.pf #showl{display:none}small{font-weight:700;font-size:11px;text-transform:uppercase;letter-spacing:.06em;background:rgba(255,255,255,.16);padding:3px 8px;border-radius:999px}'+
  '.o{background:transparent;border:1px solid rgba(255,255,255,.4);color:#fff;border-radius:999px;padding:4px 12px;min-height:30px;font:600 13px '+F+';cursor:pointer}'+
  '#login{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(11,61,50,.96)}#login[hidden],[hidden]{display:none!important}'+
  '.card{width:min(400px,100%);background:#fff;color:#111827;border-radius:18px;padding:30px 26px;box-shadow:0 24px 70px rgba(0,0,0,.35);font-family:'+F+'}'+
  '.logo{font-weight:800;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#0b3d32}h1{font-size:26px;font-weight:800;margin:10px 0 6px;line-height:1.1}'+
  'h1 em{font-family:\'InBold Playfair Display\',\'Playfair Display\',Georgia,serif;font-weight:500}p{margin:0 0 18px;color:#4b5563;font-size:14px;line-height:1.5}'+
  '.card label{display:block;font-size:12px;font-weight:700;color:#374151;margin-bottom:6px}'+
  '.card input{width:100%;box-sizing:border-box;font:500 16px '+F+';padding:12px 14px;border:1.5px solid #d1d5db;border-radius:10px;color:#111}'+
  '#code{letter-spacing:.5em;font-weight:800;font-size:22px;text-align:center}'+
  '.go{width:100%;margin-top:14px;min-height:46px;border:0;border-radius:10px;background:#f15a29;color:#fff;font:700 15px '+F+';cursor:pointer}'+
  '.lk{background:none;border:0;color:#0b3d32;font:600 13px '+F+';text-decoration:underline;cursor:pointer;padding:0;margin-top:14px;margin-right:14px}'+
  '#lmsg{min-height:20px;margin-top:12px;font-size:13px;line-height:1.4;color:#b42318}#lmsg.ok{color:#05603a}'+
  '#hp{position:fixed;top:0;right:0;bottom:0;width:min(440px,100%);background:#fff;color:#111827;box-shadow:-8px 0 30px rgba(0,0,0,.25);display:flex;flex-direction:column;font-family:'+F+'}'+
  '#hp header{display:flex;align-items:center;gap:8px;padding:14px 16px;background:#0b3d32;color:#fff;font-weight:800}#hp header span{flex:1}#hp .tabs{display:flex;gap:6px;padding:10px 16px;border-bottom:1px solid #e5e7eb}'+
  '#hp .tabs button{border:1px solid #d1d5db;background:#fff;border-radius:999px;padding:4px 12px;font:600 13px '+F+';cursor:pointer}#hp .tabs button[aria-pressed=true]{background:#0b3d32;color:#fff;border-color:#0b3d32}'+
  '#hl{overflow:auto;flex:1;padding:6px 16px 20px}#hl .it{border-bottom:1px solid #eef0f2;padding:12px 0;font-size:13px;line-height:1.45}#hl .meta{display:flex;gap:8px;align-items:center;color:#6b7280;font-size:12px;margin-bottom:4px}'+
  '#hl .k{font-weight:800;text-transform:uppercase;font-size:10px;letter-spacing:.06em;padding:2px 6px;border-radius:4px;background:#e7f0ed;color:#0b3d32}#hl .k.p{background:#fde7df;color:#b4441d}#hl .st{margin-left:auto;font-weight:700;color:#374151}'+
  '#hl a{color:#0b3d32;word-break:break-all}#hl .ab{color:#6b7280;text-decoration:line-through}#hl .ab.f{text-decoration:none;font-style:italic}#hl .tx{font-weight:600;margin-top:2px}#hl .em{color:#6b7280;padding:20px 0}'+
  '#hl .go2{display:inline-block;margin:8px 8px 0 0;border-radius:999px;padding:4px 12px;font:700 12px '+F+';background:#0b3d32;color:#fff;text-decoration:none;word-break:normal}#hl .ed{margin-top:8px;border:1px solid #d1d5db;background:#fff;border-radius:999px;padding:3px 12px;font:600 12px '+F+';cursor:pointer;color:#0b3d32}'+
  '#hl .ef{margin-top:8px}#hl .ef label{display:block;font-size:11px;font-weight:700;color:#374151;margin:6px 0 3px}#hl .ef textarea{width:100%;box-sizing:border-box;min-height:56px;font:500 13px '+F+';padding:8px;border:1.5px solid #d1d5db;border-radius:8px}'+
  '#hl .eb{display:flex;gap:6px;align-items:center;margin-top:6px}#hl .em2{flex:1;font-size:12px;color:#b42318}#hl .o2{border:0;border-radius:999px;padding:5px 14px;font:700 12px '+F+';cursor:pointer;background:#e5e7eb}#hl .o2.s{background:#f15a29;color:#fff}'+
  '@media(max-width:700px){#hint,#uname{display:none}}</style>'+
  '<div id="bar"><b>Review mode</b><span class="sw"><button type="button" id="m-fb" aria-pressed="true">Feedback</button><button type="button" id="m-pr" aria-pressed="false">Proof</button></span>'+
  '<span id="hint"></span><span class="sp"></span><span id="uname"></span><small id="urole"></small>'+
  '<label id="showl"><input type="checkbox" id="show" checked> Show tick boxes</label><span id="count"></span>'+
  '<button type="button" class="o" id="hist">History</button><button type="button" class="o" id="out">Log out</button><button type="button" class="o" id="exit">Exit review</button></div>'+
  '<div id="hp" hidden><header><span>My history</span><button type="button" class="o" id="hrel">Refresh</button><button type="button" class="o" id="hclose">Close</button></header>'+
  '<div class="tabs"><button type="button" data-f="all" aria-pressed="true">All</button><button type="button" data-f="feedback" aria-pressed="false">Feedback</button><button type="button" data-f="proof" aria-pressed="false">Proof</button><button type="button" data-f="page" aria-pressed="false">This page</button></div><div id="hl"></div></div>'+
  '<div id="login" hidden><form class="card" id="lform" novalidate><div class="logo">InBold review</div><h1>Log in to <em>review</em></h1><p id="lp"></p>'+
  '<div id="s1"><label for="email">Email</label><input id="email" type="email" autocomplete="email" placeholder="name@company.com"></div>'+
  '<div id="s2" hidden><label for="code">Code</label><input id="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000"></div>'+
  '<button class="go" id="go" type="submit">Send code</button><div id="lmsg" role="status" aria-live="polite"></div>'+
  '<button class="lk" id="back" type="button" hidden>Use another email</button><button class="lk" id="lexit" type="button">Leave review mode</button></form></div>';
  var $=function(id){return sh.getElementById(id)};
  var pad=function(){var h=$('bar').offsetHeight;document.documentElement.style.setProperty('scroll-padding-top',h+'px');document.body.style.marginTop=h+'px'};
  var count=function(){$('count').textContent=fb+' feedback, '+pr+' proof sent'};
  var exit=function(){try{localStorage.removeItem(ON)}catch(e){}var u=new URL(location.href);u.searchParams.delete('review');location.href=u.href};
  var add=function(src,data){return new Promise(function(ok){var s=document.createElement('script');s.src=src;Object.assign(s.dataset,data||{});s.onload=s.onerror=ok;document.body.appendChild(s)})};
  var apply=function(){
    if(user&&user.role!=='admin')mode=user.role;
    var p=mode==='proof';try{localStorage.setItem(MODE,mode)}catch(e){}
    $('m-fb').setAttribute('aria-pressed',!p);$('m-pr').setAttribute('aria-pressed',p);
    $('hint').textContent=p?'Select any text to propose a correction':'Tick any element to leave feedback';
    $('bar').classList.toggle('pf',p);
    if(window.InBoldReview)window.InBoldReview.setMode(mode,$('show').checked);
    if(window.InBoldProof)p?window.InBoldProof.enable():window.InBoldProof.disable();
  };
  var load=function(){
    if(loaded){apply();return}loaded=true;
    window.INBOLD_REVIEW_ENDPOINT=EP;window.INBOLD_REVIEW_TOKEN=user.token;window.INBOLD_REVIEW_FONTS=FONTS;
    window.addEventListener('inboldreview:sent',function(){fb++;count()});
    window.addEventListener('inboldproof:sent',function(){pr++;count()});
    add(new URL('feedback.js',base).href).then(function(){return add(new URL('proof.js',base).href,Object.assign({endpoint:EP,ui:'embedded'},LANG?{lang:LANG}:{}))}).then(apply);
  };
  var ERR={not_listed:'You are not on the reviewer list. Ask InBold to add your email.',wrong_code:'That code is not right. Check the email and try again.',expired:'The code has expired. Send a new one.',wait:'A code was just sent. Wait 30 seconds before asking again.'};
  var email='',msg=function(t,ok){$('lmsg').textContent=t;$('lmsg').className=ok?'ok':''};
  var step=function(n){$('s1').hidden=n!==1;$('s2').hidden=n!==2;$('back').hidden=n!==2;$('go').textContent=n===1?'Send code':'Log in';
    $('lp').textContent=n===1?'Enter your work email. We will send you a 6-digit code.':'We sent a 6-digit code to '+email+'. It is valid for 10 minutes.';
    setTimeout(function(){$(n===1?'email':'code').focus()},0)};
  var enter=function(){$('login').hidden=true;$('uname').textContent=user.name||user.email;$('urole').textContent=user.role;
    $('m-fb').hidden=user.role==='proof';$('m-pr').hidden=user.role==='feedback';
    try{localStorage.setItem('inbold-proof-name',user.name||user.email)}catch(e){}load()};
  var logout=function(why){hshow(false);try{localStorage.removeItem(KEY)}catch(e){}user=null;$('login').hidden=false;step(1);msg(why||'');
    if(window.InBoldReview)window.InBoldReview.setMode('off',false);if(window.InBoldProof)window.InBoldProof.disable()};
  var hist=[],hf='all',esc=function(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  var hrender=function(){var here=location.href.split('#')[0].split('?')[0];
    var list=hist.filter(function(i){return hf==='all'||(hf==='page'?String(i.page).split('#')[0].split('?')[0]===here:i.kind===hf)});
    $('hl').innerHTML=list.length?list.map(function(i){var d=new Date(i.at),p=i.kind==='proof';
      return '<div class="it"><div class="meta"><span class="k'+(p?' p':'')+'">'+i.kind+'</span><span>'+(isNaN(d)?esc(i.at):d.toLocaleString())+'</span><span class="st">'+esc(i.status)+'</span></div>'+
      (i.page?'<a href="'+esc(i.page)+'" data-go="'+esc(i.about)+'">'+esc(String(i.page).replace(/^https?:\/\/[^/]+/,'')||'/')+'</a>':'')+
      (i.about?'<div class="ab'+(p?'':' f')+'">'+esc(i.about)+'</div>':'')+'<div class="tx">'+esc(i.text)+'</div>'+(i.note?'<div class="ab f">'+esc(i.note)+'</div>':'')+
      (i.page?'<a class="go2" href="'+esc(i.page)+'" data-go="'+esc(i.about)+'">Go to text &rarr;</a>':'')+(canEdit(i)?'<button type="button" class="ed" data-i="'+hist.indexOf(i)+'">Edit</button>':'')+'</div>'}).join(''):'<div class="em">Nothing here yet.</div>'};
  var canEdit=function(i){var st=String(i.status||'').trim().toLowerCase();return i.row&&(!st||st==='new')};
  var hedit=function(btn){var i=hist[+btn.dataset.i],it=btn.parentNode,p=i.kind==='proof';
    var f=document.createElement('div');f.className='ef';
    f.innerHTML='<label>'+(p?'Your correction':'Your feedback')+'</label><textarea class="et"></textarea>'+(p?'<label>Note</label><textarea class="en"></textarea>':'')+
      '<div class="eb"><span class="em2"></span><button type="button" class="o2 c">Cancel</button><button type="button" class="o2 s">Save</button></div>';
    f.querySelector('.et').value=i.text;if(p)f.querySelector('.en').value=i.note||'';btn.replaceWith(f);f.querySelector('.et').focus();
    f.querySelector('.c').addEventListener('click',hrender);
    f.querySelector('.s').addEventListener('click',function(){var sv=this,t=f.querySelector('.et').value.trim(),m=f.querySelector('.em2');
      if(!t){m.textContent='Text cannot be empty.';return}sv.disabled=true;m.textContent='Saving...';
      call({kind:'history-edit',token:user.token,tab:i.tab,row:i.row,about:i.about,text:t,note:p?f.querySelector('.en').value.trim():''}).then(function(d){
        sv.disabled=false;if(d.ok){i.text=t;if(p)i.note=f.querySelector('.en').value.trim();hrender();return}
        m.textContent={handled:'Already handled by InBold, it cannot be edited.',changed:'This entry changed in the sheet. Refresh and try again.',forbidden:'You can only edit your own entries.',not_found:'Entry not found. Refresh and try again.'}[d.error]||('Could not save ('+d.error+'). The Apps Script may need a new deployment.')
      }).catch(function(){sv.disabled=false;m.textContent='Could not reach the server.'})});
  };
  var hload=function(){$('hl').innerHTML='<div class="em">Loading...</div>';
    call({kind:'history',token:user.token,host:location.host}).then(function(d){
      if(!d.ok){$('hl').innerHTML='<div class="em">'+(d.error==='auth'?'Log in again to see your history.':'Could not load history ('+esc(d.error)+'). The Apps Script may need a new deployment.')+'</div>';return}
      hist=d.items||[];hrender()}).catch(function(){$('hl').innerHTML='<div class="em">Could not reach the server.</div>'})};
  // Jump to a history item: open its page, then scroll to and flash the text it was about.
  var GO='inbold-review-goto',path=function(u){var x=new URL(u,location.href);return x.origin+x.pathname.replace(/\/$/,'')};
  var norm=function(t){return String(t||'').replace(/\s+/g,' ').trim().toLowerCase()};
  var findText=function(txt){var want=norm(txt).slice(0,80);if(!want)return null;
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_ELEMENT,{acceptNode:function(n){
      if(n===host||n.closest('#inbold-proof,#inbold-inline-bar,script,style,noscript'))return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT}});
    var best=null,n;while((n=w.nextNode())){if(norm(n.textContent).indexOf(want)>-1)best=n}return best};
  var flash=function(el){for(var x=el;x;x=x.parentElement){if(x.tagName==='DETAILS'&&!x.open)x.open=true}var r=el.getBoundingClientRect(),top=scrollY+r.top-$('bar').offsetHeight-80;scrollTo({top:Math.max(0,top),behavior:'smooth'});
    unmark();hl={el:el,o:el.style.outline,oo:el.style.outlineOffset,b:el.style.backgroundColor};
    el.style.outline='3px solid #f15a29';el.style.outlineOffset='4px';el.style.backgroundColor='rgba(241,90,41,.18)'};
  var hl=null,unmark=function(){if(!hl)return;hl.el.style.outline=hl.o;hl.el.style.outlineOffset=hl.oo;hl.el.style.backgroundColor=hl.b;hl=null};
  document.addEventListener('pointerdown',function(e){if(hl&&e.composedPath().indexOf(host)<0)unmark()},true);
  // History panel: stays open across pages; on wide screens the page shifts left so nothing hides under it.
  var HOPEN='inbold-review-hist-open';
  var hshow=function(open){$('hp').style.top=$('bar').offsetHeight+'px';$('hp').hidden=!open;
    try{open?sessionStorage.setItem(HOPEN,'1'):sessionStorage.removeItem(HOPEN)}catch(e){}
    document.documentElement.style.paddingRight=open&&innerWidth>900?$('hp').offsetWidth+'px':'';
    if(open)hload()};
  var goto=function(){var g;try{g=JSON.parse(sessionStorage.getItem(GO)||'null');sessionStorage.removeItem(GO)}catch(e){}
    if(!g||g.url!==path(location.href))return;var tries=0;
    (function look(){var el=findText(g.text);if(el)return flash(el);if(++tries<10)setTimeout(look,400)})()};
  var init=function(){
    document.body.appendChild(host);pad();window.addEventListener('resize',pad);count();
    $('m-fb').addEventListener('click',function(){mode='feedback';apply()});
    $('m-pr').addEventListener('click',function(){mode='proof';apply()});
    $('show').addEventListener('change',apply);
    $('out').addEventListener('click',function(){logout('You are logged out.')});
    $('hist').addEventListener('click',function(){hshow($('hp').hidden)});
    $('hl').addEventListener('click',function(e){var eb=e.target.closest('button.ed');if(eb){hedit(eb);return}var a=e.target.closest('a[data-go]');if(!a)return;
      try{sessionStorage.setItem(GO,JSON.stringify({url:path(a.href),text:a.dataset.go}))}catch(x){}
      if(path(a.href)===path(location.href)){e.preventDefault();goto()}});
    $('hclose').addEventListener('click',function(){hshow(false)});$('hrel').addEventListener('click',hload);
    sh.querySelectorAll('#hp .tabs button').forEach(function(b){b.addEventListener('click',function(){hf=b.dataset.f;sh.querySelectorAll('#hp .tabs button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});hrender()})});
    window.addEventListener('inboldreview:sent',function(){if(!$('hp').hidden)hload()});window.addEventListener('inboldproof:sent',function(){if(!$('hp').hidden)hload()});
    $('exit').addEventListener('click',exit);$('lexit').addEventListener('click',exit);
    $('back').addEventListener('click',function(){msg('');step(1)});
    $('code').addEventListener('input',function(e){e.target.value=e.target.value.replace(/\D/g,'').slice(0,6);if(e.target.value.length===6)$('lform').requestSubmit()});
    $('lform').addEventListener('submit',function(e){
      e.preventDefault();var go=$('go');if(go.disabled)return;
      if(!EP){msg('The review kit is not connected to Google Sheets yet (data-endpoint).');return}
      var first=!$('s1').hidden;
      if(first){email=$('email').value.trim().toLowerCase();if(!/^\S+@\S+\.\S+$/.test(email)){msg('Enter a valid email address.');return}}
      var code=$('code').value.replace(/\D/g,'');if(!first&&code.length!==6){msg('Enter the 6-digit code.');return}
      go.disabled=true;msg(first?'Sending code...':'Checking...',true);
      call(first?{kind:'login-start',email:email}:{kind:'login-verify',email:email,code:code}).then(function(d){
        go.disabled=false;
        if(!d.ok){msg(ERR[d.error]||'Something went wrong: '+(d.error||'unknown error'));if(d.error==='expired')step(1);return}
        if(first){msg('Code sent. Check your inbox (and spam folder).',true);$('code').value='';step(2);return}
        user={token:d.token,name:d.name,email:d.email,role:d.role,exp:d.exp};
        try{localStorage.setItem(KEY,JSON.stringify(user))}catch(e){}msg('');enter();
      }).catch(function(){go.disabled=false;msg('Could not reach the server. Check your connection and try again.')});
    });
    if(user){enter();
      call({kind:'whoami',token:user.token}).then(function(d){
        if(!d.ok){if(d.error==='auth')logout('Your login has expired or your access was removed. Log in again.');return}
        if(d.role!==user.role||d.name!==user.name){user.role=d.role;user.name=d.name;try{localStorage.setItem(KEY,JSON.stringify(user))}catch(e){}enter()}
      }).catch(function(){});
    }else{$('login').hidden=false;step(1)}
    try{if(user&&sessionStorage.getItem(HOPEN))hshow(true)}catch(e){}
    setTimeout(goto,300);
  };
  if(document.body)init();else document.addEventListener('DOMContentLoaded',init);
})();
