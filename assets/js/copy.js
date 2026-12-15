// Copy buttons are hidden in the HTML and only shown when the clipboard API works.
if (navigator.clipboard) {
  document.querySelectorAll("[data-copy]").forEach((button) => {
    const label = button.textContent;
    let timer;
    button.hidden = false;
    button.setAttribute("aria-live", "polite");
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.textContent = "Copied ✓";
      } catch {
        button.textContent = "Copy failed";
      }
      clearTimeout(timer);
      timer = setTimeout(() => (button.textContent = label), 1500);
    });
  });
}
