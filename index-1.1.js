const routes = new Set(('/ /tasks /shopping /meals /calendar /birthdays /notes /recipes /pantry /inventory /contacts /budget /documents /housekeeping /waste /rewards /rewards/history /m/familienfreigaben').split(' '));

function destination() {
  try {
    const nav = window.navigation;
    const before = nav?.entries()[nav.currentEntry.index - 1];
    if (before?.sameDocument && before.url) {
      const url = new URL(before.url);
      if (url.origin === location.origin && routes.has(url.pathname)) {
        return url.pathname + url.search + url.hash;
      }
    }
  } catch { /* Older WebKit or restricted history. */ }
  return '/tasks';
}

export function render(container, context = {}) {
  if (context.signal?.aborted || location.pathname !== '/m/neu-laden') return;
  const status = document.createElement('p');
  status.className = 'yuvo-reload-status';
  status.setAttribute('role','status');
  container.replaceChildren(status);
  if (!navigator.onLine) {
    status.textContent = 'Du bist offline. Sobald du wieder online bist, kannst du Yuvomi neu laden. ';
    const retry = document.createElement('button');
    retry.className = 'btn btn--primary';
    retry.textContent = 'Erneut versuchen';
    retry.addEventListener('click', () => render(container, context), {once:true,signal:context.signal});
    status.append(retry);
    return;
  }
  status.textContent = 'Yuvomi wird neu geladen …';
  const target = destination();
  // Replace the module address before reloading so refresh cannot loop.
  try { history.replaceState(null, '', target); }
  catch { location.replace(target); return; }
  location.reload();
}

// A single listener set per document, even after repeated dashboard mounts.
const key = Symbol.for('neu-laden.1.1');
const preference = 'neu-laden.pause.v1';
const safe = new Set(['/','/tasks','/rewards','/rewards/history','/m/familienfreigaben']);
const fields = 'input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"]';
function paused() {
  try { return localStorage.getItem(preference)==='yes'; } catch { return false; }
}
function busy() {
  if(document.activeElement?.closest(fields)) return true;
  if(document.querySelector('dialog[open],body.modal-open,html.navigating')) return true;
  for (const el of document.querySelectorAll('[role="dialog"],[aria-modal="true"],.modal-backdrop,.sheet-backdrop,[aria-busy="true"],[role="menu"],.modal.show,.modal.active,.sortable-drag')) {
    if(el.getClientRects().length && getComputedStyle(el).visibility!=='hidden') return true;
  }
  for(const el of document.querySelectorAll('textarea,input:not([type]),input[type=text],input[type=search],input[type=file],[contenteditable=true]')){
    if(el.getClientRects().length && (el.value || el.textContent || '').trim()) return true;
  }
  return false;
}
async function reachable() {
  const ctl=new AbortController();
  const tm=setTimeout(()=>ctl.abort(),6000);
  try {
    const res=await fetch('/api/v1/modules',{cache:'no-store',redirect:'error',credentials:'same-origin',signal:ctl.signal});
    if(!res.ok || res.headers.has('x-cached-at')) return false;
    const data=(await res.json()).data;
    return Array.isArray(data)&&data.some(m=>m.id==='neu-laden'&&m.enabled&&m.status==='enabled'&&m.version==='1.1.0');
  } catch { return false; } finally { clearTimeout(tm); }
}
function activate() {
  if(window[key])return window[key];
  let away=document.hidden?Date.now():null, needed=!navigator.onLine, timer, epoch=0;
  let last=-Infinity, running=false;
  const dirty=new Set();
  const state=window[key]={manual:false, cancel};
  function cancel(){
    clearTimeout(timer);
    epoch++;
    needed=false;
  }
  function interrupted(){
    for(const node of dirty)if(!node.isConnected)dirty.delete(node);
    return state.manual || paused() || !safe.has(location.pathname) || dirty.size>0 || busy();
  }
  function queue(retry=0){
    clearTimeout(timer);
    if(!needed||document.hidden||!navigator.onLine)return;
    const current=++epoch, url=location.href;
    timer=setTimeout(async()=>{
      if(current!==epoch||url!==location.href||document.hidden||!navigator.onLine)return;
      if(running||Date.now()-last<5000||interrupted()){cancel();return}
      const ok=await reachable();
      if(current!==epoch||url!==location.href||document.hidden||!navigator.onLine)return;
      if(!ok){if(retry<2)queue(retry+1);else cancel();return}
      if(interrupted()){cancel();return}
      cancel();
      if(typeof window.yuvomi?.navigate!=='function')return;
      running=true; last=Date.now();
      try{
        await window.yuvomi.navigate(location.pathname+location.search+location.hash,false);
        window.yuvomi.invalidateModuleCounts?.();
      }catch{ /* Network or router unavailable. Leave the manual control usable. */ }
      finally{running=false}
    },[600,3000,10000][retry]);
  }
  function hide(){
    away??=Date.now();
    clearTimeout(timer);epoch++;
  }
  function show(){
    if(document.hidden)return;
    if(away!==null && Date.now()-away>=60000)needed=true;
    away=null;
    queue();
  }
  document.addEventListener('visibilitychange',()=>document.hidden?hide():show());
  window.addEventListener('pagehide',hide);
  window.addEventListener('pageshow',show);
  window.addEventListener('offline',()=>{cancel();needed=true});
  window.addEventListener('online',()=>{needed=true;queue()});
  for(const type of ['pointerdown','keydown','touchstart','input','change','compositionstart','submit']){
    document.addEventListener(type,e=>{
      if(type==='input'||type==='change'){
        const el=e.target;
        if(el?.matches?.(fields) && !el.matches('[type=checkbox],[type=radio],[type=range],select')){
          if(el.value||el.textContent)dirty.add(el);else dirty.delete(el);
        }
        for(const node of dirty)if(!node.isConnected)dirty.delete(node);
      }
      if(needed&&!document.hidden)cancel();
    },{capture:true,passive:true});
  }
  return state;
}

