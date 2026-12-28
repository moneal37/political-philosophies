// Shared behavior for the site's pages.
// Copy buttons: <button data-copy="key" data-status="id"> copies window.SITE_DATA[key] and reports in #id.
// <span data-length="key"> shows that text's length.
// <a data-download="key" data-filename="name.txt"> downloads window.SITE_DATA[key] as a text file.
// <pre data-show="key"> displays that text.
// <a data-feedback-form> links to the feedback form. While FEEDBACK_FORM_URL is empty, [data-feedback-ready] hides and [data-feedback-pending] shows.
(function () {
  // The Google Form's share link (Send → link icon). Set it here once; every feedback link on the site uses it.
  const FEEDBACK_FORM_URL = "https://forms.gle/hR9dPxHqMBC2PVkM8";
  const data = () => window.SITE_DATA || {};

  document.querySelectorAll("[data-feedback-form]").forEach((el) => {
    if (FEEDBACK_FORM_URL) {
      el.href = FEEDBACK_FORM_URL;
      el.target = "_blank";
      el.rel = "noopener";
    }
  });
  if (!FEEDBACK_FORM_URL) {
    document.querySelectorAll("[data-feedback-ready]").forEach((el) => { el.hidden = true; });
    document.querySelectorAll("[data-feedback-pending]").forEach((el) => { el.hidden = false; });
  }

  document.querySelectorAll("[data-show]").forEach((el) => {
    const text = data()[el.dataset.show];
    if (text) el.textContent = text;
  });

  document.querySelectorAll("[data-download]").forEach((el) => {
    const text = data()[el.dataset.download];
    if (!text) { el.hidden = true; return; }
    el.href = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    el.download = el.dataset.filename || "text.txt";
  });

  function fallbackCopy(text) {
    // navigator.clipboard is unavailable on pages opened from disk in some browsers.
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }

  document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-copy]");
    if (!button) return;
    const text = data()[button.dataset.copy];
    const status = document.getElementById(button.dataset.status);
    const report = (message, isError) => {
      if (!status) return;
      status.textContent = message;
      status.classList.toggle("error", Boolean(isError));
    };
    if (!text) {
      report("The text didn't load, so there's nothing to copy. Use the download link instead.", true);
      return;
    }
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch (e) {
      copied = fallbackCopy(text);
    }
    if (copied) {
      report(button.dataset.done || `Copied (${text.length.toLocaleString()} characters). Now paste it as the first message in a new chat.`);
    } else {
      report("Your browser blocked copying. Use the download link instead.", true);
    }
  });

  document.querySelectorAll("[data-length]").forEach((el) => {
    const text = data()[el.dataset.length];
    if (text) el.textContent = text.length.toLocaleString();
  });
})();
