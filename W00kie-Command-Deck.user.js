// ==UserScript==
// @name         W00kie Command Deck
// @namespace    https://github.com/ShavedW00kie/
// @version      1.0.1
// @description  One settings deck for participating Torn scripts, with local permissions, diagnostics and route links.
// @author       ShavedW00kie (Torn: ThaWookie [2954173] )
// @homepageURL  https://github.com/ShavedW00kie/
// @license      BSD-3-Clause
// @match        https://www.torn.com/*
// @match        https://torn.com/*
// @noframes
// @grant        GM_info
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @grant        GM_removeValueChangeListener
// @grant        GM_setClipboard
// @run-at       document-idle
// ==/UserScript==
(function (GM_info) {
"use strict";
if (top!==self || !/^https:\/\/(?:www\.)?torn\.com$/.test(location.origin) || document.getElementById('wdc-host')) return;
/* W00kie Command Deck 1.0.1 | Client 1.0.0 | Debugger 1.0.5 | Donation UI 1.4 (inline tip) | API Master Codex 1.0.1 | Usage Guide 1.0.1 | OpenAPI 6.29.1 reviewed for Missions | Missions catalog 1.0.2 */
const MyDebug = initializeModularDebugger(GM_info.script.name);
const catalog = [{"id": "msg", "label": "Messages", "name": "MessageManager for Torn", "version": "1.3.15", "path": "messages.php", "page": "Messages", "about": "Save, edit and reuse message templates. Insert into a draft with final sending under your control.", "listing": "https://greasyfork.org/en/scripts/576403-messagemanager-for-torn", "access": ""}, {"id": "tmaa", "label": "Arbitrage", "name": "Torn Market Arbitrage Assistant (TMAA)", "version": "1.0.3", "path": "page.php?sid=ItemMarket", "page": "Item Market", "about": "Check price gaps, fees and budgets before buying. Manage watchlists and item-specific targets.", "listing": "https://greasyfork.org/en/scripts/595570-torn-market-arbitrage-assistant-tmaa", "access": "Public • market.itemmarket for quotes, torn.items for catalog. Manual calculations work offline."}, {"id": "church", "label": "Church", "name": "Torn Church - Divorce Button Disabler", "version": "1.00.02", "path": "church.php", "page": "Church", "about": "Protect the divorce control from accidental taps and verify whether protection is active.", "listing": "https://greasyfork.org/en/scripts/610360-torn-church-divorce-button-disabler", "access": ""}, {"id": "jobs", "label": "Job points", "name": "Torn Job Points Default Setter", "version": "1.2.4", "path": "jobs.php", "page": "Jobs", "about": "Set the starting job point spend. Keep manual edits and apply your default on demand.", "listing": "https://greasyfork.org/en/scripts/601111-torn-job-points-default-setter", "access": ""}, {"id": "arson", "label": "Arson", "name": "Torn-Arson-Navigator", "version": "1.0.6", "path": "page.php?sid=crimes#/arson", "page": "Arson", "about": "Choose safety or efficiency guidance for the selected Torn job and review its current requirements.", "listing": "https://greasyfork.org/en/scripts/610408-torn-arson-navigator", "access": ""}, {"id": "rr", "label": "Game Hunting", "name": "Torn Game Hunting - Russian Roulette Monitor & Filter (FFScouter aware)", "version": "1.5.1", "path": "page.php?sid=russianRoulette", "page": "Russian Roulette", "about": "Filter the Torn lobby, review completed rounds and adjust FFScouter display preferences.", "listing": "", "access": ""}, {"id": "link", "label": "ScriptLink", "name": "Torn ScriptLink", "version": "1.0.6", "path": "", "page": "this page", "about": "Manage script lists, device status and optional Google Sheets sync separately from Deck settings.", "listing": "", "access": "Optional Apps Script device credential. No Torn key."}, {"id": "inv", "label": "Inventory", "name": "Torn-Inventory-Compare", "version": "1.2.2", "path": "item.php", "page": "Items", "about": "Compare listings with your inventory. Set categories, quality thresholds and marker preferences.", "listing": "https://greasyfork.org/en/scripts/600645-torn-inventory-compare", "access": "Minimal • user.inventory and user.equipment. Public • torn.items and torn.itemdetails."}, {"id": "clock", "label": "Event Clock", "name": "Torn Global Event Clock", "version": "1.3.7", "path": "", "page": "this page", "about": "Choose the events on your clock and personalize time display and cooldowns.", "listing": "https://greasyfork.org/en/scripts/592290-torn-global-event-clock", "access": "Optional Minimal • user.cooldowns for personal timers."}, {"id": "short", "label": "Shortlist", "name": "Torn_Bookie_Shortlist", "version": "1.0.9", "path": "page.php?sid=bookie", "page": "Bookie", "about": "Filter events, size simulated stakes and review your local paper journal.", "listing": "", "access": "Optional The Odds API key. No Torn key."}, {"id": "analyst", "label": "Market Analyst", "name": "Torn Bookie Market Analyst", "version": "0.2.11", "path": "page.php?sid=bookie", "page": "Bookie", "about": "Inspect external comparisons and maintain your own analysis and paper journal.", "listing": "", "access": "Optional The Odds API key. Public Polymarket reads need no key. OddsPapi paused because it requires a key in the URL."}, {"id": "marks", "label": "Marks Tracker", "name": "Torn Mug Marks Tracker", "version": "1.0.10", "path": "", "page": "this page", "about": "Review manual tracker settings, time preferences, optional Sheets sync and read-only scouting.", "listing": "", "access": "Optional Public • user.profile, user.job, company.profile and user.personalstats. Historical import needs user.basic, torn.logtypes and a separate Full or scoped user.log key."}, {"id": "mission", "label": "Missions", "name": "Wookie Mission Guard", "version": "1.0.2", "path": "page.php?sid=missions", "page": "Missions", "about": "Reserve 2,000 mission credits for books and compare rewards. Spending protection is always on in the Mission Shop.", "listing": "", "access": "Optional • Public for torn.items, Minimal for user.ammo, or Custom with the selections you use. The reserve needs no key."}];
const key = 'w00kie.deck.order.1', ids = catalog.map(x=>x.id);
const lookup = new Map(catalog.map(x=>[x.id,x]));
const urlFor = x=>new URL('/'+x.path,'https://www.torn.com').href;
const get = (tag,cls,text)=>{
    const n=document.createElement(tag);
    if(cls)n.className=cls;
    if(text!==undefined)n.textContent=text;
    return n;
};
function btn(label,fn,style='wdc-btn') {
    const b=get('button',style,label); b.type='button';
    b.addEventListener('click',fn); return b;
}
function link(label,url){
    const a=get('a','wdc-btn',label);
    a.href=url; a.target='_blank'; a.rel='noopener noreferrer';return a;
}
const host=get('div');host.id='wdc-host';host.dataset.wdcHub='1';
const launch=get('span');launch.id='wdc-launch';
const openButton=btn('W00kie Deck',()=>open('home'));
const bug=btn('🪲',()=>open('logs'));bug.title='Choose debugger';bug.setAttribute('aria-label',bug.title);
launch.append(openButton,bug);
const css=get('style');css.textContent=`#wdc-host,#wdc-launch{
 --wd-bg:#080f17;--wd-card:#10212e;--wd-edge:#305062;--wd-ink:#ecf7ff;--wd-dim:#a9bfd0;--wd-cyan:#75ebef;--wd-alert:#ffce80;--wd-pad:18px;
 font:14px/1.5 system-ui,sans-serif;color:var(--wd-ink);text-align:left;color-scheme:dark;isolation:isolate}
#wdc-host{position:relative;z-index:2147483646}
#wdc-host *,#wdc-launch *{box-sizing:border-box}
#wdc-host [hidden]{display:none!important}
#wdc-launch{position:relative;display:inline-flex;align-items:center;gap:2px;z-index:2147483645;max-width:100%;background:#0c1926;border-radius:10px;vertical-align:middle}
#wdc-launch.wdc-floating{position:fixed;right:12px;bottom:max(14px,env(safe-area-inset-bottom));box-shadow:0 5px 30px #0008}
#wdc-host .wdc-shade{position:fixed;inset:0;background:rgb(3 10 16/.83);display:grid;place-items:center;padding:14px}
#wdc-host .wdc-box{display:flex;position:relative;flex-direction:column;overflow:hidden;background:rgba(11,24,36,.70);border:1px solid #3d6576;border-radius:16px;box-shadow:0 22px 80px #0009;width:min(930px,96vw);height:min(760px,92vh);height:min(760px,92dvh);min-width:0;padding:0}
#wdc-host :is(.wdc-head,.wdc-foot,.wdc-line,.wdc-card,.wdc-intro,.wdc-move,.wdc-hero,.wdc-diag){display:flex;align-items:center;gap:12px;margin:0}
#wdc-host .wdc-head{padding:12px var(--wd-pad);background:#112532;border-bottom:1px solid var(--wd-edge)}
#wdc-host .wdc-head strong{font:650 19px/1.18 system-ui;letter-spacing:.01em;flex:1}
#wdc-host .wdc-signal{width:11px;height:21px;transform:skew(-17deg);border-inline:4px solid var(--wd-cyan)}
#wdc-host .wdc-count,#wdc-host .wdc-kicker{font:600 12px/1.4 ui-monospace,monospace;letter-spacing:.08em;color:var(--wd-cyan)}
#wdc-host .wdc-tabs{display:flex;flex:none;overflow-x:auto;overscroll-behavior:contain;gap:3px;scrollbar-color:#426675 #0c1722;background:var(--wd-bg);padding:4px 10px 1px;scrollbar-width:thin}
#wdc-host .wdc-tab,#wdc-host .wdc-btn,#wdc-host .wdc-diag button,#wdc-launch button,#wdc-host a.wd-tip{display:inline-flex;align-items:center;justify-content:center;gap:5px;background:var(--wd-card);color:var(--wd-ink);padding:8px 13px;min-height:40px;border-radius:7px;border:1px solid var(--wd-edge);font:600 13px/1.35 system-ui;cursor:pointer;text-decoration:none;white-space:nowrap;touch-action:manipulation;text-shadow:none}
#wdc-launch button{font-size:12px;padding:6px;min-width:35px;color:var(--wd-cyan)}
#wdc-host .wdc-tab{min-height:44px;background:none;border-color:transparent;border-radius:3px;user-select:none;-webkit-touch-callout:none}
#wdc-host .wdc-muted{color:#98acba}
#wdc-host .wdc-tab[aria-selected=true]{background:#173443;border-bottom:3px solid var(--wd-cyan)}
#wdc-host :is(.wdc-tab.wdc-drop,.wdc-lit,.wdc-btn:hover,.wdc-tab:hover),#wdc-launch button:hover{border-color:#5dd8df;color:var(--wd-cyan)}
#wdc-host .wdc-x{font-size:23px;min-width:40px;padding:0}
#wdc-host :focus-visible,#wdc-launch :focus-visible{outline:2px solid var(--wd-alert)!important;outline-offset:-2px}
#wdc-host .wdc-body{padding:var(--wd-pad);flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;scrollbar-color:#446477 #0d1821}
#wdc-host .wdc-hero{background:linear-gradient(110deg,#17374a,#112431 70%);border:1px solid #346072;padding:24px;border-radius:11px;gap:30px}
#wdc-host .wdc-badge{display:grid;justify-items:center;gap:15px}
#wdc-host .wdc-emblem{display:grid;place-items:center;position:relative;width:84px;height:84px;border-radius:50%;color:var(--wd-cyan);border:2px solid #6fdbe0;font:900 italic 40px/1 system-ui;box-shadow:inset 0 0 0 6px #102330,inset 0 0 0 7px #447685}
#wdc-host .wdc-emblem:before,#wdc-host .wdc-emblem:after{content:"";position:absolute;width:15px;border-top:2px solid #83fbff;left:-8px}
#wdc-host .wdc-emblem:after{left:auto;right:-8px}
#wdc-host :is(.wdc-hero,.wdc-intro) h2{font:650 clamp(20px,3vw,29px)/1.2 system-ui;margin:5px 0;color:var(--wd-ink)}
#wdc-host :is(.wdc-hero,.wdc-intro,.wdc-card) p,#wdc-host .wdc-body>p{color:#bed3df;font:14px/1.5 system-ui;margin:5px 0}
#wdc-host .wdc-body .wdc-hint{background:#112934;border-left:3px solid #65d6d7;padding:10px 14px;margin:12px 0}
#wdc-host .wdc-card,#wdc-host .wdc-line,#wdc-host .wdc-intro{justify-content:space-between}
#wdc-host .wdc-card{padding:13px 16px;background:#101f2c;border:1px solid #294451;margin:8px 0;border-radius:9px}
#wdc-host .wdc-line{padding:14px 0 6px}
#wdc-host .wdc-line strong,#wdc-host .wdc-card strong{color:#edfaff;font:600 15px/1.3 system-ui}
#wdc-host .wdc-foot{background:#0b1924;border-top:1px solid var(--wd-edge);padding:10px var(--wd-pad);flex-wrap:wrap;gap:8px}
#wdc-host .wdc-status{flex:1;color:var(--wd-dim);font-size:13px}
#wdc-host .wdc-warn{color:var(--wd-alert)}
#wdc-host .wdc-more summary{color:var(--wd-cyan);cursor:pointer;padding:12px 0}
#wdc-host .wdc-slot>.wdc-btn{margin:5px}
#wdc-host .wdc-slot>[data-wdc-panel]{position:relative!important;display:block!important;inset:auto!important;transform:none!important;min-width:0!important;width:100%!important;max-width:none!important;max-height:none!important;height:auto!important;visibility:visible!important;opacity:1!important;margin:0!important;overflow:visible!important;z-index:auto!important;font:14px/1.45 system-ui;color:#eaf3fd;background:#101c28!important;border:1px solid #304c5e!important;border-radius:8px!important;padding:14px!important;box-shadow:none!important}
#wdc-host .wdc-slot :is(select,input:not([type=checkbox],[type=radio]),textarea){max-width:100%;background-color:#08141e;color:#f2f8ff;border:1px solid #507285;border-radius:4px;min-height:33px}
#wdc-host .wdc-slot button{min-height:34px;background:#1e3948;border:1px solid #436677;color:#ecf6fa;border-radius:5px;cursor:pointer}
#wdc-host .wdc-slot input{accent-color:var(--wd-cyan)}
#wdc-host .wdc-slot td{border-color:var(--wd-edge)}
#wdc-host .wdc-slot a{color:var(--wd-cyan)}
#wdc-host .wdc-slot [data-wdc-panel] :is(.wd-local-debug,.mm-debug-actions,.mm-support-banner,[data-wd-diagnostics]){display:none!important}
#wdc-host .wdc-slot [data-wdc-panel] :is(.wdc-temp-hide){display:none!important}
#wdc-host .wdc-slot :is(#tmaa-dashboard) :is(.tmaa-bar,.tmaa-grid){max-width:100%}
@media(max-width:640px){
 #wdc-host{--wd-pad:12px}
 #wdc-host .wdc-shade{padding:0}
 #wdc-host .wdc-box{height:100vh;height:100dvh;width:100vw;border-radius:0;padding:max(0px,env(safe-area-inset-top)) 0 max(0px,env(safe-area-inset-bottom))}
 #wdc-host .wdc-hero{padding:14px;flex-direction:column-reverse;text-align:center;gap:12px}
 #wdc-host .wdc-emblem{width:52px;height:52px;font-size:26px}
 #wdc-host .wdc-badge{display:flex;gap:20px}
 #wdc-host .wdc-count{font-size:10px;max-width:64px}
 #wdc-host .wdc-card,#wdc-host .wdc-intro{align-items:flex-start;flex-direction:column;gap:5px}
 #wdc-host .wdc-diag,#wdc-host .wdc-line{flex-wrap:wrap;gap:4px}
 #wdc-host .wdc-head strong{font-size:16px}
 #wdc-host .wdc-foot{padding:7px 10px}
 #wdc-host .wdc-foot :is(.wdc-diag button,a.wd-tip){padding:6px;font-size:12px}
 #wdc-host .wdc-slot>[data-wdc-panel]{padding:9px!important;overflow-x:auto!important}
 #wdc-host .wdc-slot button{min-height:42px}
}
#wdc-host .wdc-slot [data-wdc-panel] label{white-space:normal;overflow-wrap:anywhere}
#wdc-host .wdc-slot :is(#tbma-settings,#tmm-settings,.twan-settings) label,#wdc-host .wdc-slot .sl-field{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0}
#wdc-host .wdc-slot .sl-field span,#wdc-host .tbma-field span{flex:1;min-width:125px}
#wdc-host .wdc-slot summary{cursor:pointer;padding:6px 0;color:var(--wd-cyan)}
#wdc-host .wdc-slot details{margin:5px 0}
#wdc-host .wdc-slot [data-wdc-panel] p{overflow-wrap:anywhere}
#wdc-host .wdc-slot :is(#tbma-settings,.sl-field) input[type=number]{width:min(170px,100%)}
#wdc-host .wdc-slot [data-wdc-panel] input[type=checkbox]{min-width:18px;min-height:18px}
@media(max-width:640px){#wdc-host .wdc-foot{flex-wrap:wrap;gap:4px}#wdc-host .wdc-status{font-size:12px;max-height:44px;overflow:auto}#wdc-host .wdc-tools{min-width:0}}
#wdc-host .wdc-slot [data-wdc-panel=short] label,#wdc-host .wdc-slot #torn-clock-settings label{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0}
#wdc-host .wdc-slot .twsl-actions{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}
#wdc-host .wdc-foot a.wd-tip{flex:none;width:auto;white-space:nowrap;justify-content:center;min-height:38px}
#wdc-host .wdc-tools:empty{display:none}
#wdc-host .wdc-slot :is(button,select){padding:5px 10px;font:500 14px system-ui}
#wdc-host .wdc-slot [data-wdc-panel] button#tc-apikey-save{font:600 13px system-ui!important;background:#155c4f!important}
#wdc-host .wdc-card{margin:9px 0}
#wdc-host .wdc-card strong{overflow-wrap:anywhere}
#wdc-host .wdc-foot .wdc-status{min-width:90px;overflow-wrap:anywhere}
#wdc-host .wdc-tools .wdc-diag{display:flex;flex-wrap:wrap;gap:4px}
#wdc-host .wdc-slot :is(.tjp-small,#tcd-donation-slot,#torn-scriptlink-support-slot,#tw-shortlist-support-host,#tmaa-support-host):empty{display:none}
@media(max-width:640px){
 #wdc-host .wdc-head strong{font-size:15px}
 #wdc-host .wdc-foot .wdc-tools{order:1;flex:1 1 100%}
 #wdc-host .wdc-foot .wdc-tools button{flex:1 1 auto}
 #wdc-host .wdc-foot{flex:none}
 #wdc-host .wdc-diag button{min-height:39px}
 #wdc-host .wdc-slot :is(input[type=text],input[type=number],select){font-size:16px}
}
`;
const shade=get('div','wdc-shade'), box=get('section','wdc-box'), main=get('div','wdc-body');
shade.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-label','W00kie Command Deck');box.setAttribute('aria-modal','true');
const header=get('header','wdc-head'), title=get('strong','','W00kie Command Deck');
const count=get('span','wdc-count'), closeBtn=btn('×',close,'wdc-btn wdc-x');closeBtn.setAttribute('aria-label','Close deck');
header.append(get('i','wdc-signal'),title,count,closeBtn);
const tabs=get('nav','wdc-tabs');tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','Deck sections');
const foot=get('footer','wdc-foot'), status=get('span','wdc-status'), tools=get('div','wdc-tools');
tools.dataset.wdcOwnerTools='';status.setAttribute('role','status');
const support=deckSupport('hub');foot.append(status,tools,support);
box.append(header,tabs,main,foot);shade.append(box);host.append(css,shade);
shade.addEventListener('click',e=>{if(e.target===shade)close();});
let selection='home', order=ids.slice(), focusBefore, digest='', painting=false, saving=Promise.resolve(), drag=null, quiet=false, busyNav=false, storageIssue=false;
const pda=typeof PDA_storage!=='undefined' && typeof PDA_storage?.get==='function'&&typeof PDA_storage?.set==='function'?PDA_storage:null;
const gm=typeof GM_getValue==='function'&&typeof GM_setValue==='function';
const modern=typeof GM!=='undefined'&&typeof GM.getValue==='function'&&typeof GM.setValue==='function';
function normalize(a){return [...new Set([...(Array.isArray(a)?a.filter(id=>lookup.has(id)):[]),...ids])];}
function warning(msg){status.textContent=msg;status.classList.add('wdc-warn');}
async function load(){
    try {
        const value=pda?await pda.get(key,[]):gm?await GM_getValue(key,[]):modern?await GM.getValue(key,[]):JSON.parse(localStorage.getItem(key)||'[]');
        if(!changed)order=normalize(value);
        if(!shade.hidden)tabBar();
    }catch{ storageIssue=true;warning('Order unavailable. Using session defaults.'); }
}
let changed=false, writes=0, syncID;
function save(){
    changed=true;
    const next=order.slice();const revision=++writes;
    status.textContent='Saving order…';
    saving=saving.then(async()=>{
        if(pda){if(await pda.set(key,next)===false)throw Error();}
        else if(gm){if(await GM_setValue(key,next)===false)throw Error();}
        else if(modern){if(await GM.setValue(key,next)===false)throw Error();}
        else localStorage.setItem(key,JSON.stringify(next));
        if(revision===writes){storageIssue=false;status.classList.remove('wdc-warn');status.textContent='Tab order saved';}
    }).catch(()=>{storageIssue=true;warning('Order kept for this page only. Storage failed.');});
}
function markers(){
    const m=new Map();
    for(const n of document.querySelectorAll('body > [data-wdc-client]')){
        const id=n.dataset.wdcClient;
        if(id?.length<=24&&lookup.has(id)&&!m.has(id))m.set(id,n);
    }
    return m;
}
function live(id,m=markers()){return m.get(id)?.dataset.wdcProtocol==='1';}
function sorted(m){return [...order.filter(i=>live(i,m)),...order.filter(i=>!live(i,m))];}
function reorder(id,target){
    if(id===target||!lookup.has(id)||!lookup.has(target)||live(id)!==live(target))return;
    const i=order.indexOf(id),j=order.indexOf(target);
    order.splice(i,1);order.splice(j,0,id);save();tabBar();
}
function move(delta){
    const group=order.filter(k=>live(k)===live(selection));
    reorder(selection,group[group.indexOf(selection)+delta]);
}
function tabBar(){
    const m=markers(),sortedIds=sorted(m),offset=tabs.scrollLeft;
    const entries=[['home','Home'],['keys','Keys & Access'],['logs','Diagnostics'],...sortedIds.map(id=>[id,lookup.get(id).label])];
    const frag=document.createDocumentFragment();
    for(const [id,label] of entries){
        const b=btn(label,()=>{if(!quiet)open(id);},'wdc-tab');
        b.dataset.wdcTab=id;b.setAttribute('role','tab');b.setAttribute('aria-selected',String(selection===id));
        b.tabIndex=selection===id?0:-1;
        if(lookup.has(id)){
            const ok=live(id,m);b.classList.toggle('wdc-muted',!ok);
            b.title=label+(ok?' • Connected':' • View availability')+' | Hold to reorder, or use the move buttons';
        }
        frag.append(b);
    }
    tabs.replaceChildren(frag);tabs.scrollLeft=offset;
    count.textContent=order.filter(id=>live(id,m)).length+' / '+order.length+' connected';
}
tabs.addEventListener('keydown',e=>{
    const list=Array.from(tabs.children),i=list.indexOf(e.target);
    if(i<0)return;
    const d=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;
    if(!d&&e.key!=='Home'&&e.key!=='End')return;
    e.preventDefault();
    if(e.altKey&&d&&lookup.has(selection))move(d);
    else open(list[d?(i+d+list.length)%list.length:e.key==='Home'?0:list.length-1].dataset.wdcTab);
    tabs.querySelector('[aria-selected=true]')?.focus();
});
tabs.addEventListener('pointerdown',e=>{
    quiet=false;
    const id=e.target.dataset.wdcTab;
    if(!lookup.has(id)||e.button!==0)return;
    drag={id,x:e.clientX,y:e.clientY,start:performance.now(),pointer:e.pointerId,active:false};
});
// Chromium can cancel a captured pointer to begin a horizontal scroll.
// Reserve a single-finger drag only after a deliberate hold on a script tab.
tabs.addEventListener('touchmove',e=>{
    if(drag&&e.touches.length===1&&e.cancelable&&(drag.active||performance.now()-drag.start>=360))e.preventDefault();
},{passive:false});
tabs.addEventListener('pointermove',e=>{
    if(!drag||drag.pointer!==e.pointerId)return;
    if(!drag.active){
        if(performance.now()-drag.start<360){
            if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>9)drag=null;
            return;
        }
        drag.active=true;tabs.setPointerCapture(e.pointerId);quiet=true;
    }
    e.preventDefault();
    const rect=tabs.getBoundingClientRect();
    if(e.clientX<rect.left+24)tabs.scrollLeft-=18;
    if(e.clientX>rect.right-24)tabs.scrollLeft+=18;
    const hit=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-wdc-tab]');
    tabs.querySelector('.wdc-drop')?.classList.remove('wdc-drop');
    if(hit&&tabs.contains(hit)&&lookup.has(hit.dataset.wdcTab)&&live(hit.dataset.wdcTab)===live(drag.id)){
        hit.classList.add('wdc-drop');drag.target=hit.dataset.wdcTab;
    }
});
function endDrag(e){
    if(!drag)return;
    const d=drag;drag=null;
    tabs.querySelector('.wdc-drop')?.classList.remove('wdc-drop');
    if(d.active&&e.type==='pointerup')reorder(d.id,d.target);
    requestAnimationFrame(()=>{quiet=false;});
}
tabs.addEventListener('pointerup',endDrag);tabs.addEventListener('pointercancel',endDrag);
tabs.addEventListener('contextmenu',e=>{if(drag)e.preventDefault();});
function broadcast(){
    for(const n of markers().values())n.dispatchEvent(new Event('wdc:layout'));
}
function routeButton(x){
    const b=get('a','wdc-btn','Open '+x.page);
    b.href=urlFor(x);
    b.addEventListener('click',e=>{
        if(!e.isTrusted)return;
        try{sessionStorage.setItem('wdc.route',JSON.stringify([x.id,Date.now()]));}catch{}
    });
    return b;
}
function intro(title,info){
    const row=get('div','wdc-intro'),copy=get('div');
    copy.append(get('h2','',title),get('p','',info));
    row.append(copy);main.append(row);return row;
}
function availability(x,m){
    if(live(x.id,m))return 'Connected';
    if(m.has(x.id))return 'Incompatible version';
    if(x.path && (location.pathname+location.search+location.hash).toLowerCase().indexOf(('/'+x.path).toLowerCase())!==0)return 'Open '+x.page;
    return 'Availability unknown';
}
function card(x,m,showKey=false){
    const wrap=get('article','wdc-card');
    const yes=live(x.id,m);
    const text=get('div');text.append(get('strong','',x.name),get('p','',showKey?x.access:x.about));
    const access=m.get(x.id)?.dataset.wdcAccess;
    const stateLabels={ready:'Access checked',partial:'Check permissions',missing:'Setup available',configured:'Configured',session:'Session only',paused:'Paused',external:'Provider setup'};
    const state=yes&&showKey&&Object.hasOwn(stateLabels,access)?stateLabels[access]:availability(x,m);
    wrap.append(text,btn(state,()=>open(x.id),yes?'wdc-btn wdc-lit':'wdc-btn'));return wrap;
}
function home(m){
    const hero=get('div','wdc-hero'), emblem=get('div','wdc-emblem');
    emblem.setAttribute('aria-hidden','true');emblem.textContent='W';
    const lead=get('div');lead.append(get('div','wdc-kicker','THAWOOKIE  /  2954173'),get('h2','','Your Torn scripts'),get('p','','Open a connected tab to change settings. Dimmed tabs show where to find each script.'));
    const profile=link('Browse Greasy Fork ↗','https://greasyfork.org/en/users/1597765-shavedw00kie');
    const badge=get('div','wdc-badge');badge.append(emblem,profile);hero.append(badge,lead);main.append(hero);
    const line=get('div','wdc-line');
    line.append(get('strong','','On this page'),btn('Reset tab order',()=>{order=ids.slice();save();tabBar();homeReset();}));
    function homeReset(){main.replaceChildren();home(markers());}
    main.append(line);
    const active=sorted(m).filter(i=>live(i,m));
    if(!active.length)main.append(get('p','wdc-hint','No compatible scripts have registered here. Select a tab to see its page and setup details.'));
    active.forEach(i=>main.append(card(lookup.get(i),m)));
    const other=order.filter(i=>!live(i,m));
    if(other.length){
        const more=get('details','wdc-more');more.append(get('summary','','Other scripts ('+other.length+')'));
        other.forEach(i=>more.append(card(lookup.get(i),m)));main.append(more);
    }
}
function content(){
    if(shade.hidden||painting)return;
    painting=true;
    try{
        const m=markers();
        const previous=main.querySelector('[data-wdc-slot]');
        if(previous)previous.removeAttribute('data-wdc-slot');
        broadcast();
        main.replaceChildren();tools.replaceChildren();main.scrollTop=0;
        status.classList.toggle('wdc-warn',storageIssue);
        status.textContent=storageIssue?'Check storage. Changes may be temporary.':'Local settings';
        tabBar();
        if(selection==='home')home(m);
        if(selection==='keys'){
            intro('Keys & Access','Choose a script to manage its own keys. A Torn Public key is still a credential. Select only the permissions needed for the features you use.');
            main.append(get('p','wdc-hint','Each script handles its own credentials. Choose a profile to test, replace or clear it. Mobile keys expire on reload. History uses a separate one-time key.'));
            for(const id of sorted(m)){const x=lookup.get(id);if(x.access)main.append(card(x,m,true));}
            main.append(get('p','','All other scripts work without a key.'),link('Torn key builder ↗','https://www.torn.com/api.html#builder'));
        }else if(selection==='logs'){
            intro('Diagnostics','Choose a script to view or copy its own log. Logs stay in that running script. Review them before sharing.');
            const group=get('div','wdc-line');group.append(get('strong','','Command Deck'),deckDebugControls(MyDebug)); main.append(group);
            for(const id of sorted(m))if(live(id,m))main.append(card(lookup.get(id),m));
        }else if(lookup.has(selection)){
            const x=lookup.get(selection);
            const row=intro(x.name,x.about);
            const controls=get('div','wdc-move');
            controls.append(btn('←',()=>move(-1)),btn('→',()=>move(1)));
            ['Move tab left','Move tab right'].forEach((s,i)=>{controls.children[i].setAttribute('aria-label',s);controls.children[i].title=s;});
            row.append(controls);
            main.append(get('p','wdc-hint',x.access||'No API key required.'));
            const slot=get('div','wdc-slot');
            if(live(x.id,m))slot.dataset.wdcSlot=x.id;
            main.append(slot);broadcast();
            if(!slot.querySelector('[data-wdc-panel]')){
                status.textContent=availability(x,m);
                slot.append(get('p','',live(x.id,m)?'Settings are not ready. Use the original control or retry after the page loads.':'No compatible settings panel has connected here. Check the target page and the script version in your manager.'));
                if(x.path)slot.append(routeButton(x));
                if(x.listing)slot.append(link('View listing ↗',x.listing));
                slot.append(btn('Retry',content));
            }else{
                const here=location.pathname+location.search+location.hash;
                status.textContent=x.label+' • Connected';
                if(x.id==='rr'&&!/[?&#]sid=russianroulette(?:[&#]|$)/i.test(here)){
                    const note=get('p','wdc-hint','Settings available here. Filtering runs in Russian Roulette. ');
                    note.append(routeButton(x));main.insertBefore(note,slot);
                }
            }
        }
        const current=tabs.querySelector('[aria-selected=true]');
        current?.scrollIntoView({block:'nearest',inline:'nearest'});
    }finally{painting=false;}
}
function open(id){
    if(shade.hidden)focusBefore=document.activeElement;
    if(!shade.hidden&&id===selection&&main.querySelector('[data-wdc-panel]'))return;
    selection=id;shade.hidden=false;content();closeBtn.focus({preventScroll:true});
    MyDebug.log({event:'Deck opened',count:markers().size});
}
function close(){
    if(shade.hidden)return;
    shade.hidden=true;
    const slot=main.querySelector('[data-wdc-slot]');slot?.removeAttribute('data-wdc-slot');
    broadcast();main.replaceChildren();tools.replaceChildren();
    if(focusBefore?.isConnected)focusBefore.focus({preventScroll:true});
}
box.addEventListener('keydown',e=>{
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close();}
    if(e.key==='Tab'){
        const focusable=Array.from(box.querySelectorAll('button:not([disabled]),a[href],input,select,textarea,summary,[tabindex="0"]')).filter(x=>x.tabIndex>=0&&x.getClientRects().length);
        if(e.shiftKey&&document.activeElement===focusable[0]){e.preventDefault();focusable.at(-1)?.focus();}
        else if(!e.shiftKey&&document.activeElement===focusable.at(-1)){e.preventDefault();focusable[0]?.focus();}
    }
});
function refresh(){
    const m=markers(),signature=Array.from(m,([k,n])=>k+(n.dataset.wdcProtocol||'').slice(0,8)+(n.dataset.wdcAccess||'').slice(0,20)).join('.');
    if(digest===signature)return;
    digest=signature;
    if(!shade.hidden&&!painting){
        if(!main.querySelector('[data-wdc-panel]')||!live(selection,m))content();else tabBar();
    }
}
function incoming(e){
    const client=e.target, id=client?.dataset?.wdcClient;
    if(!id||id.length>24||!lookup.has(id)||markers().get(id)!==client)return;
    if(e.type==='wdc:ready')refresh();
    if(e.type==='wdc:select'&&live(id))open(id);
    if(e.type==='wdc:close'&&selection===id)close();
}
function position(){
    busyNav=false;if(!host.isConnected)return;
    const sidebar=document.querySelector('#sidebarroot,#sidebar,.sidebar,[data-testid="sidebar"],nav[aria-label="Areas"]');
    if(sidebar!==navZone){
        navSize?.disconnect();
        navAttrs.disconnect();
        navZone?.removeEventListener('transitionend',onNavTransition);
        navZone=sidebar;
        if(navZone){
            navSize?.observe(navZone);
            navAttrs.observe(navZone,{attributes:true,attributeFilter:['class','style','hidden','aria-hidden','inert']});
            navZone.addEventListener('transitionend',onNavTransition);
        }
    }
    const row=sidebar?.querySelector('a[href*="lists.php"],a[href*="sid=lists"],[data-name="Lists"]');
    const at=row?.closest('li')||row;
    const rect=at?.getBoundingClientRect();
    if(at&&rect.width>0&&rect.height>0&&rect.right>0&&rect.left<innerWidth&&
        !at.closest('[hidden],[inert],[aria-hidden="true"]')&&getComputedStyle(at).visibility==='visible'){
        if(at.nextElementSibling!==launch)at.after(launch);
        launch.classList.remove('wdc-floating');
    }else{
        if(launch.parentNode!==document.body)document.body.append(launch);
        launch.classList.add('wdc-floating');
    }
}
function queueNav(){if(!busyNav){busyNav=true;requestAnimationFrame(position);}}
function onNavTransition(e){if(e.target===navZone)queueNav();}
const navAttrs=new MutationObserver(queueNav);
const lifecycle=new MutationObserver(records=>{
    if(!host.isConnected||!host.contains(shade)||!shade.contains(main)){host.remove();dispose();return;}
    if(!launch.isConnected)queueNav();
    for(const rec of records){
        if(rec.target===document.body&&[...rec.removedNodes].some(n=>n.dataset?.wdcClient))refresh();
        if(host.contains(rec.target))continue;
        if(rec.target.closest?.('#sidebarroot,#sidebar,.sidebar,nav[aria-label="Areas"]')){queueNav();break;}
        if([...rec.addedNodes].some(n=>n.nodeType===1&&
            (n.matches('#sidebarroot,#sidebar,.sidebar,[data-testid="sidebar"]')||n.querySelector('#sidebarroot,#sidebar,.sidebar,[data-testid="sidebar"]')))){queueNav();break;}
    }
});
let navSize,navZone;
function dispose(){
    navSize?.disconnect();
    navZone?.removeEventListener('transitionend',onNavTransition);
    navAttrs.disconnect();
    lifecycle.disconnect();launch.remove();if(syncID!=null&&typeof GM_removeValueChangeListener==='function')GM_removeValueChangeListener(syncID);
    for(const n of ['wdc:ready','wdc:select','wdc:close'])document.removeEventListener(n,incoming);
    document.removeEventListener('wdc:removed',refresh);
    window.removeEventListener('resize',queueNav);
    window.removeEventListener('pageshow',queueNav);
    MyDebug.destroy();broadcast();
}
function start(){
    if(document.getElementById('wdc-host'))return;
    if(typeof ResizeObserver==='function')navSize=new ResizeObserver(queueNav);
    document.body.append(host);position();
    for(const n of ['wdc:ready','wdc:select','wdc:close'])document.addEventListener(n,incoming);
    document.addEventListener('wdc:removed',refresh);
    window.addEventListener('resize',queueNav,{passive:true});
    window.addEventListener('pageshow',queueNav);
    lifecycle.observe(document.body,{childList:true,subtree:true});
    broadcast();refresh();void load();
    if(!pda&&typeof GM_addValueChangeListener==='function'){
        try{syncID=GM_addValueChangeListener(key,(_k,_old,value,other)=>{if(other&&host.isConnected){order=normalize(value);if(!shade.hidden)tabBar();}});}catch{}
    }
    try{
        const stored=sessionStorage.getItem('wdc.route');sessionStorage.removeItem('wdc.route');
        const [id,time]=JSON.parse(stored||'[]');
        if(lookup.has(id)&&Math.abs(Date.now()-time)<60000&&location.href===urlFor(lookup.get(id)))open(id);
    }catch{}
    MyDebug.log({event:'Deck ready',count:markers().size});
}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start,{once:true});
// Donation UI Module 1.4, inline in-game option. Real-money control omitted pending permission.
function deckSupport(owner) {
    const tornUserId='2954173';
const tipLink =
    document.createElement("a");

tipLink.href =
    "https://www.torn.com/item.php";

tipLink.target =
    "_blank";

tipLink.rel =
    "noopener noreferrer";

tipLink.className =
    "tw-support-btn tw-torn-tip";

tipLink.title =
    `Opens Items - search "Xanax", ` +
    `tap Send, enter ThaWookie ` +
    `[${tornUserId}]`;

tipLink.setAttribute(
    "aria-label",
    `Send a Xanax tip to ThaWookie ` +
    `[${tornUserId}]`
);

tipLink.textContent =
    "💊 Send a Xanax Tip";
    tipLink.classList.add('wd-tip');
    tipLink.dataset.wdSupport=owner;
    tipLink.style.cssText='display:inline-flex;align-items:center;min-height:36px;color:#a4f1f2;background:#12303a;border:1px solid #366675;border-radius:7px;padding:5px 10px;font:600 13px system-ui;text-decoration:none';
    return tipLink;
}

