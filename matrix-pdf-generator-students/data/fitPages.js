// Hlídá, aby text na žádné pevné stránce A4 nevyjel ven.
// Po prvním vykreslení v tiskovém režimu změří stránky, které přetékají,
// a jejich obsah zmenší přesně tolik, aby se vešel. Výsledek se uloží přímo do HTML,
// takže platí v PDF i při tisku z prohlížeče.

// Spouští se v prohlížeči (page.evaluate). Vrací {indexSekce: zoom}.
function measureAndFit() {
  var SLACK = 8; // rezerva pro jiné vykreslení písma na Macu
  var result = {};
  var sections = Array.prototype.slice.call(document.querySelectorAll("section"));
  sections.forEach(function (s, i) {
    var cs = getComputedStyle(s);
    if (cs.overflow !== "hidden" && cs.overflowY !== "hidden") return;
    var kids = Array.prototype.slice.call(s.children).filter(function (k) {
      var pos = getComputedStyle(k).position;
      return pos !== "absolute" && pos !== "fixed" && k.getBoundingClientRect().height > 0;
    });
    if (!kids.length) return;
    var avail = s.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    if (contentHeight(kids) <= avail + 1) return; // vejde se, nic neměnit
    var z = 1;
    while (z > 0.78) {
      z = Math.round((z - 0.01) * 100) / 100;
      applyZoom(kids, z);
      if (contentHeight(kids) <= avail - SLACK) break;
    }
    result[i] = z;
  });
  return result;

  function contentHeight(kids) {
    var top = Infinity, bottom = -Infinity;
    kids.forEach(function (k) {
      var r = k.getBoundingClientRect();
      var st = getComputedStyle(k);
      top = Math.min(top, r.top - parseFloat(st.marginTop || 0));
      bottom = Math.max(bottom, r.bottom + parseFloat(st.marginBottom || 0));
    });
    return bottom - top;
  }

  function applyZoom(kids, z) {
    kids.forEach(function (k) {
      if (k.dataset.fitW === undefined) k.dataset.fitW = getComputedStyle(k).maxWidth;
      k.style.setProperty("zoom", String(z), "important");
      var mw = k.dataset.fitW;
      if (mw && mw !== "none") k.style.setProperty("max-width", "calc(" + mw + " / " + z + ")", "important");
      Array.prototype.slice.call(k.querySelectorAll(".program-print-text")).forEach(function (t) {
        if (t.dataset.fitW === undefined) t.dataset.fitW = getComputedStyle(t).maxWidth;
        if (t.dataset.fitW !== "none") t.style.setProperty("max-width", "calc(" + t.dataset.fitW + " / " + z + ")", "important");
      });
    });
  }
}

// Vloží naměřené zmenšení do HTML jako malý skript.
function injectFit(html, map) {
  if (!map || !Object.keys(map).length) return html;
  var script =
    "<script>(function(){var M=" + JSON.stringify(map) + ";" +
    "function run(){var S=document.querySelectorAll('section');" +
    "Object.keys(M).forEach(function(i){var s=S[i];if(!s)return;var z=M[i];" +
    "Array.prototype.forEach.call(s.children,function(k){" +
    "var mw=getComputedStyle(k).maxWidth;k.style.setProperty('zoom',String(z),'important');" +
    "if(mw&&mw!=='none')k.style.setProperty('max-width','calc('+mw+' / '+z+')','important');" +
    "Array.prototype.forEach.call(k.querySelectorAll('.program-print-text'),function(t){" +
    "var tw=getComputedStyle(t).maxWidth;if(tw&&tw!=='none')t.style.setProperty('max-width','calc('+tw+' / '+z+')','important');});" +
    "});});}" +
    "if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();</script>";
  return html.indexOf("</body>") !== -1 ? html.replace("</body>", script + "</body>") : html + script;
}

module.exports = { measureAndFit, injectFit };
