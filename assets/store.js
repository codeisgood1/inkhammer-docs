// Website only: where to buy Ink Hammer. tools/publish_docs.py adds this to the pages on
// help.inkhammer.com. It is not in docs/, so it never reaches the app or the Steam build.
(function () {
  var foot = document.querySelector("#side .foot");
  if (foot) {
    var d = document.createElement("div");
    d.className = "get-side";
    d.innerHTML = '<b>Get Ink Hammer</b> <a href="https://anvilnink.itch.io/ink-hammer" target="_blank" rel="noopener">itch.io</a>' +
      ' <a href="https://payhip.com/b/7nRFS" target="_blank" rel="noopener">Payhip</a>';
    foot.parentNode.insertBefore(d, foot);
  }
  var top = document.getElementById("top");
  if (top) {
    var a = document.createElement("a");
    a.className = "get-top";
    a.href = "index.html#get-ink-hammer";
    a.textContent = "Get the app";
    top.appendChild(a);
  }
})();
