(function () {
  "use strict";
  // All offer dates are India Standard Time (UTC+05:30). Change dates here only.
  var DAY_MS = 86400000;
  var IST_MS = 19800000;
  function ist(s) { return new Date(s + "+05:30"); }
  var BATCH1_START = ist("2026-12-14T00:00:00");
  var BATCH2_START = ist("2027-01-05T00:00:00");
  var WINDOWS = [
    { start: ist("2020-01-01T00:00:00"), end: ist("2026-12-13T23:59:59"), endText: "13 December 2026" },
    { start: ist("2026-12-17T00:00:00"), end: ist("2027-01-04T23:59:59"), endText: "4 January 2027" }
  ];
  function istDay(d) { return Math.floor((d.getTime() + IST_MS) / DAY_MS); }
  function activeWindow(now) {
    for (var i = 0; i < WINDOWS.length; i++) {
      if (now >= WINDOWS[i].start && now <= WINDOWS[i].end) { return WINDOWS[i]; }
    }
    return null;
  }
  function discountText(now, w) {
    if (!w) { return ""; }
    var n = istDay(w.end) - istDay(now);
    if (n <= 0) { return "Ends today"; }
    if (n === 1) { return "1 day left"; }
    return n + " days left";
  }
  function batchText(now) {
    var n;
    if (now < BATCH1_START) {
      n = istDay(BATCH1_START) - istDay(now);
      if (n <= 1) { return "Batch starts tomorrow"; }
      return "Batch starts in " + n + " days";
    }
    if (now < BATCH2_START) {
      n = istDay(BATCH2_START) - istDay(now);
      if (n <= 1) { return "Next batch starts tomorrow"; }
      return "Next batch starts in " + n + " days";
    }
    return "";
  }
  function batchSentence(now) {
    if (now < BATCH1_START) { return "The batch starts on 14 December 2026."; }
    if (now < BATCH2_START) { return "The next batch starts on 5 January 2027."; }
    return "";
  }
  window.XB_OFFER = {
    active: function (now) { return !!activeWindow(now || new Date()); },
    endText: function (now) { var w = activeWindow(now || new Date()); return w ? w.endText : ""; }
  };
  function show(el, on) { el.style.display = on ? "" : "none"; }
  function paint() {
    var now = new Date();
    var w = activeWindow(now);
    var i, nodes;
    nodes = document.querySelectorAll("[data-ws-count]");
    for (i = 0; i < nodes.length; i++) {
      var kind = nodes[i].getAttribute("data-ws-count");
      nodes[i].textContent = kind === "discount" ? discountText(now, w) : (kind === "batch" ? batchText(now) : "");
    }
    nodes = document.querySelectorAll("[data-ws-batch]");
    for (i = 0; i < nodes.length; i++) { nodes[i].textContent = batchSentence(now); }
    nodes = document.querySelectorAll('[data-ws-show-from="batch1"]');
    for (i = 0; i < nodes.length; i++) { show(nodes[i], now >= BATCH1_START); }
    nodes = document.querySelectorAll(".px-offer");
    for (i = 0; i < nodes.length; i++) {
      show(nodes[i], !!w);
      var end = nodes[i].querySelector(".px-end");
      if (end && w) { end.textContent = "Discount ends " + w.endText; }
    }
    nodes = document.querySelectorAll(".px-old");
    for (i = 0; i < nodes.length; i++) {
      var price = nodes[i].nextElementSibling;
      if (!price) { continue; }
      if (!nodes[i].hasAttribute("data-ws-disc")) { nodes[i].setAttribute("data-ws-disc", price.textContent); }
      if (w) { price.textContent = nodes[i].getAttribute("data-ws-disc"); show(nodes[i], true); }
      else { price.textContent = nodes[i].textContent; show(nodes[i], false); }
    }
    nodes = document.querySelectorAll(".px-note");
    for (i = 0; i < nodes.length; i++) {
      if (nodes[i].querySelector('[data-ws-count="batch"]')) { show(nodes[i], now < BATCH2_START); }
    }
  }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", paint); } else { paint(); }
})();
