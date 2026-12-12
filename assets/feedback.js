// Review kit, feedback mode: runs inside the page under review.
// Puts a tick box on headings, text, images, buttons, links and page sections; ticking one opens a feedback box.
(function(){
if(window.InBoldReview)return;
var me=document.currentScript||document.querySelector('script[src*="feedback.js"]');
(function(src){if(!src&&!window.INBOLD_REVIEW_FONTS)return;var h=window.INBOLD_REVIEW_FONTS||new URL('fonts/inbold-fonts.css',src).href;if(document.querySelector('link[href="'+h+'"]'))return;var l=document.createElement('link');l.rel='stylesheet';l.href=h;(document.head||document.documentElement).appendChild(l)})(me&&me.src); // InBold fonts from fonts/ next to this script
var ENDPOINT=window.INBOLD_REVIEW_ENDPOINT||'',MAX_MB=10,ORANGE='#f15a29';
var TEXT='h1,h2,h3,h4,h5,h6,p,li,blockquote,figcaption,summary,dt,dd,td,th,button,a,label';
var SEL='h1,h2,h3,h4,h5,h6,p,li,blockquote,figcaption,summary,dt,dd,td,th,img,svg,video,picture,button,a,label,input,textarea,select,header,nav,main,footer,section,article,aside,form';
var CONSENT='[id*=cookie i],[class*=cookie i],[id*=consent i],[class*=consent i],[id*=gdpr i],[class*=gdpr i],#onetrust-consent-sdk,#usercentrics-root,[id^=Cybot],[class*=cmp-],[aria-label*=cookie i]';
var on=false,show=true,cur=null,boxes=new Map();

var host=document.createElement('div');host.id='inbold-review';host.style.cssText='all:initial;position:absolute;left:0;top:0;width:0;height:0;z-index:2147483645';
document.body.appendChild(host);
var root=host.attachShadow({mode:'open'});
root.innerHTML='<style>*{box-sizing:border-box;font-family:\'InBold Montserrat\',Montserrat,Helvetica,Arial,sans-serif}'+
 '.box{position:absolute;width:17px;height:17px;margin:0;-webkit-appearance:none;appearance:none;border:0;border-radius:5px;background:rgba(255,255,255,.92) center/100% no-repeat;box-shadow:0 1px 3px rgba(0,0,0,.25);cursor:pointer;transition:background-color .12s}'+
 '.box:hover{background-color:#fff;box-shadow:0 0 0 2px rgba(241,90,41,.5)}.box:checked{background-color:'+ORANGE+';background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 16 16\'%3E%3Cpath d=\'M4 8.5l2.6 2.6L12 5.6\' fill=\'none\' stroke=\'%23fff\' stroke-width=\'2.2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/%3E%3C/svg%3E")}.box.sm{width:13px;height:13px;border-radius:4px}'+
 '.hl{position:absolute;background:rgba(250,204,21,.32);border-radius:3px;pointer-events:none}.hl[hidden]{display:none}'+
 '.pop{position:absolute;width:min(340px,calc(100vw - 24px));background:#fff;color:#111;border-radius:12px;box-shadow:0 12px 40px rgba(0,0,0,.4);padding:14px;font-size:14px;line-height:1.4}'+
 '.pop[hidden]{display:none}.what{font-size:12px;color:#666;margin-bottom:8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
 'textarea{width:100%;min-height:96px;font-size:16px;padding:8px;border:1px solid #ccc;border-radius:8px;resize:vertical;color:#111;background:#fff}'+
 '.att{display:flex;align-items:center;gap:8px;margin:10px 0;min-width:0}.att input{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}'+
 '.pick{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:6px 12px;border-radius:8px;background:#f3f4f6;color:#111;font-size:13px;font-weight:600;cursor:pointer;flex:none}.pick:hover{background:#e5e7eb}.pick svg{width:16px;height:16px}'+
 '.att input:focus-visible+.pick{outline:3px solid #f8a888;outline-offset:1px}.files{flex:1;min-width:0;font-size:12px;color:#555;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'+
 '.clr{min-height:28px;padding:2px 8px;background:transparent;color:#888;font-size:16px;line-height:1}.clr[hidden]{display:none}.row{display:flex;gap:8px;justify-content:flex-end;align-items:center}'+
 '.msg{flex:1;font-size:12px;color:#b45309}button{min-height:40px;padding:8px 16px;border-radius:8px;border:0;font-size:14px;font-weight:600;cursor:pointer}'+
 '.send{background:'+ORANGE+';color:#fff}.send:disabled{opacity:.6;cursor:wait}.cancel{background:#eee;color:#111}'+
 'textarea:focus,button:focus-visible,.box:focus-visible{outline:3px solid #f8a888;outline-offset:1px}</style>'+
 '<div class="hl" id="hl" hidden></div><div id="layer"></div><div class="pop" id="pop" role="dialog" hidden><div class="what" id="what"></div><textarea id="text" placeholder="Type your feedback"></textarea>'+
 '<div class="att"><input type="file" id="file" multiple><label class="pick" for="file"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6l7.9-7.9"/></svg>Attach files</label><span class="files" id="files">No files</span><button class="clr" id="clr" type="button" aria-label="Remove files" hidden>&times;</button></div><div class="row"><span class="msg" id="msg"></span><button class="cancel" id="cancel" type="button">Cancel</button><button class="send" id="send" type="button">Send</button></div></div>';
var $=function(id){return root.getElementById(id)},layer=$('layer'),pop=$('pop');

function txt(el,n){n=n||40;var t=(el&&el.textContent||'').trim().replace(/\s+/g,' ');return t.length>n?t.slice(0,n-1)+'…':t}
function kind(el){var t=el.tagName.toLowerCase();
  if(/^(img|svg|video|picture)$/.test(t))return 'image';if(/^h[1-6]$/.test(t))return 'heading';
  if(t==='button'||t==='a')return t==='a'?'link':'button';if(/^(input|textarea|select|label|form)$/.test(t))return 'form';
  if(/^(header|nav|main|footer|section|article|aside)$/.test(t))return 'block';return 'text'}
function label(el){var k=kind(el),t=el.tagName.toLowerCase();
  if(k==='image')return 'Image'+(el.alt?' "'+el.alt.slice(0,40)+'"':'');
  if(k==='block')return t.charAt(0).toUpperCase()+t.slice(1)+' (whole block)';
  var s=txt(el,36)||el.getAttribute('aria-label')||el.placeholder||'';
  var nm={heading:'Heading',link:'Link',button:'Button',form:'Form field',text:t==='li'?'List item':'Text'}[k];
  return nm+(s?' "'+s+'"':'')}
// Readable location: nearest page sections with their headings, then the element.
function where(el){var a=[],p=el.parentElement;
  while(p&&p!==document.body){var t=p.tagName.toLowerCase();
    if(/^(header|nav|main|footer|section|article|aside)$/.test(t)){var h=p.querySelector('h1,h2,h3,h4');a.unshift(h&&h!==el?t+' "'+txt(h,30)+'"':t)}
    p=p.parentElement}
  a.push(label(el));return a.slice(-3).join(' > ')}

// Text that sits straight in a div or span (common with page builders), outside the usual text tags.
function loose(){var out=[],all=document.querySelectorAll('div,span');
  for(var i=0;i<all.length;i++){var el=all[i],own='';
    for(var c=el.firstChild;c;c=c.nextSibling)if(c.nodeType===3)own+=c.textContent;
    if(own.trim().length<12||el.parentElement&&el.parentElement.closest(TEXT))continue;
    if(el.closest(TEXT))continue;out.push(el)}
  return out}
function skip(el){
  if(host.contains(el)||el.closest('#inbold-proof'))return true;
  // Cookie and consent banners are not part of the site under review.
  if(el.closest(CONSENT))return true;
  var t=el.tagName.toLowerCase(),p=el.parentElement;
  if(t==='a'&&el.closest('p,li,h1,h2,h3,h4,h5,h6,button'))return true;
  if(t==='svg'&&p&&p.closest('button,a,svg'))return true;
  if(t==='img'&&el.closest('picture'))return true;
  if(t==='li'&&el.querySelector('p,h1,h2,h3,h4'))return true;
  if(t==='main'||t==='form'&&el.querySelector('h1,h2,h3'))return true;
  return false}
// Hidden by a scrolling or clipping container (e.g. slides of a slider that are off to the side).
function clipped(el,r){for(var p=el.parentElement;p&&p!==document.body;p=p.parentElement){
  var cs=getComputedStyle(p);if(cs.overflowX==='visible'&&cs.overflowY==='visible')continue;
  var q=p.getBoundingClientRect();if(r.right<=q.left+2||r.left>=q.right-2||r.bottom<=q.top+2||r.top>=q.bottom-2)return true}
  return false}
// Hidden behind another layer (a popup, a sticky header): the element is not on top at its own centre or top-left.
function covered(el,r){
  var pts=[[r.left+Math.min(r.width/2,40),r.top+Math.min(r.height/2,20)],[r.left+r.width/2,r.top+r.height/2]];
  for(var i=0;i<pts.length;i++){var x=pts[i][0],y=pts[i][1];
    if(x<0||y<0||x>=innerWidth||y>=innerHeight)return false;
    var t=document.elementFromPoint(x,y);if(!t||t===el||el.contains(t)||t.contains(el)||host.contains(t))return false}
  return true}
function close(){pop.hidden=true;$('hl').hidden=true;if(cur){cur.b.checked=false;cur=null}}
// Light yellow highlight over the ticked element, like the proof highlight.
function mark(){var h=$('hl');if(!cur){h.hidden=true;return}var r=cur.el.getBoundingClientRect();h.style.left=(r.left+scrollX-2)+'px';h.style.top=(r.top+scrollY-2)+'px';h.style.width=(r.width+4)+'px';h.style.height=(r.height+4)+'px';h.hidden=false}
function openFor(el,b){
  if(cur&&cur.b!==b)close();
  cur={el:el,b:b};mark();
  $('what').textContent=where(el);$('text').value='';$('file').value='';showFiles();$('msg').textContent=ENDPOINT?'':'Not connected to Google Sheets yet.';
  pop.hidden=false;var r=b.getBoundingClientRect(),w=pop.offsetWidth;
  var x=Math.max(scrollX+12,Math.min(r.left+scrollX,scrollX+innerWidth-w-12));
  pop.style.left=x+'px';pop.style.top=(r.bottom+scrollY+8)+'px';$('text').focus()}
function place(){
  var seen=new Set();
  if(on&&show){var els=[].slice.call(document.querySelectorAll(SEL)).concat(loose());
    for(var i=0;i<els.length;i++){var el=els[i];if(skip(el))continue;
      var r=el.getBoundingClientRect();if(r.width<16||r.height<12)continue;
      if(r.bottom<-200||r.top>innerHeight+200)continue;
      var cs=getComputedStyle(el);if(cs.visibility==='hidden'||+cs.opacity===0||clipped(el,r)||covered(el,r))continue;
      seen.add(el);var b=boxes.get(el);
      if(!b){b=document.createElement('input');b.type='checkbox';b.className='box';b.setAttribute('aria-label','Feedback on '+label(el));
        (function(el,b){b.addEventListener('change',function(){b.checked?openFor(el,b):close()})})(el,b);layer.appendChild(b);boxes.set(el,b)}
      // Sit just left of the element so the box does not hide its first letter; inside the edge when there is no room.
      var small=r.width<260&&r.height<44;b.classList.toggle('sm',small);
      if(small){b.style.left=(r.left+scrollX)+'px';b.style.top=(r.top+scrollY-(r.top>=16?15:-2))+'px'}
      else{b.style.left=(r.left>=26?r.left-22:r.left+2)+scrollX+'px';b.style.top=(r.top+scrollY+(r.height>30?3:(r.height-17)/2))+'px'}b.style.display=''}}
  boxes.forEach(function(b,el){if(!seen.has(el)){b.style.display='none';if(cur&&cur.el===el)close()}});mark()}
var raf=0;function later(){if(!raf)raf=requestAnimationFrame(function(){raf=0;place()})}

$('cancel').addEventListener('click',close);
function showFiles(){var f=[].slice.call($('file').files);$('files').textContent=f.length?f.map(function(x){return x.name}).join(', '):'No files';$('files').title=$('files').textContent;$('clr').hidden=!f.length}
$('file').addEventListener('change',showFiles);
$('clr').addEventListener('click',function(){$('file').value='';showFiles()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pop.hidden)close()},true);
['click','mousedown','mouseup','keydown','touchend'].forEach(function(t){host.addEventListener(t,function(e){e.stopPropagation()})});

function read(f){return new Promise(function(ok,no){var r=new FileReader();r.onload=function(){ok({name:f.name,type:f.type,data:String(r.result).split(',')[1]})};r.onerror=no;r.readAsDataURL(f)})}
$('send').addEventListener('click',function(){
  var text=$('text').value.trim(),msg=$('msg'),files=[].slice.call($('file').files),btn=$('send');
  if(!cur)return;if(!text&&!files.length){msg.textContent='Type feedback or attach a file.';return}
  if(!ENDPOINT){msg.textContent='Not connected to Google Sheets yet.';return}
  var big=files.filter(function(f){return f.size>MAX_MB*1048576})[0];if(big){msg.textContent=big.name+' is over '+MAX_MB+' MB.';return}
  btn.disabled=true;msg.textContent='Sending...';var el=cur.el,who='';try{who=localStorage.getItem('inbold-proof-name')||''}catch(e){}
  Promise.all(files.map(read)).then(function(fs){
    var body={token:window.INBOLD_REVIEW_TOKEN||'',reviewer:who,page:location.href,id:where(el),type:kind(el),content:kind(el)==='image'?(el.currentSrc||el.src||'Image'):txt(el,500),feedback:text,files:fs};
    var req=fetch(ENDPOINT,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body)});
    // Apps Script replies with a slow redirect; the row is saved before it, so stop waiting after 15 s.
    return Promise.race([req,new Promise(function(ok){setTimeout(ok,15000)})]);
  }).then(function(){btn.disabled=false;close();window.dispatchEvent(new CustomEvent('inboldreview:sent'))})
  .catch(function(){btn.disabled=false;msg.textContent='Could not send. Check your connection and try again.'});
});

addEventListener('scroll',later,{passive:true});document.addEventListener('scroll',later,{passive:true,capture:true});addEventListener('resize',later);
var ro=new ResizeObserver(later);ro.observe(document.body);
var mo=new MutationObserver(function(m){for(var i=0;i<m.length;i++)if(!host.contains(m[i].target)){later();return}});
mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','class']});

window.InBoldReview={setMode:function(m,s){on=m==='feedback';show=s!==false;if(!on||!show)close();place()}};
})();
