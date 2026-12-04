window.RufflePlayer = window.RufflePlayer || {};
window.RufflePlayer.config = {
  "autoplay": "on",
  "unmuteOverlay":"hidden",
  "wmode": "transparent",
  "backgroundColor": "#00000000",
  "preferredRenderer": "webgpu",
  "backgroundExecutionMode": "mainThread",
  "polyfills": ["static-content"],
  "public_path": "/scripts/ruffle/"
};

window.addEventListener("DOMContentLoaded", () => {
    let ruffle = window.RufflePlayer.newest();
    let player = ruffle.createPlayer();
    let container = document.getElementById("container");
    container.appendChild(player);
});
