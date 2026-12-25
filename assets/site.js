// Shared behavior for the site's pages.
// Copy buttons: <button data-copy="key" data-status="id"> copies window.SITE_DATA[key] and reports in #id.
// <span data-length="key"> shows that text's length.
(function () {
  const data = () => window.SITE_DATA || {};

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
      report(`Copied (${text.length.toLocaleString()} characters). Now paste it as the first message in a new chat.`);
    } else {
      report("Your browser blocked copying. Use the download link instead.", true);
    }
  });

  document.querySelectorAll("[data-length]").forEach((el) => {
    const text = data()[el.dataset.length];
    if (text) el.textContent = text.length.toLocaleString();
  });
})();
