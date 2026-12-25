/* Presentation only: both steps stay in the same form and use the existing sender. */
(() => {
  'use strict';
  const form = document.querySelector('#lead-form');
  if (!form) return;
  const steps = [...form.querySelectorAll('[data-form-step]')];
  const next = form.querySelector('[data-form-next]');
  const back = form.querySelector('[data-form-back]');
  const submit = form.querySelector('#send-request');
  if (steps.length !== 2 || !next || !back || !submit) return;

  const progress = form.querySelector('.form-progress');
  const announcement = form.querySelector('.form-step-announcement');
  const note = form.querySelector('#form-note');
  const finalNote = note.textContent;
  let current = 1;

  function errorNode(field) {
    const id = 'err-' + (field.name || field.id || 'field');
    let node = form.querySelector('#' + CSS.escape(id));
    if (!node) {
      node = document.createElement('span');
      node.id = id;
      node.className = 'field-error';
      node.setAttribute('aria-live', 'polite');
      field.insertAdjacentElement('afterend', node);
      const described = (field.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
      if (!described.includes(id)) {
        described.push(id);
        field.setAttribute('aria-describedby', described.join(' '));
      }
    }
    return node;
  }

  function clearError(field) {
    field.removeAttribute('aria-invalid');
    const id = 'err-' + (field.name || field.id || 'field');
    const node = form.querySelector('#' + CSS.escape(id));
    if (node) node.textContent = '';
  }

  function clearAllErrors(scope = form) {
    scope.querySelectorAll('[aria-invalid]').forEach((f) => f.removeAttribute('aria-invalid'));
    scope.querySelectorAll('.field-error').forEach((n) => { n.textContent = ''; });
  }

  function getFieldError(field) {
    if (!field.willValidate) return '';
    if (field.validity.valueMissing) {
      if (field.name === 'name') return 'Enter your name.';
      if (field.name === 'email') return 'Enter your work email address.';
      if (field.name === 'leads') return 'Enter how many leads you need, such as 2,500.';
      if (field.name === 'icp') return 'Describe the roles, industries and locations you want.';
      return field.validationMessage || 'Complete this required field.';
    }
    if (field.name === 'email') {
      if (!field.checkValidity()) {
        return 'Check the address. It should look like you@company.com.';
      }
      const volume = (form.querySelector('[name="volume"]')?.value || '100').trim();
      if (volume === '100' && window.CleanRowsIsPersonalEmail?.(field.value)) {
        return 'The free sample goes to work email addresses, such as you@yourcompany.com. Only have a personal address? Choose a package on the pricing page or write to sales@cleanrowsdata.com.';
      }
    }
    if (!field.checkValidity()) {
      return field.validationMessage || 'Check this field.';
    }
    return '';
  }

  function checkField(field) {
    const message = getFieldError(field);
    if (message) {
      field.setAttribute('aria-invalid', 'true');
      errorNode(field).textContent = message;
      return false;
    }
    clearError(field);
    return true;
  }

  function show(step, focus = true) {
    current = step;
    // Hidden fields remain enabled so FormData includes values from both steps.
    steps.forEach(panel => { panel.hidden = Number(panel.dataset.formStep) !== step; });
    next.hidden = step !== 1;
    back.hidden = step !== 2;
    submit.hidden = step !== 2;
    form.dataset.currentStep = String(step);
    progress.querySelectorAll('[data-progress-step]').forEach(item => {
      const number = Number(item.dataset.progressStep);
      if (number === step) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
      item.classList.toggle('is-complete', number < step);
      item.querySelector('.form-progress-number').textContent = number < step ? '✓' : String(number);
    });
    note.textContent = step === 1 ? 'Next: company and delivery preferences. All optional.' : finalNote;
    if (focus) {
      announcement.textContent = step === 1 ? 'Step 1 of 2: Your brief.' : 'Step 2 of 2: Preferences. All fields are optional.';
      const panel = steps[step - 1];
      const target = panel.querySelector('[data-step-heading], input:not([type="hidden"]), textarea, select');
      target?.focus({ preventScroll: true });
      if (form.getBoundingClientRect().top < 90) {
        form.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
    }
  }

  function validate(scope) {
    const fields = [...scope.querySelectorAll('input, textarea, select')].filter((f) => f.willValidate);
    let firstInvalid = null;
    for (const field of fields) {
      if (!checkField(field) && !firstInvalid) firstInvalid = field;
    }
    if (!firstInvalid) return true;
    const panel = firstInvalid.closest('[data-form-step]');
    if (panel && Number(panel.dataset.formStep) !== current) show(Number(panel.dataset.formStep), false);
    const err = form.querySelector('#err-' + CSS.escape(firstInvalid.name || firstInvalid.id || 'field'));
    if (err?.textContent) announcement.textContent = err.textContent;
    firstInvalid.focus({ preventScroll: true });
    return false;
  }

  function advance() {
    if (!submit.disabled && validate(steps[0])) show(2);
  }
  next.addEventListener('click', advance);
  back.addEventListener('click', () => { if (!submit.disabled) show(1); });
  form.addEventListener('input', event => {
    const field = event.target;
    if (field && field.hasAttribute && field.hasAttribute('aria-invalid')) checkField(field);
  });
  form.addEventListener('change', event => {
    const field = event.target;
    if (field && field.name === 'volume') {
      const email = form.querySelector('[name="email"]');
      if (email && email.hasAttribute('aria-invalid')) checkField(email);
    }
  });
  // Validate the appropriate panel before native validation tries to focus a hidden field.
  // Capture prevents the existing Home/editorial submit handlers sending on step one.
  form.noValidate = true;
  form.addEventListener('submit', event => {
    if (current === 1 || submit.disabled || form.classList.contains('is-sent')) {
      event.preventDefault();
      event.stopImmediatePropagation();
      if (current === 1 && !form.classList.contains('is-sent')) advance();
      return;
    }
    if (!validate(form)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
  form.addEventListener('reset', () => {
    clearAllErrors(form);
    announcement.textContent = '';
    show(1, false);
  });
  new MutationObserver(() => { back.disabled = next.disabled = submit.disabled; })
    .observe(submit, { attributes: true, attributeFilter: ['disabled'] });

  progress.hidden = false;
  show(1, false);
  window.CleanRowsFormSteps = { show, validate, clearErrors: clearAllErrors };

  // Every button that leads to the form brings the form itself into view, not the text above it.
  // The heading takes the focus: the next Tab is the first field and no phone keyboard opens.
  const heading = form.querySelector('#request-heading');
  function bringIntoView(behavior) {
    document.documentElement.classList.add('cv-off');
    form.scrollIntoView({ block: 'start', behavior });
    if (!heading) return;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
  const leadsToForm = (url) => url.origin === location.origin && url.pathname === location.pathname && /^#(contact|lead-form)$/.test(url.hash);
  // The plan and sample handlers sit on the links themselves, so the choice is already filled in here.
  document.addEventListener('click', event => {
    const link = event.target.closest && event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if ((link.target && link.target !== '_self') || !leadsToForm(link)) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    bringIntoView(matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');
  });
  // The same for a visitor who comes from another page, such as /free-sample#contact.
  const visit = performance.getEntriesByType('navigation')[0];
  if (leadsToForm(location) && (!visit || visit.type === 'navigate')) {
    let moved = false;
    ['wheel', 'touchmove', 'keydown'].forEach(name => addEventListener(name, () => { moved = true; }, { once: true, passive: true }));
    const land = () => requestAnimationFrame(() => { if (!moved) bringIntoView('instant'); });
    if (document.readyState === 'complete') land();
    else addEventListener('load', land, { once: true });
  }
})();
