(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const content = window.CLEAN_ROWS_CONTENT;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches;
  function setMotion(value){paused=value;document.documentElement.classList.toggle('motion-paused',value);}
  setMotion(paused);
  reduced.addEventListener('change',e=>setMotion(e.matches));
  document.addEventListener('visibilitychange',()=>document.documentElement.classList.toggle('motion-paused',paused||document.hidden));
  document.documentElement.classList.add('js');
  const reveals = $$('.reveal');
  if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target);}}),{threshold:.12});reveals.forEach(el=>observer.observe(el));}else reveals.forEach(el=>el.classList.add('in-view'));
  function animate(el){if(!el||paused||reduced.matches)return;el.classList.remove('swap-in');void el.offsetWidth;el.classList.add('swap-in');}
  function tabs(selector,action){const buttons=$$(selector);function choose(button,focus=false){buttons.forEach(b=>{const selected=b===button;b.setAttribute('aria-selected',String(selected));b.tabIndex=selected?0:-1;});if(focus)button.focus();action(button);}
    buttons.forEach((button,i)=>{button.addEventListener('click',()=>choose(button));button.addEventListener('keydown',event=>{let next=i;if(event.key==='ArrowRight'||event.key==='ArrowDown')next=(i+1)%buttons.length;else if(event.key==='ArrowLeft'||event.key==='ArrowUp')next=(i-1+buttons.length)%buttons.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=buttons.length-1;else return;event.preventDefault();choose(buttons[next],true);});});return choose;}
  $$('[data-target]').forEach(button=>button.addEventListener('click',()=>{const companies=button.dataset.target==='companies';$$('[data-target]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));$('.target-demo').classList.toggle('companies',companies);$('#target-value').textContent=companies?'Companies':'People';$('#target-caption').textContent=companies?'Target accounts, company size, industry and location':'Decision makers, relevant roles and LinkedIn profiles';animate($('.target-display'));}));
  const chooseField = tabs('[data-field]',button=>{
    const i=Number(button.dataset.field),field=content.features.fields[i];
    $('#field-name').textContent=field.title.toUpperCase();
    $('#field-description').textContent=field.body;
    $('#field-detail').setAttribute('aria-labelledby',button.id);
    $$('[data-field-row]').forEach(row=>row.classList.toggle('is-active',Number(row.dataset.fieldRow)===i));
    animate($('.field-callout'));
    const list=$('.field-list');
    if(list&&window.innerWidth<=800&&list.scrollWidth>list.clientWidth){
      list.scrollTo({left:Math.max(0,button.offsetLeft-16),behavior:reduced.matches?'auto':'smooth'});
    }
  });
  $$('[data-field-row]').forEach(row=>row.addEventListener('click',()=>{
    const btn=document.querySelector('[data-field="'+row.dataset.fieldRow+'"]');
    if(btn)chooseField(btn);
  }));
  const receipts=[["2 MINUTES","YOUR IDEAL CUSTOMER","VP of Sales\nHead of Growth","B2B SaaS · Fintech\n50 to 500 employees","A sentence is enough to start."],["FREE. NO CARD.","YOUR FREE SAMPLE","100 real prospects.\nYour exact ICP.","Review profiles, roles and companies.\nApprove before we scale.","Nothing to pay until you approve."],["BUILT AROUND YOUR ICP","QUALITY CHECK","Profile & company ✓\nBusiness email ✓","Source → enrich → deduplicate\nContact checks → human review","One reviewed prospect file."],["READY FOR YOUR WORKFLOW","YOUR DELIVERY","10,000 rows.\nYour next campaign.","CSV or Google Sheet\nCustom columns and per-client splits","LinkedIn · CRM · email"],["A HUMAN ON YOUR SIDE","SUPPORT AFTER DELIVERY","Check the fit.\nWe’re here to help.","Rebuild or refund if the list\ndoes not match your agreed brief.","Message us by email or on Slack."]];
  tabs('[data-step]',button=>{const i=Number(button.dataset.step),step=content.how.steps[i],receipt=receipts[i];$('#step-time').textContent=receipt[0];$('#step-title').textContent=step.title;$('#step-body').textContent=step.body;$('#step-big').dataset.num='0'+(i+1);$('#receipt-title').textContent=receipt[1];$('#receipt-main').textContent=receipt[2];$('#receipt-sub').textContent=receipt[3];$('#receipt-foot').textContent=receipt[4];$('#step-panel').setAttribute('aria-labelledby',button.id);animate($('.step-copy'));animate($('.step-art'));});
  tabs('[data-audience]',button=>{const i=Number(button.dataset.audience),item=content.who.items[i];$('#audience-title').textContent=item.title;$('#audience-body').textContent=item.body;$('#audience-index').textContent=['01 / AGENCIES','02 / ENTERPRISE & SAAS','03 / YOUR NICHE'][i];const list=$('#audience-list');list.replaceChildren(...item.items.map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));$('#audience-panel').setAttribute('aria-labelledby',button.id);animate($('#audience-panel'));});
  const form=$('#lead-form'),status=$('#form-status'),submit=$('#send-request');
  if(!form)return;
  const volumeField=form.querySelector('[name=volume]');
  const leadsField=form.querySelector('input[name="leads"]');
  const planNames={'1000':'Starter','10000':'Growth','50000':'Scale','100000+':'Enterprise'};
  function updateRequest(){const volume=volumeField.value;$('#request-heading').textContent=volume==='100'?'Your free sample is on us.':volume==='100000+'?'Request an Enterprise quote':planNames[volume]?'Request the '+planNames[volume]+' plan':(volume==='custom'&&leadsField?.value)?'Request '+leadsField.value+' leads':'Request a prospect list';}
  function selectPlanValue(raw){
    const val=String(raw||'').trim();
    if(['100','1000','10000','50000','100000+','Recurring monthly'].includes(val)){
      volumeField.value=val;
      volumeField.dispatchEvent(new Event('change',{bubbles:true}));
    }else{
      const num=parseInt(val.replace(/\D/g,''),10);
      if(Number.isFinite(num)&&num>=100000){
        volumeField.value='100000+';
        volumeField.dispatchEvent(new Event('change',{bubbles:true}));
      }else if(volumeField.tagName==='SELECT'&&leadsField&&Number.isFinite(num)&&num>0){
        volumeField.value='custom';
        leadsField.value=num.toLocaleString('en-US');
        leadsField.dispatchEvent(new Event('input',{bubbles:true}));
        volumeField.dispatchEvent(new Event('change',{bubbles:true}));
      }
    }
  }
  function prefillVolumeFromUrl(){
    const raw=new URLSearchParams(location.search).get('volume');
    if(!raw||!volumeField)return;
    selectPlanValue(raw);
  }
  function reopenRequest(){if(form.classList.contains('is-sent'))window.CleanRowsSuccess?.reset(form);}
  $$('[data-plan]').forEach(a=>a.addEventListener('click',()=>{reopenRequest();selectPlanValue(a.dataset.plan);window.CleanRowsFormSteps?.show(1,false);updateRequest();}));
  $$('[data-sample]').forEach(a=>a.addEventListener('click',()=>{reopenRequest();volumeField.value='100';volumeField.dispatchEvent(new Event('change',{bubbles:true}));window.CleanRowsFormSteps?.show(1,false);updateRequest();}));
  volumeField.addEventListener('change',updateRequest);
  prefillVolumeFromUrl();
  updateRequest();
  const onNetlify=location.hostname.endsWith('.netlify.app')||document.body.dataset.contactMode==='netlify';
  if(onNetlify){submit.innerHTML='Send my request <span aria-hidden="true">↗︎</span>';$('#form-note').textContent='No card required. We reply within hours, often minutes.';}
  function statusMessage(message,url,label){status.replaceChildren();const p=document.createElement('p');p.textContent=message;status.append(p);if(url){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent=label;status.append(a);}status.focus({preventScroll:true});}
  function fillAttribution(){const tracking=window.CleanRowsTracking;if(!tracking)return;for(const [key,value] of Object.entries(tracking.data())){const input=form.querySelector('input[type=hidden][name="'+key+'"]');if(input)input.value=value;}}

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const valid = window.CleanRowsFormSteps?.validate
      ? window.CleanRowsFormSteps.validate(form)
      : form.reportValidity();
    if (!valid || form.elements.namedItem("bot-field").value) return;

    fillAttribution();
    const data = new FormData(form);
    const isSample = data.get("volume") === "100";
    const label = submit.innerHTML;
    submit.disabled = true;
    submit.textContent = "Sending…";
    status.replaceChildren();

    try {
      await window.CleanRowsSubmit(form, data);
      if (window.CleanRowsSuccess) {
        window.CleanRowsSuccess.show(form, { sample: isSample });
      } else {
        statusMessage("Your request is received. We will review your requirements and email you shortly.");
      }
      form.reset();
      updateRequest();
    } catch (e) {
      console.error(e);
      statusMessage(window.CleanRowsSubmitError ? window.CleanRowsSubmitError(e) : "Your request didn’t send. Try again or email us directly.", "mailto:sales@cleanrowsdata.com", "Email Clean Rows ↗︎");
    } finally {
      submit.disabled = false;
      submit.innerHTML = label;
    }
  });

  $('#copy-slack-email').addEventListener('click',async()=>{
    const email=$('#slack-email').textContent.trim();
    const status=$('#slack-copy-status');
    try {
      await navigator.clipboard.writeText(email);
      status.textContent='Email copied. Paste it into your Slack workspace invitation.';
    } catch {
      status.textContent='Select and copy the email above, then paste it into your Slack workspace invitation.';
    }
  });
})();
