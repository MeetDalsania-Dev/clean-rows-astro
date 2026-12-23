/* Shared editorial pages: plan selection and request submission. */
(() => {
  "use strict";
  const pagePath = location.pathname.replace(/\/$/, "") || "/";
  const pageName = pagePath.slice(1).replaceAll("/", "-") || "home";
  document.querySelectorAll("[data-cta]").forEach((link) => {
    link.dataset.cta = link.dataset.cta.replace(/^home-/, pageName + "-");
  });
  const form = document.querySelector("#lead-form");
  if (!form) return;
  const volume = form.querySelector('[name="volume"]');
  const leadsInput = form.querySelector('input[name="leads"]');
  const heading = form.querySelector("#request-heading");
  const status = form.querySelector("#form-status");
  const selection = document.createElement("p");
  selection.className = "ed-selection";
  selection.setAttribute("role", "status");
  selection.setAttribute("aria-live", "polite");
  form.querySelector(".form-title").after(selection);
  const plans = {
    100: "100 free sample leads",
    1000: "Starter: 1,000 leads for $25 USD",
    10000: "Growth: 10,000 leads for $199 USD",
    50000: "Scale: 50,000 leads for $799 USD",
    custom: "Custom amount of leads",
    "100000+": "Enterprise: 100,000+ leads, custom quote",
    "Recurring monthly": "Recurring monthly delivery, scope to be agreed",
  };
  let customVolumeNote = "";

  function prefillVolumeFromUrl() {
    const raw = new URLSearchParams(location.search).get("volume");
    if (!raw || !volume) return;
    const trimmed = raw.trim();
    if (["100", "1000", "10000", "50000", "100000+"].includes(trimmed)) {
      volume.value = trimmed;
      return;
    }
    const num = parseInt(trimmed.replace(/\D/g, ""), 10);
    if (!Number.isFinite(num) || num <= 0) return;
    if (num >= 100000) {
      if (volume.tagName === "SELECT") {
        volume.value = "100000+";
        customVolumeNote =
          num > 100000
            ? `Enterprise: ${num.toLocaleString("en-US")} leads, custom quote`
            : "";
      } else {
        volume.value = num === 100000 ? "100000+" : String(num);
        customVolumeNote = `${num.toLocaleString("en-US")} leads, custom quote`;
      }
      return;
    }
    if (volume.tagName === "SELECT" && leadsInput) {
      volume.value = "custom";
      leadsInput.value = num.toLocaleString("en-US");
      leadsInput.dispatchEvent(new Event("input", { bubbles: true }));
      volume.dispatchEvent(new Event("change", { bubbles: true }));
    } else {
      volume.value = String(num);
      customVolumeNote = `${num.toLocaleString("en-US")} leads`;
    }
  }

  function updateSelection() {
    heading.textContent =
      volume.value === "100"
        ? "Your free sample is on us."
        : "Let’s scope your order.";
    selection.textContent =
      "Selected: " + (customVolumeNote || plans[volume.value] || `${volume.value} leads`);
    status.replaceChildren();
  }
  // After a successful request, a plan or sample button reopens the form first.
  function reopenRequest() {
    if (form.classList.contains("is-sent")) window.CleanRowsSuccess?.reset(form);
  }
  const isPricing = pagePath === "/pricing";
  const packageNames = {
    "1000": "starter",
    "10000": "growth",
    "50000": "scale",
    "100000+": "enterprise",
  };
  function track(event, params) {
    if (typeof gtag === "function") gtag("event", event, params || {});
  }
  document.querySelectorAll("[data-plan]").forEach((link) => {
    link.addEventListener("click", () => {
      reopenRequest();
      customVolumeNote = "";
      volume.value = link.dataset.plan;
      window.CleanRowsFormSteps?.show(1, false);
      updateSelection();
      if (isPricing) {
        track("select_package", { package: packageNames[link.dataset.plan] || link.dataset.plan });
      }
    });
  });
  document
    .querySelectorAll('[data-sample], .ed-actions a[href="#contact"]')
    .forEach((link) => {
      link.addEventListener("click", () => {
        reopenRequest();
        customVolumeNote = "";
        volume.value = "100";
        window.CleanRowsFormSteps?.show(1, false);
        updateSelection();
        if (isPricing) track("cta_free_sample");
      });
    });
  volume.addEventListener("change", () => {
    customVolumeNote = "";
    updateSelection();
  });
  prefillVolumeFromUrl();
  updateSelection();

  function fillAttribution() {
    const tracking = window.CleanRowsTracking;
    if (!tracking) return;
    for (const [key, value] of Object.entries(tracking.data())) {
      const input = form.querySelector('input[type=hidden][name="' + key + '"]');
      if (input) input.value = value;
    }
  }

  form.addEventListener("reset", () => {
    customVolumeNote = "";
    setTimeout(updateSelection);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const valid = window.CleanRowsFormSteps?.validate
      ? window.CleanRowsFormSteps.validate(form)
      : form.reportValidity();
    if (!valid || form.elements.namedItem("bot-field").value) return;

    fillAttribution();
    const submitBtn = form.querySelector('button[type="submit"]');
    const label = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    status.replaceChildren();

    const data = new FormData(form);
    const isSample = data.get("volume") === "100";

    try {
      await window.CleanRowsSubmit(form, data);
      if (window.CleanRowsSuccess) {
        window.CleanRowsSuccess.show(form, { sample: isSample });
      } else {
        const message = document.createElement("p");
        message.textContent = "Your request has been received. We will review your requirements and email you shortly.";
        status.replaceChildren(message);
        status.focus({ preventScroll: true });
      }
      form.reset();
    } catch (e) {
      console.error(e);
      const message = document.createElement("p");
      message.textContent = window.CleanRowsSubmitError
        ? window.CleanRowsSubmitError(e)
        : "Your request didn’t send. Please try again or email sales@cleanrowsdata.com.";
      const link = document.createElement("a");
      link.href = "mailto:sales@cleanrowsdata.com";
      link.className = "ed-inline";
      link.textContent = "Email Clean Rows ↗";
      status.replaceChildren(message, link);
      status.focus({ preventScroll: true });
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = label;
    }
  });

  document.querySelector('#copy-slack-email')?.addEventListener('click', async () => {
    const email = document.querySelector('#slack-email').textContent.trim();
    const message = document.querySelector('#slack-copy-status');
    try {
      await navigator.clipboard.writeText(email);
      message.textContent = 'Email copied. Paste it into your Slack workspace invitation.';
    } catch {
      message.textContent = 'Select and copy the email above to invite us.';
    }
  });

  document.querySelectorAll('[data-copy-cite]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const target = document.getElementById(btn.getAttribute('data-copy-cite'));
      const status = document.getElementById(btn.getAttribute('data-copy-status'));
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent.trim());
        if (status) status.textContent = 'Citation copied.';
      } catch {
        if (status) status.textContent = 'Select and copy the citation line above.';
      }
    });
  });
})();