// May also be loaded as a same-origin module by the operator's reverse proxy.
if(document.querySelector('script[data-yuvo-wake]'))activate();

export function renderWidget(container){
  const state=activate();
  const box=document.createElement('section');
  box.className='yr-card';
  if(!document.getElementById('yr-css11')){
    const link=document.createElement('link');
    link.id='yr-css11';link.rel='stylesheet';link.href=new URL('./style-1.1.css',import.meta.url).href;
    document.head.append(link);
  }
  const header=document.createElement('strong');
  header.className='u-card-title'; header.textContent='Aktualisierung';
  const actions=document.createElement('div');
  const msg=document.createElement('small');msg.setAttribute('role','status');
  function button(label,fn){
    const b=document.createElement('button');
    b.type='button'; b.className='btn btn--sm'; b.textContent=label;
    b.addEventListener('click',fn);actions.append(b);return b;
  }
  const toggle=button('',()=>{
    try {
      localStorage.setItem(preference,paused()?'no':'yes');
      state.cancel();paint();
    }catch{msg.textContent='Einstellung konnte nicht gespeichert werden.'}
  });
  function paint(){
    toggle.setAttribute('aria-pressed',String(!paused()));
    toggle.textContent=paused()?'Automatik aus':'Automatik an';
    msg.textContent=paused()?'Auf diesem Gerät pausiert':'Nach 60 s im Hintergrund';
  }
  const update=button('Update prüfen',async()=>{
    if(state.manual||busy())return;
    if(!navigator.onLine){msg.textContent='Keine Verbindung.';return}
    const url=location.href;
    state.manual=true; state.cancel();update.disabled=true;
    msg.textContent='Prüfe Yuvomi …';
    try{
      if(!await reachable())throw Error();
      const reg=await navigator.serviceWorker?.getRegistration();
      if(!box.isConnected||url!==location.href||busy())return;
      if(reg)await reg.update();
      if(!box.isConnected||url!==location.href)return;
      msg.textContent=!reg?'Kein Service Worker aktiv.':reg.installing||reg.waiting?'Update gefunden. App später neu öffnen.':'Updateprüfung abgeschlossen.';
    }catch{msg.textContent='Prüfung fehlgeschlagen.'}
    finally{state.manual=false;update.disabled=false}
  });
  paint();box.append(header,msg,actions);container.replaceChildren(box);
}
