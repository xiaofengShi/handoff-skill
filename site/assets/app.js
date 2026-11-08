const root = document.documentElement;
const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
function applyTheme() {
  root.classList.toggle("dark", colorScheme.matches);
}
applyTheme();
colorScheme.addEventListener("change", applyTheme);

const buttons = document.querySelectorAll("[data-mode]");
function selectMode(mode) {
  buttons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
  });
  document.querySelectorAll(".sample").forEach((sample) => {
    sample.classList.toggle("inactive", sample.id !== `sample-${mode}`);
  });
}
buttons.forEach((button) => {
  button.addEventListener("click", () => selectMode(button.dataset.mode));
});
selectMode("session");
root.classList.add("enhanced");

const status = document.getElementById("copy-status");
let statusTimer;
document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const source = document.getElementById(button.dataset.copy);
    try {
      await navigator.clipboard.writeText(source.textContent);
      status.textContent = document.body.dataset.copied;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = document.body.dataset.copyFailed;
    }
    window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => { status.textContent = ""; }, 4500);
  });
});
