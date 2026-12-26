// Red ticks: on narrow screens a tap opens the evidence note under the claim.
// On wide screens the notes already sit in the margin, so the tick only moves focus there.
document.addEventListener("click", function (e) {
  var tick = e.target.closest(".tick");
  if (!tick) return;
  var note = document.getElementById(tick.getAttribute("aria-controls"));
  if (!note) return;
  if (window.matchMedia("(min-width: 1180px)").matches) {
    // The note is already visible in the margin: just point at it.
    note.classList.add("flash");
    setTimeout(function () { note.classList.remove("flash"); }, 900);
    return;
  }
  var open = tick.getAttribute("aria-expanded") !== "true";
  tick.setAttribute("aria-expanded", open ? "true" : "false");
  note.classList.toggle("open", open);
});
// Wide screens show every note, so say so to screen readers.
function syncExpanded() {
  var wide = window.matchMedia("(min-width: 1180px)").matches;
  document.querySelectorAll(".tick").forEach(function (t) {
    var n = document.getElementById(t.getAttribute("aria-controls"));
    t.setAttribute("aria-expanded", wide || (n && n.classList.contains("open")) ? "true" : "false");
  });
}
syncExpanded();
window.matchMedia("(min-width: 1180px)").addEventListener("change", syncExpanded);
