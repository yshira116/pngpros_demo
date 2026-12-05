const picker = document.getElementById("sentence");
if (picker) {
  picker.addEventListener("change", () => location.assign(picker.value));
  window.addEventListener("pageshow", () => {
    picker.value = picker.querySelector("option[selected]").value;
  });
}

document.addEventListener("play", (event) => {
  if (!(event.target instanceof HTMLAudioElement)) return;
  for (const audio of document.querySelectorAll("audio")) {
    if (audio !== event.target && !audio.paused) audio.pause();
  }
}, true);
