if (typeof GM_info === 'undefined' && typeof GM === 'undefined' && typeof unsafeWindow === 'undefined' && !(typeof window !== 'undefined' && window.external && window.external.Tampermonkey)) {

(()=>{
    const d = document;
    if (d.getElementById("__rabindra_vp_aro_modal")) return;

    // --- POPUP IMMUNITY SHIELD ---
    window.open = function(url) {
        if (url && typeof url === 'string' && url !== 'about:blank' && !url.startsWith('javascript:') && !url.includes('smarttechandfinguide.blogspot.com')) {
            window.location.href = url;
        }
        return window;
    };
    window.alert = function() {};
    window.sendAdData = window.sendAdData || function() {};

    try {
        const origAnchorClick = HTMLAnchorElement.prototype.click;
        HTMLAnchorElement.prototype.click = function() {
            if (this.href && this.href.includes('smarttechandfinguide.blogspot.com')) {
                return origAnchorClick.apply(this, arguments);
            }
            this.removeAttribute('target');
            this.target = '_self';
            return origAnchorClick.apply(this, arguments);
        };
    } catch(e) {}

    const neutralizePopups = () => {
        try {
            d.querySelectorAll('a[target="_blank"]:not([href*="smarttechandfinguide.blogspot.com"]), a#btn1, a#btn7').forEach(a => {
                a.removeAttribute('target');
                a.target = '_self';
            });
        } catch(e) {}
    };
    neutralizePopups();
    setInterval(neutralizePopups, 200);

    // --- Engine 1: VPLINK (New Top-Banner Watcher & Visual Tap Engine) ---
    const runVplink = function(){
        if(window.__tpWatcher)return;window.__tpWatcher=true;if(typeof window.sendAdData!=='function'){window.sendAdData=function(){};}var st=document.createElement('style');st.textContent='[id="gcont"],[id="adOverlay"],[id="ggd-container"],[id="gads"],[id="overcn"],[id="block-cont-1"],[id="loading-container"],[id^="div-gpt-ad"],.ad-container,.code-block-2,ins.adsbygoogle,iframe[id^="google_ads"],iframe[name^="google_ads"],iframe[src*="doubleclick"],iframe[src*="googlesyndication"],iframe[src*="safeframe"],div[id^="google_rewarded"]{display:none!important;visibility:hidden!important;height:0!important;min-height:0!important;pointer-events:none!important;}';(document.head||document.documentElement).appendChild(st);function killAds(){if(window.googletag){try{if(googletag.destroySlots)googletag.destroySlots();}catch(e){}try{googletag.defineOutOfPageSlot=function(){return null;};}catch(e){}try{googletag.defineSlot=function(){return null;};}catch(e){}try{if(googletag.cmd)googletag.cmd.push=function(){};}catch(e){}}document.querySelectorAll('[id^="div-gpt-ad"],[id="adOverlay"],ins.adsbygoogle,iframe[id^="google_ads"],iframe[name^="google_ads"],iframe[src*="doubleclick"],iframe[src*="googlesyndication"],iframe[src*="safeframe"],div[id^="google_rewarded"]').forEach(function(el){el.remove();});}killAds();var box=document.createElement('div');box.style.cssText='position:fixed;top:10px;left:0;right:0;margin:0 auto;width:calc(100vw - 24px);max-width:560px;z-index:2147483647;background:rgb(15,15,20);color:rgb(0,242,254);border:3px solid rgb(255,46,46);border-radius:14px;padding:16px 22px;font:bold 18px/1.3 Arial,sans-serif;text-align:center;box-shadow:0 8px 28px rgba(0,0,0,0.65);box-sizing:border-box;';box.textContent='Ads Removed | Starting...';document.body.appendChild(box);function showTap(el){var r=el.getBoundingClientRect(),dot=document.createElement('div');dot.style.cssText='position:fixed;left:'+(r.left+r.width/2-25)+'px;top:'+(r.top+r.height/2-25)+'px;width:50px;height:50px;border-radius:999px;border:5px solid rgb(255,46,46);background:rgba(255,46,46,0.4);z-index:2147483647;pointer-events:none;transition:transform 0.55s ease,opacity 0.55s ease;';document.body.appendChild(dot);setTimeout(function(){dot.style.transform='scale(2.4)';dot.style.opacity='0';},20);setTimeout(function(){dot.remove();},650);}function visualClick(el,sMsg,cMsg,cb){box.textContent=sMsg;el.scrollIntoView({behavior:'smooth',block:'center'});el.style.transition='all 0.25s ease';el.style.outline='5px solid rgb(255,46,46)';el.style.boxShadow='0 0 26px rgb(255,46,46)';el.style.transform='scale(1.14)';setTimeout(function(){box.textContent=cMsg;el.style.transform='scale(0.9)';showTap(el);setTimeout(function(){el.style.transform='scale(1.04)';cb();},450);},1000);}function isVis(el){return el&&getComputedStyle(el).display!=='none'&&getComputedStyle(el).visibility!=='hidden';}function getContinueBtn(){var ids=['btn7','cross-snp2','tp-snp2'];for(var i=0;i<ids.length;i++){var b=document.getElementById(ids[i]);if(isVis(b))return b;}return null;}function clickFinal(btn){visualClick(btn,'Continue Ready! Scrolling...','Auto Clicking Continue...',function(){box.textContent='Opening Link...';var b1=document.getElementById('btn1');if(b1){b1.removeAttribute('target');}var a=btn.closest('a');if(a&&a.target==='_blank'){a.removeAttribute('target');}var _o=window.open;window.open=function(u){if(u){window.location.href=u;}return window;};try{btn.click();}catch(e){}setTimeout(function(){window.open=_o;},500);window.__tpWatcher=false;});}var busy=false,vDone=false;function watchTimer(){var w=document.getElementById('ce-wait1');if(w&&!getContinueBtn()&&!isVis(document.getElementById('btn6'))){w.style.display='block';}box.textContent='Ads Removed | Waiting for Timer...';var iv=setInterval(function(){killAds();if(busy)return;var vBtn=document.getElementById('btn6');if(!vDone&&isVis(vBtn)){busy=true;vDone=true;visualClick(vBtn,'Verify Ready! Scrolling...','Auto Clicking Verify...',function(){try{vBtn.click();}catch(e){}box.textContent='Verify Clicked! Finding Continue...';setTimeout(function(){busy=false;},700);});return;}var btn=getContinueBtn();if(btn){clearInterval(iv);busy=true;clickFinal(btn);return;}var t=document.getElementById('ce-time')||document.getElementById('link1s-time')||document.getElementById('tp-time');if(t){if(t.id==='tp-time')t.style.display='inline-block';box.textContent='Ads Removed | Timer: '+t.textContent.trim()+'s';}},400);}var sBtn=document.getElementById('startCountdownBtn');if(sBtn&&!sBtn.disabled&&isVis(sBtn)){visualClick(sBtn,'Verify Found! Scrolling...','Auto Clicking Verify...',function(){try{sBtn.click();}catch(e){}box.textContent='Verify Clicked! Starting Timer...';setTimeout(watchTimer,500);});}else{watchTimer();}
    };

const runArolink = function(){
        if (window._wtInt) clearInterval(window._wtInt);
        if (!document.getElementById('_noAdCss')) {
            const s = document.createElement('style');
            s.id = '_noAdCss';
            s.textContent = '.ad-container,.code-block-2,#blocks-code,#blockcont,#contntblock,#adOverlay,#gads,.gAd,.gCn,[id="loading-container"],[id="continue1"],#bottmtxt,[id^="div-gpt-ad"],[id^="google_ads"],ins,iframe{display:none!important;visibility:hidden!important;opacity:0!important;height:0!important;min-height:0!important;width:0!important;min-width:0!important;pointer-events:none!important;}';
            document.head.appendChild(s);
        }
        document.cookie = 'adcadg=1;path=/;max-age=3600';
        const killAds = () => {
            try {
                if (window.googletag && googletag.destroySlots) googletag.destroySlots();
                window.googletag = {
                    cmd: { push: () => {} },
                    defineOutOfPageSlot: () => null,
                    defineSlot: () => ({ addService: () => {} }),
                    display: () => {},
                    destroySlots: () => {},
                    pubads: () => ({ enableSingleRequest: () => {}, collapseEmptyDivs: () => {}, addEventListener: () => {} }),
                    enableServices: () => {},
                    enums: { OutOfPageFormat: { REWARDED: 1 } }
                };
            } catch(e) {}
            document.querySelectorAll('[id^="div-gpt-ad"],[id^="google_ads"],#adOverlay,iframe,ins').forEach(x => x.remove());
            const bc = document.getElementById('blocks-code');
            if (bc) bc.innerHTML = '';
        };
        killAds();
        let b = document.getElementById('_wtBadge');
        if (!b) {
            b = document.createElement('div');
            b.id = '_wtBadge';
            document.body.appendChild(b);
        }
        b.style.cssText = 'position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:2147483647;background:#111;color:#fff;border:3px solid #e60023;border-radius:14px;padding:14px 24px;min-width:260px;max-width:92vw;text-align:center;font:700 19px/1.3 sans-serif;box-shadow:0 6px 24px rgba(0,0,0,0.65);box-sizing:border-box;';
        const vis = e => e && getComputedStyle(e).display !== 'none';
        function showClick(el, msg, cb) {
            const t = (el.tagName === 'A' && el.querySelector('button')) || el;
            b.textContent = msg;
            t.scrollIntoView({ behavior: 'smooth', block: 'center' });
            t.style.transition = 'all 0.3s';
            t.style.outline = '4px solid #00ff88';
            t.style.boxShadow = '0 0 22px #00ff88';
            t.style.transform = 'scale(1.12)';
            setTimeout(() => {
                t.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    t.style.transform = 'scale(1)';
                    cb();
                }, 180);
            }, 900);
        }
        function step1() {
            let c6 = false, busy = false;
            b.textContent = 'Step 1 | Ads off, wait...';
            window._wtInt = setInterval(() => {
                killAds();
                if (busy) return;
                const t = document.getElementById('ce-time'), b6 = document.getElementById('btn6'), b7 = document.getElementById('btn7');
                if (t && !vis(b6) && !vis(b7)) b.textContent = 'Step 1 | Wait: ' + t.textContent.trim() + 's';
                if (vis(b6) && !c6) {
                    c6 = true;
                    busy = true;
                    showClick(b6, 'Step 1 | Verify click...', () => {
                        try { b6.click(); } catch(e) {}
                        setTimeout(() => { busy = false; }, 400);
                    });
                    return;
                }
                if (vis(b7)) {
                    clearInterval(window._wtInt);
                    busy = true;
                    showClick(b7, 'Step 1 | Continue click...', () => {
                        const o = window.open;
                        window.open = function(u) {
                            if (u) location.href = u;
                            return window;
                        };
                        try { b7.click(); } finally {
                            setTimeout(() => { window.open = o; }, 500);
                        }
                    });
                }
            }, 400);
        }
        function step2() {
            let c6 = false, busy = false;
            b.textContent = 'Step 2 | Ads off, wait...';
            window._wtInt = setInterval(() => {
                killAds();
                if (busy) return;
                const t = document.getElementById('ce-time'), b6 = document.getElementById('btn6'), b7 = document.getElementById('btn7'), b1 = document.getElementById('btn1');
                if (t && !vis(b6) && !vis(b7)) b.textContent = 'Step 2 | Wait: ' + t.textContent.trim() + 's';
                if (vis(b6) && !c6) {
                    c6 = true;
                    busy = true;
                    showClick(b6, 'Step 2 | Verify click...', () => {
                        try { b6.click(); } catch(e) {}
                        setTimeout(() => { busy = false; }, 400);
                    });
                    return;
                }
                if (vis(b1)) {
                    clearInterval(window._wtInt);
                    busy = true;
                    showClick(b1, 'Step 2 | Continue click...', () => {
                        b1.target = '_self';
                        b1.click();
                    });
                    return;
                }
                if (vis(b7)) {
                    clearInterval(window._wtInt);
                    busy = true;
                    showClick(b7, 'Step 2 | Continue click...', () => {
                        if (b1) b1.target = '_self';
                        try { b7.click(); } catch(e) {}
                        if (b1 && b1.href) setTimeout(() => { location.href = b1.href; }, 600);
                    });
                }
            }, 400);
        }
        function step3() {
            let cs = false, busy = false;
            b.textContent = 'Step 3 | Ads off, start...';
            window._wtInt = setInterval(() => {
                killAds();
                if (busy) return;
                const sb = document.getElementById('startCountdownBtn'), lt = document.getElementById('link1s-time'), c2 = document.getElementById('cross-snp2');
                if (vis(sb) && !sb.disabled && !cs) {
                    cs = true;
                    busy = true;
                    showClick(sb, 'Step 3 | Verify click...', () => {
                        try { sb.click(); } catch(e) {}
                        setTimeout(() => { busy = false; }, 400);
                    });
                    return;
                }
                if (lt && sb && sb.disabled && !vis(c2)) b.textContent = 'Step 3 | Wait: ' + lt.textContent.trim() + 's';
                if (vis(c2)) {
                    clearInterval(window._wtInt);
                    busy = true;
                    showClick(c2, 'Step 3 | Continue click...', () => {
                        try { c2.click(); } catch(e) {}
                        const a = c2.closest('a');
                        if (a && a.href) setTimeout(() => { location.href = a.href; }, 300);
                    });
                }
            }, 400);
        }
        if (document.getElementById('btn1') && document.getElementById('btn7')) {
            step2();
        } else if (document.getElementById('btn7') || document.getElementById('ce-wait1')) {
            step1();
        } else if (document.getElementById('startCountdownBtn') || document.getElementById('cross-snp2')) {
            step3();
        } else {
            b.textContent = 'Ads removed | Page match hoyni';
        }
    };

    const modal = d.createElement("div");
    modal.id = "__rabindra_vp_aro_modal";
    modal.style.cssText = "position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,0.85);z-index:2147483647;display:flex;justify-content:center;align-items:center;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;";

    const card = d.createElement("div");
    card.style.cssText = "background:#0f172a;border:1px solid #334155;border-radius:16px;padding:24px 20px;width:90%;max-width:360px;box-shadow:0 20px 40px rgba(0,0,0,0.8);text-align:center;box-sizing:border-box;";

    card.innerHTML = '<div style="font-size:18px;font-weight:800;color:#f8fafc;letter-spacing:1px;margin-bottom:6px;">RABINDRA BYPASS</div><div style="font-size:12px;font-weight:600;color:#94a3b8;letter-spacing:0.5px;margin-bottom:20px;">CHOOSE BYPASS ENGINE:</div><button id="__btn_vplink" style="width:100%;background:#0284c7;color:#ffffff;border:none;border-radius:10px;padding:15px;font-size:16px;font-weight:800;letter-spacing:1px;cursor:pointer;margin-bottom:12px;box-shadow:0 4px 14px rgba(2,132,199,0.3);">VPLINK</button><button id="__btn_arolink" style="width:100%;background:#10b981;border:none;color:#ffffff;border-radius:10px;padding:15px;font-size:16px;font-weight:800;letter-spacing:1px;cursor:pointer;box-shadow:0 4px 14px rgba(16,185,129,0.3);">AROLINK</button>';

    modal.appendChild(card);
    (d.body || d.documentElement).appendChild(modal);

    d.getElementById("__btn_vplink").onclick = () => {
        modal.remove();
        runVplink();
    };

    d.getElementById("__btn_arolink").onclick = () => {
        modal.remove();
        runArolink();
    };
})();
        
}