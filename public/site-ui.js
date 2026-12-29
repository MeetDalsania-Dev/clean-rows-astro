(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const menu=$('#menu'),menuButton=$('.menu-toggle');
  const megaRoot = menu?.querySelector('[data-mega]');
  const megaTrigger = megaRoot?.querySelector('.nav-mega-trigger');
  const megaPanel = megaRoot?.querySelector('#lists-mega-panel');
  const desktopMq = matchMedia('(min-width: 801px)');
  let megaOpen = false, megaPinned = false, openTimer = 0, closeTimer = 0;

  function openMega({ pin = false } = {}) {
    if (!megaRoot || !megaTrigger || !megaPanel) return;
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
    megaPanel.hidden = false;
    megaTrigger.setAttribute('aria-expanded', 'true');
    megaOpen = true;
    if (pin) megaPinned = true;
  }

  function closeMega(returnFocus = false) {
    if (!megaRoot || !megaTrigger || !megaPanel) return;
    clearTimeout(openTimer);
    clearTimeout(closeTimer);
    megaPanel.hidden = true;
    megaTrigger.setAttribute('aria-expanded', 'false');
    megaOpen = false;
    megaPinned = false;
    if (returnFocus) megaTrigger.focus();
  }

  function closeMenu(){
    menu.classList.remove('open');
    menuButton.setAttribute('aria-expanded','false');
    menuButton.setAttribute('aria-label','Open navigation');
    menuButton.textContent = '☰';
    closeMega(false);
  }

  menuButton.addEventListener('click',()=>{
    const open=menu.classList.toggle('open');
    menuButton.setAttribute('aria-expanded',String(open));
    menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');
    menuButton.textContent = open ? '×' : '☰';
    if (!open) closeMega(false);
    else menu.querySelector('a, button')?.focus();
  });

  if (megaRoot && megaTrigger && megaPanel) {
    megaTrigger.addEventListener('click', () => {
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
      if (desktopMq.matches) {
        if (megaOpen && !megaPinned) { megaPinned = true; return; }
        if (megaOpen) closeMega(false);
        else openMega({ pin: true });
      } else {
        if (megaOpen) closeMega(false);
        else openMega({ pin: true });
      }
    });

    megaRoot.addEventListener('pointerenter', (e) => {
      if (!desktopMq.matches || e.pointerType === 'touch' || !matchMedia('(hover: hover)').matches) return;
      clearTimeout(closeTimer);
      if (!megaOpen) openTimer = setTimeout(() => openMega({ pin: false }), 120);
    });

    megaRoot.addEventListener('pointerleave', (e) => {
      if (!desktopMq.matches || e.pointerType === 'touch') return;
      clearTimeout(openTimer);
      if (megaOpen && !megaPinned) {
        closeTimer = setTimeout(() => closeMega(false), 180);
      }
    });

    megaRoot.addEventListener('focusout', (e) => {
      if (!desktopMq.matches || !megaOpen) return;
      if (e.relatedTarget && !megaRoot.contains(e.relatedTarget)) {
        closeMega(false);
      }
    });
  }

  document.addEventListener('pointerdown', (e) => {
    if (desktopMq.matches && megaOpen && megaRoot && !megaRoot.contains(e.target)) {
      closeMega(false);
    }
  });

  matchMedia('(max-width: 800px)').addEventListener('change',closeMenu);
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return;
    if(desktopMq.matches && megaOpen){
      const inside = !!(megaRoot && megaRoot.contains(document.activeElement));
      closeMega(inside);
    } else if(menu.classList.contains('open')){
      closeMenu();
      menuButton.focus();
    }
  });
  let framePending=false;
  function onScroll(){const max=document.documentElement.scrollHeight-innerHeight;const scale=max>0?scrollY/max:0;const contact=$('#contact')?.getBoundingClientRect();const isVis=!!contact&&scrollY>700&&contact.top>innerHeight*0.8;$('#reading-progress').style.transform=`scaleX(${scale})`;$('.mobile-cta')?.classList.toggle('visible',isVis);framePending=false;}
  addEventListener('scroll',()=>{if(!framePending){framePending=true;requestAnimationFrame(onScroll);}},{passive:true});requestAnimationFrame(onScroll);
})();

// Cookie popup and settings. crPrivacy (BaseLayout) holds the choice and knows the place:
// where the law asks for a yes first the popup asks, elsewhere it is a notice.
(() => {
  const banner = document.getElementById('cookie-banner');
  const privacy = window.crPrivacy;
  if (!banner || !privacy) return;
  let opener = null;
  const show = (name) => {
    banner.replaceChildren(document.getElementById(name).content.cloneNode(true));
    banner.classList.toggle('is-panel', name === 'cookie-panel');
    banner.hidden = false;
  };
  const ask = () => { if (privacy.choice()) banner.hidden = true; else show(privacy.askFirst() ? 'cookie-ask' : 'cookie-notice'); };
  const forgetCookies = () => {
    document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^(_ga|_clck|_clsk)/.test(n)).forEach((n) => {
      ['', '; Domain=.cleanrowsdata.com', `; Domain=${location.hostname}`].forEach((d) => { document.cookie = `${n}=; Path=/; Max-Age=0${d}`; });
    });
  };
  const choose = (value) => {
    privacy.set(value);
    if (value === 'denied') { forgetCookies(); setTimeout(forgetCookies, 1000); }
    banner.hidden = true;
    if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
    opener = null;
  };
  const openPanel = (from) => {
    if (from && !banner.contains(from)) opener = from;
    show('cookie-panel');
    const toggle = banner.querySelector('.cookie-switch');
    toggle.checked = privacy.allowed();
    toggle.focus({ preventScroll: true });
  };
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-cookie-settings], #cookie-banner [data-consent], #cookie-banner [data-cookie-save]');
    if (!button) return;
    if (button.hasAttribute('data-cookie-settings')) privacy.ready(() => openPanel(button));
    else if (button.dataset.consent) choose(button.dataset.consent);
    else choose(banner.querySelector('.cookie-switch').checked ? 'granted' : 'denied');
  });
  banner.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !banner.classList.contains('is-panel')) return;
    ask();
    const target = opener || banner.querySelector('[data-cookie-settings]');
    if (target) target.focus({ preventScroll: true });
    opener = null;
  });
  if (!privacy.choice()) privacy.ready(() => { if (banner.hidden) ask(); });
})();

