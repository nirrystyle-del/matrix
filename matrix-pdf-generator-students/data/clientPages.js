// Když na počítači nebo serveru není prohlížeč pro tvorbu PDF, dopočítá čísla stran v obsahu
// a zmenší přeplněné stránky přímo prohlížeč, ve kterém je rozbor otevřený.
const { measureAndFit } = require("./fitPages");

function runInBrowser() {
  function setPrintRules(on) {
    var changed = [];
    function visit(rules) {
      for (var i = 0; i < rules.length; i++) {
        var r = rules[i];
        if (r.media && /print/.test(r.media.mediaText)) {
          changed.push([r.media, r.media.mediaText]);
          r.media.mediaText = "all";
        }
      }
    }
    Array.prototype.forEach.call(document.styleSheets, function (sheet) {
      if (sheet.media && /print/.test(sheet.media.mediaText)) {
        changed.push([sheet.media, sheet.media.mediaText]);
        sheet.media.mediaText = "all";
      }
      try { visit(sheet.cssRules); } catch (e) {}
    });
    return function () {
      changed.forEach(function (c) { c[0].mediaText = c[1]; });
    };
  }

  function fillPageNumbers() {
    var mm = 96 / 25.4;
    var wrapper = document.querySelector(".report-wrapper");
    if (!wrapper) return;
    var page = 0;
    var loose = false;
    var pageOf = new Map();
    function walk(el) {
      Array.prototype.forEach.call(el.children, function (c) {
        var h = c.getBoundingClientRect().height / mm;
        if (h < 1) return;
        if (h > 294 && h < 298.5) {
          page += 1;
          loose = false;
          pageOf.set(c, page);
        } else if (h >= 298.5) {
          pageOf.set(c, page + 1);
          walk(c);
        } else {
          if (!loose) { page += 1; loose = true; }
          pageOf.set(c, page);
        }
      });
    }
    walk(wrapper);
    Array.prototype.forEach.call(document.querySelectorAll("a.mo-toc-item"), function (a) {
      var target = document.getElementById(String(a.getAttribute("href") || "").slice(1));
      var cell = a.querySelector(".mo-toc-page");
      while (target && !pageOf.has(target)) target = target.parentElement;
      if (target && cell) cell.textContent = String(pageOf.get(target));
    });
  }

  function run() {
    var restore = setPrintRules(true);
    try {
      measureAndFit();
      fillPageNumbers();
    } catch (e) {
    } finally {
      restore();
      window.rozborPripraven = true;
    }
  }

  window.addEventListener("load", function () {
    var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    fonts.then(run, run);
  });
}

function addClientPages(html) {
  const script = "<script>(function(){" + measureAndFit.toString() + "\n(" + runInBrowser.toString() + ")();})();</script>";
  return html.replace("</body>", function () { return script + "</body>"; });
}

function escapeAttr(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Stránka, která připraví všechny soubory a postupně je nabídne k uložení do PDF.
function renderPrintAllHTML(base, jobs, hasExplanation) {
  const items = jobs.map(function (job, i) {
    const fields = Object.assign({}, base, { outputType: job.outputType === "mainpdf" ? "main" : "explanation" });
    if (job.printMode) fields.printMode = job.printMode;
    const inputs = Object.keys(fields).map(function (key) {
      return '<input type="hidden" name="' + key + '" value="' + escapeAttr(fields[key]) + '">';
    }).join("");
    return `
      <li>
        <span>${escapeAttr(job.file)}</span>
        <button type="button" data-i="${i}" data-title="${escapeAttr(job.file.replace(/\.pdf$/, ""))}" disabled>Uložit</button>
        <form method="POST" action="/generate" target="soubor${i}">${inputs}</form>
      </li>`;
  }).join("");
  const frames = jobs.map(function (job, i) {
    return '<iframe name="soubor' + i + '" id="soubor' + i + '"></iframe>';
  }).join("");

  return `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <title>Soubory pro klienta</title>
  <style>
    body { font-family: Arial, sans-serif; background: #080418; color: #fff; padding: 40px 16px; margin: 0; }
    .box { max-width: 720px; margin: 0 auto; background: #fff; color: #120030; padding: 28px; border-radius: 16px; line-height: 1.6; }
    h1 { margin-top: 0; color: #910072; }
    ul { list-style: none; padding: 0; }
    li { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 0; border-bottom: 1px solid #eadcf0; }
    li form { display: none; }
    button { background: #910072; color: #fff; border: 0; border-radius: 10px; padding: 11px 18px; font-size: 15px; font-weight: bold; cursor: pointer; }
    button:disabled { opacity: .45; cursor: default; }
    #vse { width: 100%; padding: 15px; }
    iframe { position: absolute; left: -10000px; top: 0; width: 230mm; height: 297mm; border: 0; }
  </style>
</head>
<body>
  <div class="box">
    <h1>Soubory pro klienta</h1>
    <p id="stav">Připravuji soubory, chvíli počkejte.</p>
    <button type="button" id="vse" disabled>Uložit všechny soubory</button>
    <ul>${items}</ul>
    <p>Okno pro uložení se otevře postupně pro každý soubor. Jako cíl zvolte <b>Uložit jako PDF</b> a v části Další nastavení zapněte <b>Grafika na pozadí</b>. Název souboru je už vyplněný, při prvním ukládání si vytvořte složku se jménem klienta.</p>
    ${hasExplanation ? "" : "<p>Soubor s vysvětlením nemá žádné bloky, proto se připravil jen rozbor.</p>"}
  </div>
  ${frames}
  <script>
    (function () {
      var buttons = Array.prototype.slice.call(document.querySelectorAll("li button"));
      var all = document.getElementById("vse");
      var state = document.getElementById("stav");
      var pageTitle = document.title;

      function frame(i) { return document.getElementById("soubor" + i); }

      function save(i) {
        var win = frame(i).contentWindow;
        document.title = buttons[i].getAttribute("data-title");
        win.focus();
        win.print();
        document.title = pageTitle;
        buttons[i].textContent = "Uložit znovu";
      }

      function prepare(i) {
        if (i >= buttons.length) {
          state.textContent = "Soubory jsou připravené.";
          all.disabled = false;
          return;
        }
        buttons[i].parentNode.querySelector("form").submit();
        var started = Date.now();
        (function wait() {
          var ready = false;
          try { ready = frame(i).contentWindow.rozborPripraven === true; } catch (e) {}
          if (ready) {
            buttons[i].disabled = false;
            prepare(i + 1);
          } else if (Date.now() - started > 120000) {
            state.textContent = "Soubor se nepodařilo připravit. Obnovte stránku a zkuste to znovu.";
          } else {
            setTimeout(wait, 200);
          }
        })();
      }

      buttons.forEach(function (b, i) { b.addEventListener("click", function () { save(i); }); });
      all.addEventListener("click", function () {
        var i = 0;
        (function next() {
          if (i >= buttons.length) return;
          save(i);
          i += 1;
          setTimeout(next, 600);
        })();
      });
      prepare(0);
    })();
  </script>
</body>
</html>`;
}

module.exports = { addClientPages, renderPrintAllHTML };