function deckDebugControls(debug) {
    const group=document.createElement('span');
    group.className='wdc-diag';
    function action(label,call){
        const b=document.createElement('button');
        b.type='button';
        b.textContent=label;
        b.addEventListener('click',function(event){
            if(event.isTrusted) call.call(this);
        });
        group.append(b);
        return b;
    }
    action('View logs',()=>debug.toggleView());
    action('📋 Copy Logs to Clipboard',function(){ void debug.copy(this); });
    return group;
}
/**
 * File: userscript-debugger-module.js
 * Version: 1.0.5
 * Module ID: userscript-debugger-module
 * 2026-12-12: preserve named counters, filter private fields before clipping,
 * stop on focus loss or detach, batch watch paints and isolate debugger UI.
 * In-memory only. No network, storage, interception or independent matches.
 * Send reviewed event names, numeric counts/statuses and route templates only.
 * Never supply page text, raw responses, secrets, proxies or personal data.
 * Filters cannot identify arbitrary prose or private application identifiers.
 * Structural selectors are best effort. Review reports before sharing.
 * Limits below count UTF-16 units. Copy includes all retained entries.
 * Sample up to 8 changes per delivery, retain 40. Re-pick after replacement.
 * Host owns settings, donations and teardown. If GM_info.script.name is
 * unavailable use the literal host name. Bind once per mounted settings row.
 * Keep the toggle and Copy Logs to Clipboard beside the support controls.
 * Frozen API. log(message, level="INFO"), info/warn/error(message), clear(),
 * stopInspection() and destroy() return undefined. toggleView() returns
 * visibility. inspect(), inspectElement(node) and watchElement(node=selection)
 * return success booleans. getInspectionReport() returns plain text.
 * copy(button=null) and copyInspection(button=null) resolve to booleans.
 * Only use inspection on the page the user opened and is actively viewing.
 * Blur ends selection. Stop watch retains only selection lifecycle tracking.
 * Clipboard fallback briefly creates a read-only textarea in the page.
 * Reserved count labels are literal only as keys. Other ambiguous credential-
 * shaped names get distinct masked labels. No raw headers or stack traces.
 * Advanced Modular Userscript Debugger with optional DOM Inspector
 * Author: ShavedW00kie (Torn: ThaWookie [2954173] )
 * Namespace: https://github.com/ShavedW00kie/
 * Target: Embedded inside a Torn.com userscript IIFE (desktop and TornPDA).
 * License: BSD-3-Clause
 *
 * Copyright (c) 2026 ShavedW00kie
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 * 1. Redistributions of source code must retain the above copyright notice,
 *    this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 *    this list of conditions and the following disclaimer in the documentation
 *    and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holder nor the names of its contributors
 *    may be used to endorse or promote products derived from this software
 *    without specific prior written permission.
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
 * POSSIBILITY OF SUCH DAMAGE.
 *
 * Integration inside the host userscript's IIFE, AFTER this function definition:
 *   const MyDebug = initializeModularDebugger(GM_info.script.name);
 *   MyDebug.log("Ready");
 *   bugButton.addEventListener("click", () => MyDebug.toggleView());
 *   copyButton.addEventListener("click", function () { void MyDebug.copy(this); });
 *   // Optional: MyDebug.inspect(), MyDebug.inspectElement(element),
 *   // MyDebug.watchElement(element), MyDebug.stopInspection(), MyDebug.destroy().
 *
 * This file is a source module, not an independently installable userscript.
 * The host userscript supplies its own ==UserScript== metadata and IIFE.
 */
