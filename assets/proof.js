/*!
 * InBold Translation Proof plug-in
 * Add to any site (any CMS) with one tag, before </body>:
 *   <script src="https://inbold-a-s.github.io/digital-team/proof/proof.js"
 *           data-endpoint="APPS_SCRIPT_EXEC_URL" defer></script>
 * Options (attributes on the script tag):
 *   data-endpoint  Apps Script web app /exec URL (required to submit)
 *   data-start     "on" to start in proof mode, default "off" (a floating button toggles it)
 *   data-lang      default target language for Translate, e.g. "fr" (default "da")
 *   data-ui        "embedded" hides the floating button; a host toolbar calls InBoldProof.enable()/disable()
 * Proof mode also starts when the page URL has ?proof=1.
 * Select text in proof mode: a window shows the original on the left and an editable copy on the right.
 * Submit sends original, proposed text, note and a screenshot of the area to Google Sheets.
 */
(function(){
  if(window.InBoldProof)return;
  var me=document.currentScript||document.querySelector('script[src*="proof.js"]');
  (function(src){if(!src&&!window.INBOLD_REVIEW_FONTS)return;var h=window.INBOLD_REVIEW_FONTS||new URL('fonts/inbold-fonts.css',src).href;if(document.querySelector('link[href="'+h+'"]'))return;var l=document.createElement('link');l.rel='stylesheet';l.href=h;(document.head||document.documentElement).appendChild(l)})(me&&me.src); // InBold fonts from fonts/ next to this script
  var ENDPOINT=(me&&me.dataset.endpoint)||'';
  var embedded=me&&me.dataset.ui==='embedded';
  var startOn=(me&&me.dataset.start==='on')||/[?&]proof=1\b/.test(location.search);
  var H2C='https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
  var MAX=2000,on=false,sel=null,sent=0;

  function init(){
    var host=document.createElement('div');host.id='inbold-proof';
    host.style.cssText='all:initial;position:static';
    document.body.appendChild(host);
    var root=host.attachShadow({mode:'open'});
    root.innerHTML='<style>'+
      ':host{all:initial}*{box-sizing:border-box;font-family:\'InBold Montserrat\',Montserrat,Helvetica,Arial,sans-serif}'+
      '.fab{position:fixed;right:16px;bottom:16px;z-index:2147483646;display:flex;align-items:center;gap:8px;min-height:44px;padding:10px 16px;border:0;border-radius:999px;background:#0b3d32;color:#fff;font-size:14px;font-weight:600;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.35)}'+
      '.fab i{width:10px;height:10px;border-radius:50%;background:#9ca3af}.fab.on{background:#f15a29}.fab.on i{background:#a3e635}'+
      '.tip{position:fixed;right:16px;bottom:70px;z-index:2147483646;background:#0b3d32;color:#fff;font-size:13px;padding:8px 12px;border-radius:8px;box-shadow:0 6px 20px rgba(0,0,0,.3)}'+
      '.tip[hidden],.win[hidden]{display:none}'+(embedded?'.fab,.tip,.top input{display:none!important}':'')+
      '.win{position:fixed;z-index:2147483647;left:50%;transform:translateX(-50%);width:min(760px,calc(100vw - 24px));max-height:calc(100vh - 24px);overflow:auto;background:#fff;color:#111827;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.45);padding:16px}'+
      '.top{display:flex;align-items:center;gap:12px;margin:-16px -16px 12px;padding:12px 16px;cursor:move;user-select:none;-webkit-user-select:none;touch-action:none;border-bottom:1px solid #f1f1f1}.top input{cursor:text;user-select:text}.top b:after{content:" \\2630";color:#9ca3af;font-weight:400;font-size:12px}'+
      '.top{display:flex;align-items:center;gap:12px}.top b{font-size:15px;flex:1}'+
      '.top input{font-size:16px;padding:6px 10px;border:1px solid #d1d5db;border-radius:8px;width:170px}'+
      '.cols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}'+
      'label{display:block;font-size:12px;font-weight:600;color:#4b5563;margin:0 0 4px}'+
      'textarea{width:100%;min-height:140px;font-size:16px;line-height:1.5;padding:10px;border:1px solid #d1d5db;border-radius:10px;resize:vertical;color:#111827;background:#fff}'+
      'textarea[readonly]{background:#f3f4f6;color:#374151}'+
      'textarea:focus,input:focus,button:focus-visible{outline:3px solid #f8a888;outline-offset:1px}'+
      '.note{margin-top:10px}.note textarea{min-height:44px}'+
      '.tools{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:10px}.tools .sp{flex:1}'+
      '.tb{min-height:36px;padding:6px 12px;border:0;border-radius:8px;background:#f3f4f6;color:#111827;font-size:13px;font-weight:600;cursor:pointer}.tb:hover{background:#e5e7eb}.tb:disabled{opacity:.6;cursor:wait}'+
      'select{min-height:36px;padding:6px 8px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;background:#fff;color:#111827}'+
      '.res{margin-top:8px;font-size:13px;color:#374151}.res[hidden]{display:none}.res ul{list-style:none;margin:0;padding:0;display:grid;gap:6px;max-height:160px;overflow:auto}'+
      '.res li{background:#fffbeb;border-radius:8px;padding:6px 8px}.res b{font-weight:600}.fix{margin:4px 6px 0 0;min-height:28px;padding:3px 10px;border:0;border-radius:999px;background:#f15a29;color:#fff;font-size:12px;font-weight:600;cursor:pointer}'+
      '.src{font-size:11px;color:#6b7280;margin-top:4px}'+
      '.row{display:flex;align-items:center;gap:8px;margin-top:12px}.msg{flex:1;font-size:13px;color:#b45309}'+
      '.btn{min-height:44px;padding:10px 18px;border:0;border-radius:10px;font-size:14px;font-weight:600;cursor:pointer}'+
      '.go{background:#f15a29;color:#fff}.go:disabled{opacity:.6;cursor:wait}.no{background:#e5e7eb;color:#111827}'+
      '@media(max-width:600px){.cols{grid-template-columns:minmax(0,1fr)}.top{flex-wrap:wrap}.top input{width:100%}}'+
      '</style>'+
      '<button class="fab" id="fab" type="button" aria-pressed="false"><i></i><span id="fabt">Proof mode: off</span></button>'+
      '<div class="tip" id="tip" hidden>Select any text to propose a correction</div>'+
      '<div class="win" id="win" role="dialog" aria-modal="true" aria-label="Translation proof" hidden>'+
        '<div class="top"><b>Translation proof</b><input id="who" placeholder="Your name" aria-label="Your name"></div>'+
        '<div class="cols"><div><label for="orig">Original</label><textarea id="orig" readonly></textarea></div>'+
        '<div><label for="prop">Your correction</label><textarea id="prop"></textarea></div></div>'+
        '<div class="tools"><button class="tb" id="chk" type="button">Check spelling and grammar</button><span class="sp"></span>'+
          '<select id="tl" aria-label="Translate to"></select><button class="tb" id="tr" type="button">Translate</button></div>'+
        '<div class="res" id="res" hidden></div>'+
        '<div class="note"><label for="note">Note (optional)</label><textarea id="note" placeholder="Why the change, terminology, tone..."></textarea></div>'+
        '<div class="row"><span class="msg" id="msg"></span><button class="btn no" id="cancel" type="button">Cancel</button><button class="btn go" id="send" type="button">Submit</button></div>'+
      '</div>';
    var $=function(id){return root.getElementById(id)};
    var fab=$('fab'),tip=$('tip'),win=$('win'),who=$('who');
    try{who.value=localStorage.getItem('inbold-proof-name')||''}catch(e){}
    who.addEventListener('input',function(){try{localStorage.setItem('inbold-proof-name',who.value)}catch(e){}});

    function setOn(v){on=v;fab.classList.toggle('on',v);fab.setAttribute('aria-pressed',v);$('fabt').textContent='Proof mode: '+(v?'on':'off');tip.hidden=!v;if(!v)close()}
    fab.addEventListener('click',function(){setOn(!on)});
    if(startOn)setOn(true);

    function close(){win.hidden=true;sel=null;$('msg').textContent='';$('res').hidden=true;mt=''}

    // Spelling and grammar: LanguageTool public API (free, about 20 checks a minute). Translation: Google Translate through the Apps Script.
    var LT='https://api.languagetool.org/v2/check',mt='',mtLang='';
    var LANGS=[['en','English'],['da','Danish'],['sv','Swedish'],['no','Norwegian'],['fi','Finnish'],['de','German'],['nl','Dutch'],['fr','French'],['es','Spanish'],['it','Italian'],['pl','Polish'],['vi','Vietnamese']];
    var tl=$('tl');tl.innerHTML=LANGS.map(function(l){return '<option value="'+l[0]+'">'+l[1]+'</option>'}).join('');
    try{tl.value=localStorage.getItem('inbold-proof-lang')||(me&&me.dataset.lang)||'da'}catch(e){tl.value=(me&&me.dataset.lang)||'da'}
    tl.addEventListener('change',function(){try{localStorage.setItem('inbold-proof-lang',tl.value)}catch(e){}});
    function esc(t){return String(t).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
    function grammar(){
      var text=$('prop').value,res=$('res'),btn=$('chk');if(!text.trim())return;
      var pl=(document.documentElement.lang||'').toLowerCase().slice(0,2),LTL='ar ast be br ca crh da de el en eo es fa fr ga gl it ja km nb nl no pl pt ro ru sk sl sv ta tl uk zh'.split(' ');
      res.hidden=false;
      if(pl&&LTL.indexOf(pl)<0){res.innerHTML='LanguageTool does not support this page\'s language ('+esc(pl)+'), so spelling and grammar cannot be checked here.<div class="src">Supported: Danish, English, German, Swedish, Norwegian, Dutch, French, Spanish and more</div>';return}
      btn.disabled=true;res.textContent='Checking...';
      var body=new URLSearchParams({text:text,language:'auto'});
      if(pl)body.set('preferredVariants',{en:'en-GB',de:'de-DE',pt:'pt-PT',nl:'nl-NL',ca:'ca-ES'}[pl]||'en-GB');
      fetch(LT,{method:'POST',body:body}).then(function(r){if(!r.ok)throw r.status;return r.json()}).then(function(d){
        btn.disabled=false;var m=d.matches||[];
        if($('prop').value!==text){res.hidden=true;return}
        if(!m.length){res.innerHTML='No issues found ('+esc(d.language&&d.language.name||'')+').<div class="src">Checked by LanguageTool</div>';return}
        res.innerHTML='<ul>'+m.slice(0,20).map(function(x,i){
          var bad=text.substr(x.offset,x.length);
          return '<li><b>'+esc(bad)+'</b>: '+esc(x.message)+'<br>'+(x.replacements||[]).slice(0,4).map(function(r,j){return '<button class="fix" type="button" data-i="'+i+'" data-j="'+j+'">'+esc(r.value||'(remove)')+'</button>'}).join('')+'</li>'}).join('')+
          '</ul><div class="src">'+m.length+' suggestion'+(m.length>1?'s':'')+' from LanguageTool ('+esc(d.language&&d.language.name||'')+')</div>';
        res.onclick=function(e){var b=e.target.closest('.fix');if(!b)return;var x=m[+b.dataset.i],r=x.replacements[+b.dataset.j];
          var t=$('prop').value;if(t!==text)return grammar();
          $('prop').value=t.slice(0,x.offset)+r.value+t.slice(x.offset+x.length);grammar()};
      }).catch(function(e){btn.disabled=false;res.textContent=e===429?'LanguageTool limit reached. Wait a minute and try again.':'Could not reach LanguageTool. Try again.'});
    }
    function translate(){
      var btn=$('tr'),res=$('res');if(!sel)return;
      if(!ENDPOINT){res.hidden=false;res.textContent='Not connected to Google Sheets yet.';return}
      btn.disabled=true;res.hidden=false;res.textContent='Translating...';
      fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({kind:'translate',token:window.INBOLD_REVIEW_TOKEN||(me&&me.dataset.token)||'',text:sel.text,target:tl.value})})
      .then(function(r){return r.json()}).then(function(d){
        btn.disabled=false;if(!d.ok)throw d.error;
        mt=d.text;mtLang=tl.value;$('prop').value=d.text;
        res.innerHTML='Translated to '+esc(tl.options[tl.selectedIndex].text)+'. Edit it in Your correction.<div class="src">Machine translation by Google Translate</div>';
      }).catch(function(e){btn.disabled=false;res.textContent=e==='auth'?'Your login has expired. Reload the page and log in again.':e==='forbidden'?'Your account is not allowed to translate.':'Could not translate. Update the Apps Script to the latest version, then try again.'});
    }
    $('chk').addEventListener('click',grammar);
    $('tr').addEventListener('click',translate);
    $('cancel').addEventListener('click',close);
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!win.hidden)close()});

    function check(e){
      if(!on||!win.hidden)return;
      if(e&&e.composedPath&&e.composedPath().indexOf(host)>-1)return;
      setTimeout(function(){
        var s=window.getSelection();if(!s||s.isCollapsed||!s.rangeCount)return;
        var text=s.toString().replace(/\s+\n/g,'\n').trim();if(!text)return;
        var r=s.getRangeAt(0).getBoundingClientRect();
        sel={text:text.slice(0,MAX),rect:{x:r.left+scrollX,y:r.top+scrollY,w:r.width,h:r.height,
          lines:[].slice.call(s.getRangeAt(0).getClientRects()).filter(function(q){return q.width>1&&q.height>1}).map(function(q){return {x:q.left+scrollX,y:q.top+scrollY,w:q.width,h:q.height}})}};
        sel.shot=shoot(sel.rect); // capture now, before the page can change
        try{who.value=localStorage.getItem('inbold-proof-name')||who.value}catch(e){}
        $('orig').value=sel.text;$('prop').value=sel.text;$('note').value='';$('res').hidden=true;mt='';
        $('msg').textContent=ENDPOINT?(text.length>MAX?'Selection cut to '+MAX+' characters.':''):'Not connected to Google Sheets yet.';
        win.hidden=false;win.style.left='';win.style.transform='';dragged=false;
        var top=r.bottom+12;if(top+win.offsetHeight>innerHeight-12)top=Math.max(12,r.top-win.offsetHeight-12);
        win.style.top=top+'px';fit();
        $('prop').focus();
      },10);
    }
    // Keep the window inside the screen (also when results make it taller), and let the user drag it by its title bar.
    var dragged=false;
    function fit(){if(win.hidden)return;var h=win.offsetHeight,t=parseFloat(win.style.top)||12;
      t=Math.max(12,Math.min(t,innerHeight-12-h));win.style.top=t+'px';
      if(dragged){var w=win.offsetWidth,l=parseFloat(win.style.left)||12;win.style.left=Math.max(12,Math.min(l,innerWidth-12-w))+'px'}}
    if(window.ResizeObserver)new ResizeObserver(fit).observe(win);
    window.addEventListener('resize',fit);
    win.querySelector('.top').addEventListener('pointerdown',function(e){
      if(e.target.closest('input,button,select,textarea')||e.button)return;
      var b=win.getBoundingClientRect(),dx=e.clientX-b.left,dy=e.clientY-b.top,bar=e.currentTarget;
      win.style.transform='none';win.style.left=b.left+'px';win.style.top=b.top+'px';dragged=true;
      bar.setPointerCapture(e.pointerId);e.preventDefault();
      function mv(ev){win.style.left=(ev.clientX-dx)+'px';win.style.top=(ev.clientY-dy)+'px';fit()}
      function up(){bar.removeEventListener('pointermove',mv);bar.removeEventListener('pointerup',up);bar.removeEventListener('pointercancel',up)}
      bar.addEventListener('pointermove',mv);bar.addEventListener('pointerup',up);bar.addEventListener('pointercancel',up);
    });
    // In proof mode, a click that ends a text selection must not trigger links or page actions.
    window.addEventListener('click',function(e){
      if(!on||e.composedPath().indexOf(host)>-1)return;
      var s=window.getSelection();
      if(s&&!s.isCollapsed&&s.toString().trim()){e.preventDefault();e.stopPropagation()}
    },true);
    document.addEventListener('mouseup',check);
    document.addEventListener('touchend',check);
    document.addEventListener('keyup',function(e){if(e.shiftKey)check(e)});
    // Keep clicks inside the window from reaching the page (links, sliders, CMS handlers).
    ['click','mousedown','mouseup','touchend','keydown'].forEach(function(t){win.addEventListener(t,function(e){e.stopPropagation()})});

    function loadH2C(){return window.html2canvas?Promise.resolve():new Promise(function(ok,no){var s=document.createElement('script');s.src=H2C;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
    // Leave out our own UI and overlays that browser extensions inject into the page
    // (extension iframes, extras hung on <html>, max z-index layers, custom elements added straight to <body>/<html>).
    function foreign(el){
      if(el===host)return true;
      var p=el.parentElement,tag=el.tagName;
      if(p===document.documentElement&&tag!=='HEAD'&&tag!=='BODY')return true;
      if(tag==='IFRAME'&&/^(chrome|moz|safari-web|ms-browser)-extension:/.test(el.src||''))return true;
      if((p===document.body||p===document.documentElement)&&tag.indexOf('-')>-1&&!customElements.get(tag.toLowerCase()))return true;
      if(el.nodeType===1&&(p===document.body||p===document.documentElement)){var cs=getComputedStyle(el);if(+cs.zIndex>=2147483000)return true}
      return false;
    }
    function shoot(rect){
      // Capture the whole visible screen so the spot is easy to recognise; grow it if the selection runs past the screen.
      var de=document.documentElement,x=scrollX,y=Math.min(scrollY,rect.y-20);
      var w=Math.min(de.clientWidth,de.scrollWidth-x),h=Math.min(Math.max(scrollY+innerHeight,rect.y+rect.h+20)-y,3000);
      return loadH2C().then(function(){
        return window.html2canvas(document.documentElement,{x:x,y:y,width:w,height:h,scale:1,useCORS:true,logging:false,
          ignoreElements:foreign});
      }).then(function(c){
        var g=c.getContext('2d'),k=c.width/w;g.setTransform(1,0,0,1,0,0); // html2canvas leaves its own offset on the context
        // Yellow highlight over exactly the selected text, line by line, like a marker pen.
        g.fillStyle='rgba(250,204,21,.5)';
        (rect.lines.length?rect.lines:[rect]).forEach(function(q){g.fillRect((q.x-x)*k,(q.y-y)*k,q.w*k,q.h*k)});
        return c.toDataURL('image/png').split(',')[1];
      }).catch(function(){return ''});
    }

    $('send').addEventListener('click',function(){
      var prop=$('prop').value.trim(),msg=$('msg'),btn=$('send');
      if(!sel)return;
      if(!ENDPOINT){msg.textContent='Not connected to Google Sheets yet.';return}
      if(!prop){msg.textContent='Type your correction.';return}
      if(prop===sel.text&&!$('note').value.trim()){msg.textContent='Nothing changed yet.';return}
      btn.disabled=true;msg.textContent='Taking screenshot...';
      var cur=sel;
      cur.shot.then(function(png){
        msg.textContent='Sending...';
        var body={kind:'proof',token:window.INBOLD_REVIEW_TOKEN||(me&&me.dataset.token)||'',reviewer:who.value.trim(),page:location.href,title:document.title,lang:document.documentElement.lang||'',original:cur.text,proposed:prop,note:$('note').value.trim(),screenshot:png,target:mt?mtLang:'',machine:mt};
        var req=fetch(ENDPOINT,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)});
        // Apps Script replies with a slow redirect; the row is saved before it, so stop waiting after 15 s.
        return Promise.race([req,new Promise(function(ok){setTimeout(ok,15000)})]);
      }).then(function(){
        sent++;btn.disabled=false;close();window.getSelection().removeAllRanges();
        tip.hidden=false;tip.textContent='Sent ('+sent+'). Select more text to continue';
        window.dispatchEvent(new CustomEvent('inboldproof:sent',{detail:{count:sent}}));
      }).catch(function(){btn.disabled=false;msg.textContent='Could not send. Check your connection and try again.'});
    });

    window.InBoldProof={enable:function(){setOn(true)},disable:function(){setOn(false)},isOn:function(){return on}};
  }
  if(document.body)init();else document.addEventListener('DOMContentLoaded',init);
})();