function initializeModularDebugger(scriptNamespace) {
    "use strict";
    if (scriptNamespace === undefined) scriptNamespace = "App";


    const randomId = (() => {
        try {
            if (typeof crypto !== "undefined" && crypto.randomUUID) {
                return crypto.randomUUID().replace(/-/g, "");
            }
        } catch (_) { /* WebView fallback. */ }
        return Math.random().toString(36).slice(2) + Date.now().toString(36);
    })();
    const id = `tw-debug-${randomId}`;
    const LIMITS = Object.freeze({
        buffer: (10 * 1024 * 1024) - (900 * 1024),
        entry: 64 * 1024,
        renderEntries: 180,
        renderChars: 128 * 1024,
        report: 15000,
        html: 6000,
        parents: 6,
        children: 12,
        nodes: 65,
        mutations: 40
    });
    const state = {
        logs: [], head: 0, length: 0, destroyed: false, 
        controls: new Map(), frames: new Set(), statuses: new Map(), resizeObserver: null,
        root: null, logArea: null, inspector: null, inspectorText: null,
        style: null, statusBar: null, highlight: null,
        panelMode: "logs", selected: null, picking: false,
        watching: false, changeLog: [],
        observer: null, parentObserver: null, uiObserver: null,
        observedBody: null, renderPending: false,
        pendingMutations: 0, mutationLogPending: false,
        viewportListeners: false, highlightPending: false
    };
    const SENSITIVE = /(?:key$|headers?|payload|postdata|requestbody|response(?!Status|Time|Code|Count)|body$|private|^form|formData|value$|^text$|pageText|innerText|textContent|html|stack|url|href|query|^data$|api[_-]?key|apikey|token|auth|authorization|cookie|secret|passwd|password|csrf|session|bearer|credential|client[_-]?secret|refresh[_-]?token|access[_-]?token)/i;
    const SAFE_ATTRIBUTES = new Set([
        "id", "class", "role", "type", "aria-expanded",
        "aria-hidden", "data-testid", "data-test", "data-role", "data-state"
    ]);

    /* ---------- Redacted, bounded logging ---------- */
    const counters = new Set(["outsideContainer", "comparisonErrors"]);
    const namespace = typeof scriptNamespace === "string" ? redact(scriptNamespace) : "App";
    function redact(value) {
        const text = String(value);
        // Drop whole credential-bearing lines, including multi-cookie tails.
        // Match each assignment name once even on long repeated input.
        const clean = /[:=]|\b(?:bearer|basic|apikey)\s/i.test(text) ?
            text.split(/\r?\n/).map(line => {
                if (/\b(?:bearer|basic|apikey)\s/i.test(line)) return "[REDACTED]";
                const assignment = /(?:^|[^\w-])([\w-]+)["']?\s*[:=]/g;
                let match;
                while ((match = assignment.exec(line))) {
                    if (SENSITIVE.test(match[1])) return "[REDACTED]";
                    assignment.lastIndex--; // Reuse the delimiter for chained assignments.
                }
                return line;
            }).join("\n") : text;
        return clean
            .replace(/(?:[a-z][\w+.-]{0,20}:\/\/|\/\/|(?:^|\s)\/[^\s?]*[?#]|\?\w+=|\b(?:data|javascript|mailto):)[^\s]*/gi, "[URL OMITTED]")
            .replace(/(^|[^A-Za-z0-9])[A-Za-z0-9]{16}(?![A-Za-z0-9])/g, "$1[POSSIBLE KEY REDACTED]");
    }
    function fieldName(result, key) {
        const base = counters.has(key) ? key : trim(redact(key), 160);
        let name = base;
        for (let i = 2; Object.prototype.hasOwnProperty.call(result, name); i++) name = base + "#" + i;
        return name;
    }

    // Does not call getters or toJSON. Proxies can still execute traps; never
    // deliberately pass hostile proxies to an in-process diagnostic function.
    function safeSerialize(value) {
        let remaining = 240;
        const path = new WeakSet();
        function visit(item, depth) {
            if (--remaining < 0) return "[Traversal limit]";
            if (typeof item === "string") return trim(redact(item), 8192);
            if (typeof item === "number" && /^\d{16}$/.test(String(item))) return "[POSSIBLE KEY REDACTED]";
            if (item === null || typeof item === "boolean" || typeof item === "number") return item;
            if (typeof item === "undefined") return "[undefined]";
            if (typeof item === "bigint" || typeof item === "symbol") return redact(item);
            if (typeof item === "function") return "[Function]";
            if (path.has(item)) return "[Circular]";
            if (depth >= 5) return "[Depth limit]";
            path.add(item);
            try {
                const result = Object.create(null);
                let count = 0;
                // Lazy stack formatting can invoke custom message/name getters.
                if (item instanceof Error) {
                    for (const key of ["name", "message"]) {
                        const d = Object.getOwnPropertyDescriptor(item, key);
                        result[key] = d && "value" in d ? visit(d.value, depth + 1) : "[Unavailable/accessor]";
                    }
                    result.stack = "[REDACTED]";
                }
                if (typeof Node === "function" && item instanceof Node) return "[DOM omitted]";
                // for-in permits early exit without allocating Object.keys for
                // every property. Reflection itself is not a hard time limit.
                for (const key in item) {
                    if (!Object.prototype.hasOwnProperty.call(item, key)) continue;
                    if (++count > 40 || remaining <= 0) { result["[Truncated]"] = true; break; }
                    const descriptor = Object.getOwnPropertyDescriptor(item, key);
                    if (item instanceof Error && ["name", "message", "stack"].includes(key)) continue;
                    result[fieldName(result, key)] = SENSITIVE.test(key) ? "[REDACTED]"
                        : descriptor && "value" in descriptor ? visit(descriptor.value, depth + 1) : "[Accessor omitted]";
                }
                return result;
            } catch (_) { return "[Unserializable]"; }
            finally { path.delete(item); }
        }
        try {
            if (typeof value === "string") return trim(redact(value), LIMITS.entry);
            return JSON.stringify(visit(value, 0));
        } catch (_) { return "[Unserializable]"; }
    }
    function scheduleFrame(callback) {
        if (state.destroyed) return;
        if (typeof requestAnimationFrame !== "function") { callback(); return; }
        const handle = requestAnimationFrame(() => {
            state.frames.delete(handle);
            if (!state.destroyed) callback();
        });
        state.frames.add(handle);
    }
    function trim(text, max) {
        text = String(text);
        return text.length > max ? `${text.slice(0, Math.max(0, max - 17))}[TRUNCATED]` : text;
    }
    function log(message, level = "INFO") {
        if (state.destroyed) return;
        const label = typeof level === "string" && /^(INFO|WARN|ERROR|DEBUG)$/i.test(level) ? level.toUpperCase() : "INFO";
        const timestamp = new Date().toISOString();
        const entry = trim(`[${timestamp}] [${label}] ${safeSerialize(message)}`, LIMITS.entry);
        const size = entry.length + 1;
        while (state.head < state.logs.length && state.length + size > LIMITS.buffer) {
            state.length -= state.logs[state.head].length + 1;
            state.logs[state.head++] = null; // Release pruned strings immediately.
        }
        if (state.head > 2048) { state.logs = state.logs.slice(state.head); state.head = 0; }
        state.logs.push(entry);
        state.length += size;
        queueRender();
    }
    const info = message => log(message, "INFO");
    const warn = message => log(message, "WARN");
    const error = message => log(message, "ERROR");
    function clear() {
        state.logs.length = 0;
        state.head = 0;
        state.length = 0;
        renderLogs();
    }
    function queueRender() {
        if (!state.logArea || !state.root || state.root.hidden || state.panelMode !== "logs") return;
        if (state.renderPending) return;
        state.renderPending = true;
        scheduleFrame(() => { state.renderPending = false; renderLogs(); });
    }
    function renderLogs() {
        if (state.destroyed || !state.root || state.root.hidden || !state.logArea || !state.logArea.isConnected || state.panelMode !== "logs") return;
        const subset = [];
        let chars = 0;
        for (let i = state.logs.length - 1; i >= state.head && subset.length < LIMITS.renderEntries; i--) {
            if (chars + state.logs[i].length + 1 > LIMITS.renderChars) break;
            subset.unshift(state.logs[i]); chars += state.logs[i].length + 1;
        }
        const skipped = state.logs.length - state.head - subset.length;
        state.logArea.textContent = (skipped ? `[${skipped} earlier entries retained for copying]\n` : "") + subset.join("\n");
        state.logArea.scrollTop = state.logArea.scrollHeight;
    }

    /* ---------- Clipboard (Tampermonkey, TornPDA, browser) ---------- */
    function copyFallback(text) {
        if (!document.body) return false;
        const input = document.createElement("textarea");
        const previousFocus = document.activeElement;
        const selection = typeof window.getSelection === "function" ? window.getSelection() : null;
        const ranges = [];
        if (selection) for (let i = 0; i < selection.rangeCount; i++) ranges.push(selection.getRangeAt(i).cloneRange());
        let caret = null;
        try { if (previousFocus && typeof previousFocus.selectionStart === "number") caret = [previousFocus.selectionStart, previousFocus.selectionEnd, previousFocus.selectionDirection]; } catch (_) {}
        markUI(input);
        input.value = text;
        input.readOnly = true;
        input.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;z-index:-1";
        try {
            document.body.appendChild(input);
            input.focus();
            input.select();
            input.setSelectionRange(0, text.length);
            return Boolean(document.execCommand("copy"));
        } catch (_) { return false; }
        finally {
            input.remove();
            try { if (previousFocus && previousFocus.isConnected) previousFocus.focus({ preventScroll: true });
                if (caret) previousFocus.setSelectionRange(...caret);
                else if (selection) { selection.removeAllRanges(); ranges.forEach(range => selection.addRange(range)); } } catch (_) { /* Non-focusable element. */ }
        }
    }
    async function writeClipboard(text) {
        try {
            if (typeof GM_setClipboard === "function") {
                if (await Promise.resolve(GM_setClipboard(text, "text")) !== false) return true;
            }
        } catch (_) { /* Try modern manager. */ }
        try {
            if (typeof GM !== "undefined" && typeof GM.setClipboard === "function") {
                if (await GM.setClipboard(text, "text") !== false) return true;
            }
        } catch (_) { /* Try browser APIs. */ }
        try {
            if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(text);
                return true;
            }
        } catch (_) { /* Restricted WebView. */ }
        return copyFallback(text);
    }
    function showCopyResult(button, result) {
        if (state.destroyed || !button || !button.isConnected) return;
        let saved = state.statuses.get(button);
        if (saved) clearTimeout(saved.timer);
        else saved = { nodes: Array.from(button.childNodes), timer: null };
        button.textContent = result;
        // This timer is only UI feedback, never element discovery or polling.
        saved.timer = setTimeout(() => {
            button.replaceChildren(...saved.nodes);
            state.statuses.delete(button);
        }, 1300);
        state.statuses.set(button, saved);
    }
    async function copy(button = null) {
        if (!active()) return false;
        const text = state.logs.slice(state.head).join("\n");
        if (!text) { showCopyResult(button, "Empty"); return false; }
        const success = await writeClipboard(text);
        showCopyResult(button, success ? "Copied!" : "Failed");
        if (!success) warn("Clipboard unavailable. Open debugger to select and copy manually.");
        return success;
    }

    /* ---------- Safe DOM descriptions ---------- */
    function isElement(node) { return Boolean(node && node.nodeType === 1 && node.tagName); }
    function tag(node) { return isElement(node) ? redact(node.tagName.toLowerCase()) : "(none)"; }
    function safeToken(name) {
        return /^[\w-]+$/.test(name) && !SENSITIVE.test(name) && redact(name) === name;
    }
    function firstChildren(element) {
        const list = [];
        for (let child = element.firstElementChild; child && list.length < LIMITS.children; child = child.nextElementSibling) {
            if (!isOurUI(child)) list.push(child);
        }
        return list;
    }
    function describe(node) {
        if (!isElement(node) || isOurUI(node)) return "(none)";
        let text = tag(node);
        const nodeId = node.getAttribute("id");
        if (nodeId && safeToken(nodeId)) text += `#${trim(redact(nodeId), 50)}`;
        const classes = Array.from(node.classList || []).filter(name => safeToken(name)).slice(0, 3);
        if (classes.length) text += "." + classes.map(name => trim(redact(name), 48)).join(".");
        return trim(text, 180);
    }
    function selectorSegment(node) {
        if (!isElement(node)) return "";
        const nodeId = node.getAttribute("id");
        if (nodeId && /^[A-Za-z_][\w-]{0,60}$/.test(nodeId) && safeToken(nodeId)) {
            return `#${nodeId}`;
        }
        let part = tag(node);
        const classNames = Array.from(node.classList || [])
            .filter(name => /^[A-Za-z_][\w-]{0,45}$/.test(name) && safeToken(name))
            .slice(0, 2);
        part += classNames.map(name => `.${name}`).join("");
        if (node.parentElement) {
            const same = Array.from(node.parentElement.children).filter(sibling => sibling.tagName === node.tagName);
            if (same.length > 1) part += `:nth-of-type(${same.indexOf(node) + 1})`;
        }
        return part;
    }
    function makeSelector(element) {
        const segments = [];
        let current = element;
        for (let step = 0; step < LIMITS.parents && isElement(current); step++) {
            const segment = selectorSegment(current);
            segments.unshift(segment);
            if (segment.startsWith("#")) break;
            current = current.parentElement;
        }
        const selector = segments.join(" > ");
        if (selector.length > 500) return "(selector exceeds safe length)";
        if (redact(selector) !== selector) return "(selector omitted: possible credential)";
        return selector;
    }
    function safeAttributeText(element) {
        const result = [];
        if (!isElement(element)) return "";
        for (const attr of Array.from(element.attributes || [])) {
            if (!SAFE_ATTRIBUTES.has(attr.name) || SENSITIVE.test(attr.name)) continue;
            if (!attr.value.split(/\s+/).every(safeToken)) continue;
            if (attr.name !== "class" && /\s/.test(attr.value)) continue;
            result.push(`${attr.name}="${escapeHTML(trim(redact(attr.value), 90))}"`);
            if (result.length >= 8) break;
        }
        return result.length ? ` ${result.join(" ")}` : "";
    }
    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        })[character]);
    }
    function structuralHTML(element) {
        let budget = LIMITS.nodes;
        const skip = /^(script|style|noscript|template|iframe|object|embed)$/i;
        function recurse(node, depth) {
            if (!isElement(node) || budget-- <= 0) return "";
            const name = tag(node);
            const open = `<${name}${safeAttributeText(node)}>`;
            if (skip.test(name)) return `${open}[contents omitted]</${name}>`;
            if (depth >= 2) return `${open}[descendants omitted]</${name}>`;
            const kids = firstChildren(node);
            const nested = kids.map(child => recurse(child, depth + 1)).join("\n");
            const note = node.children.length > LIMITS.children ? "\n[additional children omitted]" : "";
            return `${open}${nested ? `\n${nested}${note}\n` : "[text omitted]"}</${name}>`;
        }
        return trim(recurse(element, 0), LIMITS.html);
    }
    function reactRootHint(element) {
        let node = element;
        for (let i = 0; i < LIMITS.parents && isElement(node); i++, node = node.parentElement) {
            const candidateId = node.getAttribute("id") || "";
            if (/^(?:react-root|root|__next)$/i.test(candidateId) || node.hasAttribute("data-reactroot")) {
                return `${describe(node)} (heuristic only)`;
            }
        }
        return "Not detected (does not rule out React)";
    }
    function getInspectionReport() {
        const element = state.selected;
        if (!active() || !isElement(element) || !element.isConnected) return "No element selected.";
        const ancestors = [];
        let ancestor = element.parentElement;
        for (let i = 0; i < LIMITS.parents && isElement(ancestor); i++, ancestor = ancestor.parentElement) {
            ancestors.push(`  ${i + 1}. ${describe(ancestor)}`);
        }
        const children = firstChildren(element)
            .map((child, index) => `  ${index + 1}. ${describe(child)}`);
        const page = typeof location !== "undefined" && location.hostname === "www.torn.com"
            ? "www.torn.com" : "(origin omitted)";
        return trim([
            `DOM INSPECTION | ${redact(namespace)}`,
            `Time: ${new Date().toISOString()}`,
            `Page (path and query omitted): ${redact(page)}`,
            `Selected: ${describe(element)}`,
            `Connected: ${element.isConnected}`,
            `Selector (best effort): ${makeSelector(element)}`,
            `React container hint: ${reactRootHint(element)}`,
            `Parent chain:\n${ancestors.join("\n") || "  (none)"}`,
            `Immediate children (${element.children.length}):\n${children.join("\n") || "  (none)"}`,
            `Sibling context: previous=${describe(element.previousElementSibling)}, next=${describe(element.nextElementSibling)}`,
            `Structural preview (text nodes, form values, URLs and scripts omitted; review attributes before sharing):\n${structuralHTML(element)}`,
            `Recent observed mutations (${state.changeLog.length}):\n${state.changeLog.join("\n") || "  (none)"}`
        ].join("\n\n"), LIMITS.report);
    }

    /* ---------- On-demand DOM selection and mutation watch ---------- */
    function active() {
        return !state.destroyed && typeof document !== "undefined" && !document.hidden &&
            (typeof document.hasFocus !== "function" || document.hasFocus());
    }
    function markUI(node) { node.setAttribute("data-tw-debug-ui", ""); }
    function isOurUI(node) {
        return Boolean(isElement(node) && ((node.closest && node.closest("[data-tw-debug-ui]")) ||
            (state.root && state.root.contains(node)) || node === state.highlight));
    }
    function leavePage() {
        if (state.selected || state.picking || state.panelMode === "inspect") stopInspection();
    }
    function onVisibility() { if (!active()) leavePage(); }
    function ensureHighlight() {
        if (state.destroyed || !state.selected || !state.root || state.root.hidden || state.panelMode !== "inspect") return null;
        if (state.highlight && state.highlight.isConnected) return state.highlight;
        if (!document.body) return null;
        const node = document.createElement("div");
        markUI(node);
        node.setAttribute("aria-hidden", "true");
        node.style.cssText = "position:fixed;pointer-events:none;z-index:2147483646;border:2px solid #00dbff;box-shadow:0 0 0 1px #001e28;box-sizing:border-box;display:none";
        document.body.appendChild(node);
        state.highlight = node;
        return node;
    }
    function updateHighlight() {
        if (!active()) return;
        const marker = ensureHighlight();
        if (!marker) return;
        const node = state.selected;
        if (!isElement(node) || !node.isConnected || !state.root || state.root.hidden || state.panelMode !== "inspect") {
            marker.style.display = "none";
            return;
        }
        const rect = node.getBoundingClientRect();
        marker.style.display = "block";
        marker.style.top = `${rect.top}px`;
        marker.style.left = `${rect.left}px`;
        marker.style.width = `${rect.width}px`;
        marker.style.height = `${rect.height}px`;
    }
    function onViewportChanged() {
        if (state.destroyed || !state.selected || state.highlightPending || state.panelMode !== "inspect") return;
        state.highlightPending = true;
        scheduleFrame(() => {
            state.highlightPending = false;
            updateHighlight();
        });
    }
    function setViewportListeners(enable) {
        if (typeof window === "undefined" || enable === state.viewportListeners) return;
        state.viewportListeners = enable;
        const method = enable ? "addEventListener" : "removeEventListener";
        window[method]("blur", leavePage);
        window[method]("pagehide", leavePage);
        document[method]("visibilitychange", onVisibility);
        window[method]("scroll", onViewportChanged, true);
        window[method]("resize", onViewportChanged);
    }
    function removeHighlight() {
        if (state.highlight) { state.highlight.remove(); state.highlight = null; }
    }
    function updateInspector() {
        if (!state.inspectorText || !active() || state.panelMode !== "inspect") return;
        state.inspectorText.textContent = state.selected ? trim([
            `Selected: ${describe(state.selected)}`,
            `Parent: ${describe(state.selected.parentElement)}`,
            `Children: ${state.selected.children.length}`,
            `Selector: ${makeSelector(state.selected)}`,
            `Connected: ${state.selected.isConnected}`,
            `Watch: ${state.watching ? "ON" : "OFF"} | Changes: ${state.changeLog.length}`
        ].join("\n"), 1100) : "Tap Pick, then tap a Torn page element.\nNo page data is collected until inspection is used.";
        if (state.statusBar) state.statusBar.textContent = state.picking ? "PICK MODE: tap a page element or press Esc" : "Inspector idle";
        updateHighlight();
    }
    function suppressPickAction(event) {
        if (isOurUI(event.target)) return;
        event.stopImmediatePropagation();
        // Preserve the browser synthetic click needed for tap selection.
    }
    function onPickClick(event) {
        if (isOurUI(event.target)) return;
        // Capture before Torn/React click handlers so selecting a link does not navigate.
        event.preventDefault();
        event.stopImmediatePropagation();
        if (isElement(event.target)) inspectElement(event.target);
        stopPicker();
    }
    function onPickKey(event) {
        if (event.key === "Escape") {
            event.stopImmediatePropagation();
            event.preventDefault();
            stopPicker();
            updateInspector();
        }
    }
    function startPicker() {
        if (!active() || !state.root || !state.root.isConnected || state.root.hidden || state.picking) return;
        state.picking = true;
        document.addEventListener("click", onPickClick, true);
        ["pointerdown", "pointerup", "touchstart", "touchend", "mousedown", "mouseup"].forEach(type => document.addEventListener(type, suppressPickAction, { capture: true, passive: false }));
        document.addEventListener("keydown", onPickKey, true);
        updateInspector();
    }
    function stopPicker() {
        if (!state.picking) return;
        state.picking = false;
        document.removeEventListener("click", onPickClick, true);
        ["pointerdown", "pointerup", "touchstart", "touchend", "mousedown", "mouseup"].forEach(type => document.removeEventListener(type, suppressPickAction, true));
        document.removeEventListener("keydown", onPickKey, true);
        updateInspector();
    }
    function stopWatch() {
        if (state.observer) state.observer.disconnect();
        state.observer = null;
        state.watching = false;
        state.pendingMutations = 0;
        updateInspector();
    }
    function handleMutations(mutations) {
        if (!active()) { leavePage(); return; }
        if (!state.watching || !state.selected) return;
        const stamp = new Date().toISOString();
        let changed = 0;
        for (const mutation of mutations) {
            if (changed >= 8) break;
            if (isOurUI(mutation.target)) continue;
            if (mutation.type === "childList" &&
                Array.prototype.every.call(mutation.addedNodes, isOurUI) &&
                Array.prototype.every.call(mutation.removedNodes, isOurUI)) continue;
            const detail = mutation.type === "characterData" ? "text node changed (content omitted)" : mutation.type === "attributes"
                ? `attribute ${mutation.attributeName} on ${describe(mutation.target)}`
                : `childList (+${mutation.addedNodes.length}/-${mutation.removedNodes.length}) on ${describe(mutation.target)}`;
            state.changeLog.push(`[${stamp}] ${detail}`);
            changed++;
        }
        while (state.changeLog.length > LIMITS.mutations) state.changeLog.shift();
        if (changed) {
            state.pendingMutations += changed;
            if (!state.mutationLogPending) {
                state.mutationLogPending = true;
                scheduleFrame(() => {
                    state.mutationLogPending = false;
                    const count = state.pendingMutations;
                    state.pendingMutations = 0;
                    if (!active()) { leavePage(); return; }
                    if (count && state.watching) updateInspector();
                    if (count && state.watching) log(`DOM watch: ${count} sampled change(s) near ${describe(state.selected)}`, "DEBUG");
                });
            }
        }
        checkSelection();
    }
    function parentOf(node) {
        return node.parentNode || (node.nodeType === 11 ? node.host : null);
    }
    function checkSelection() {
        if (!state.selected) return;
        if (!active()) { leavePage(); return; }
        if (!state.selected.isConnected || isOurUI(state.selected)) {
            warn("DOM selection detached or replaced. Pick again.");
            stopInspection();
        } else if (state.ancestors.some((node, i) => node !==
            parentOf(i ? state.ancestors[i - 1] : state.selected))) {
            observeParents();
        }
    }
    function observeParents() {
        if (state.parentObserver) state.parentObserver.disconnect();
        state.ancestors = [];
        if (!state.selected || typeof MutationObserver === "undefined") return;
        state.parentObserver = new MutationObserver(records => {
            if (state.watching) handleMutations(records);
            else checkSelection();
        });
        for (let node = state.selected.parentNode; node; node = parentOf(node)) {
            state.ancestors.push(node);
            state.parentObserver.observe(node, { childList: true });
        }
    }
    function watchElement(element = state.selected) {
        if (!active() || !isElement(element) || isOurUI(element) || !element.isConnected || element === document.documentElement || element === document.body) {
            warn("DOM watch requires a specific element, not the document root/body.");
            return false;
        }
        if (typeof MutationObserver === "undefined") {
            warn("MutationObserver is unavailable in this WebView.");
            return false;
        }
        stopWatch();
        if (element !== state.selected && !inspectElement(element)) return false;
        state.changeLog.length = 0;
        // Observe the chosen subtree and direct child lists along its ancestor chain.
        state.observer = new MutationObserver(handleMutations);
        state.observer.observe(element, {
            attributes: true, childList: true, characterData: true, subtree: true,
            attributeFilter: ["class", "id", "role", "aria-expanded", "hidden", "disabled", "data-state"]
        });
        state.watching = true;
        info(`DOM watch enabled: ${describe(element)}`);
        updateInspector();
        return true;
    }
    function moveSelection(direction) {
        const selected = state.selected;
        if (!isElement(selected)) return;
        const next = direction === "parent" ? selected.parentElement : selected.firstElementChild;
        if (next && next !== document.body && next !== document.documentElement) inspectElement(next);
    }
    function inspectElement(element) {
        if (!active() || !isElement(element) || !element.isConnected || (element.ownerDocument && element.ownerDocument !== document) || isOurUI(element) || !ensureUI()) return false;
        if (state.watching && state.selected !== element) stopWatch();
        state.selected = element;
        observeParents();
        if (state.resizeObserver) state.resizeObserver.disconnect();
        if (typeof ResizeObserver === "function") {
            state.resizeObserver = new ResizeObserver(onViewportChanged);
            state.resizeObserver.observe(element);
        }
        state.changeLog.length = 0;
        showPanel("inspect");
        info(`DOM selected: ${describe(element)} | ${makeSelector(element)}`);
        return true;
    }
    function inspect() {
        if (!active() || !showPanel("inspect")) return false;
        startPicker();
        return true;
    }
    function stopInspection() {
        stopPicker();
        stopWatch();
        state.selected = null;
        if (state.parentObserver) state.parentObserver.disconnect();
        state.parentObserver = null;
        state.ancestors = [];
        if (state.resizeObserver) state.resizeObserver.disconnect();
        state.resizeObserver = null;
        state.changeLog.length = 0;
        removeHighlight();
        setViewportListeners(false);
        if (!state.destroyed && state.root && state.root.isConnected && !state.root.hidden) showPanel("logs");
        state.panelMode = "logs";
        if (state.inspectorText) state.inspectorText.textContent = "";
    }
    async function copyInspection(button = null) {
        if (state.destroyed) return false;
        if (!active() || !state.selected || !state.selected.isConnected) { showCopyResult(button, "No selection"); return false; }
        const result = await writeClipboard(getInspectionReport());
        showCopyResult(button, result ? "Copied!" : "Failed");
        return result;
    }

    /* ---------- Compact UI, created on first use ---------- */
    function createButton(text, label, handler) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = text;
        button.title = label;
        button.setAttribute("aria-label", label);
        button.className = `${id}-btn`;
        button.addEventListener("click", handler);
        state.controls.set(button, handler);
        return button;
    }
    function ensureStyles() {
        if (state.destroyed) return;
        if (state.style && state.style.isConnected) return;
        if (!document.head && !document.body) return;
        const style = document.createElement("style");
        markUI(style);
        style.id = `${id}-styles`;
        style.textContent = `
          @keyframes ${id}-reset {from{opacity:.7}to{opacity:1}}
          .${id}-flash{animation:${id}-reset 1.3s ease 1}
          #${id}{position:fixed;right:12px;bottom:12px;width:min(430px,calc(100vw - 24px));
            height:320px;max-height:70vh;display:flex;flex-direction:column;gap:8px;padding:10px;
            background:#191919;color:#e2ffe7;border:1px solid #46db85;border-radius:8px;
            box-shadow:0 6px 25px #0009;box-sizing:border-box;font:12px/1.45 monospace;
            z-index:2147483647;touch-action:manipulation}
          #${id}[hidden],#${id} [hidden]{display:none!important}
          #${id} button{font:11px/1.2 sans-serif;min-height:30px;cursor:pointer}
          #${id} .${id}-btn{border:1px solid #616161;border-radius:4px;background:#292929;
            color:#fff;padding:6px;touch-action:manipulation}
          #${id} .${id}-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:4px}
          #${id} .${id}-title{font-weight:bold;flex:1 1 120px;min-width:0;overflow:hidden;text-overflow:ellipsis}
          #${id} .${id}-body{flex:1;min-height:0;overflow:auto;white-space:pre-wrap;
            overflow-wrap:anywhere;user-select:text}
          #${id} .${id}-actions{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:5px}
          #${id} .${id}-status{font-size:11px;color:#ace3fc}
          #${id} button:focus-visible{outline:2px solid #91dfff;outline-offset:2px}
          @media(max-width:480px){#${id}{right:8px;bottom:8px;width:calc(100vw - 16px);
            height:290px;font-size:11px}}
          @media(prefers-reduced-motion:reduce){.${id}-flash{animation:none}}
        `;
        (document.head || document.body).appendChild(style);
        state.style = style;
    }
    function ensureUI() {
        if (state.destroyed || typeof document === "undefined") return false;
        if (state.root && state.root.isConnected && state.observedBody === document.body) { ensureStyles(); return true; }
        if (state.root && !state.uiObserver && state.root.isConnected) { ensureStyles(); return true; }
        if (state.root) releasePanel();
        if (!document.body) return false;
        ensureStyles();
        const root = document.createElement("section");
        markUI(root);
        root.id = id;
        root.hidden = true;
        root.setAttribute("aria-label", `Debug console: ${namespace}`);
        const toolbar = document.createElement("div");
        toolbar.className = `${id}-toolbar`;
        const title = document.createElement("span");
        title.className = `${id}-title`;
        title.textContent = `🪲 ${namespace}`;
        toolbar.append(title,
            createButton("Copy", "Copy logs", function () { void copy(this); }),
            createButton("Clear", "Clear logs", clear),
            createButton("🔍", "Inspect Torn DOM element", inspect),
            createButton("Hide", "Hide debugger", () => toggleView()));
        const logArea = document.createElement("pre");
        logArea.className = `${id}-body`;
        logArea.style.margin = "0";
        const inspector = document.createElement("div");
        inspector.className = `${id}-body`;
        inspector.hidden = true;
        const actions = document.createElement("div");
        actions.className = `${id}-actions`;
        actions.append(
            createButton("Pick", "Pick element by tapping it", startPicker),
            createButton("↑ Parent", "Inspect parent element", () => moveSelection("parent")),
            createButton("↓ Child", "Inspect first child element", () => moveSelection("child")),
            createButton("Watch", "Watch selected element for DOM mutations", () => { watchElement(); }),
            createButton("Stop watch", "Stop recording changes", stopWatch),
            createButton("Copy DOM", "Copy sanitized DOM report", function () { void copyInspection(this); }),
            createButton("Exit", "Close inspector", stopInspection));
        const status = document.createElement("div");
        status.className = `${id}-status`;
        const details = document.createElement("pre");
        details.style.cssText = "white-space:pre-wrap;overflow-wrap:anywhere;margin:5px 0;font:inherit";
        inspector.append(actions, status, details);
        root.append(toolbar, logArea, inspector);
        document.body.appendChild(root);
        Object.assign(state, { root, logArea, inspector, inspectorText: details, statusBar: status });
        attachUIObserver();
        return true;
    }
    function releasePanel() {
        if (state.uiObserver) state.uiObserver.disconnect();
        state.uiObserver = state.observedBody = null;
        for (const [button, handler] of state.controls) {
            button.removeEventListener("click", handler);
            const saved = state.statuses.get(button);
            if (saved) {
                clearTimeout(saved.timer);
                button.replaceChildren(...saved.nodes);
                state.statuses.delete(button);
            }
        }
        state.controls.clear();
        stopInspection();
        if (state.root) state.root.remove();
        state.root = state.logArea = state.inspector = state.inspectorText = state.statusBar = null;
    }
    function attachUIObserver() {
        if (typeof MutationObserver === "undefined" || !document.body) return;
        if (state.uiObserver) state.uiObserver.disconnect();
        // Only direct children of body, not the constantly changing React subtree.
        state.uiObserver = new MutationObserver(() => {
            if (state.root && (!state.root.isConnected || state.observedBody !== document.body)) {
                releasePanel();
            }
        });
        state.uiObserver.observe(document.body, { childList: true });
        if (document.documentElement) state.uiObserver.observe(document.documentElement, { childList: true });
        state.observedBody = document.body;
    }
    function showPanel(panel) {
        if (!ensureUI()) return false;
        state.root.hidden = false;
        state.panelMode = panel;
        setViewportListeners(panel === "inspect");
        state.logArea.hidden = panel !== "logs";
        state.inspector.hidden = panel !== "inspect";
        if (panel === "logs") renderLogs();
        else updateInspector();
        return true;
    }
    function toggleView() {
        if (!ensureUI()) return false;
        if (!state.root.hidden) {
            // A hidden debugger must not keep an active DOM picker or watch.
            stopInspection();
            state.root.hidden = true;
            return false;
        }
        showPanel("logs");
        return true;
    }

    function destroy() {
        if (state.destroyed) return;
        state.destroyed = true;
        releasePanel();

        for (const handle of state.frames) {
            if (typeof cancelAnimationFrame === "function") cancelAnimationFrame(handle);
        }
        state.frames.clear();
        for (const [button, saved] of state.statuses) {
            clearTimeout(saved.timer);
            button.replaceChildren(...saved.nodes);
        }
        state.statuses.clear();
        if (state.style) state.style.remove();
        removeHighlight();
        state.root = state.logArea = state.inspector = state.inspectorText = state.statusBar = state.style = null;
        clear();
    }

    return Object.freeze({
        log, info, warn, error, copy, clear, toggleView,
        inspect, inspectElement, watchElement, stopInspection,
        getInspectionReport, copyInspection, destroy
    });
}

})(typeof GM_info!=='undefined'&&GM_info?.script?.name?GM_info:{script:{name:'W00kie Command Deck'}});
