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

// Stránka, která vytvoří všechny soubory v prohlížeči a uloží je najednou ve složce se jménem klienta.
function renderDownloadAllHTML(base, jobs, folderName, hasExplanation) {
  const items = jobs.map(function (job, i) {
    const fields = Object.assign({}, base, { outputType: job.outputType === "mainpdf" ? "main" : "explanation" });
    if (job.printMode) fields.printMode = job.printMode;
    const inputs = Object.keys(fields).map(function (key) {
      return '<input type="hidden" name="' + key + '" value="' + escapeAttr(fields[key]) + '">';
    }).join("");
    return `
      <li data-file="${escapeAttr(job.file)}">
        <span>${escapeAttr(job.file)}</span>
        <button type="button" disabled>Čeká</button>
        <form method="POST" action="/generate" target="soubor${i}">${inputs}</form>
      </li>`;
  }).join("");

  return `<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Soubory pro klienta</title>
  <style>
    body { font-family: Arial, sans-serif; background: #080418; color: #fff; padding: 40px 16px; margin: 0; overflow-x: hidden; }
    .box { max-width: 720px; margin: 0 auto; background: #fff; color: #120030; padding: 28px; border-radius: 16px; line-height: 1.6; box-sizing: border-box; }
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
  <div class="box" data-folder="${escapeAttr(folderName)}">
    <h1>Soubory pro klienta</h1>
    <p id="stav">Připravuji soubory, nechte prosím tuto stránku otevřenou.</p>
    <button type="button" id="vse" disabled>Stáhnout složku znovu</button>
    <ul>${items}</ul>
    <p>Všechny soubory se stáhnou najednou jako <b>${escapeAttr(folderName)}.zip</b>. Po otevření z něj vznikne složka se jménem klienta.</p>
    ${hasExplanation ? "" : "<p>Soubor s vysvětlením nemá žádné bloky, proto se připravil jen rozbor.</p>"}
  </div>
  <script src="/pdf/pdf-lib.min.js"></script>
  <script src="/pdf/fontkit.min.js"></script>
  <script src="/pdf/fflate.min.js"></script>
  <script src="/pdf/export.js"></script>
  <script>
    (function () {
      var rows = Array.prototype.slice.call(document.querySelectorAll("li"));
      var state = document.getElementById("stav");
      var all = document.getElementById("vse");
      var folder = document.querySelector(".box").getAttribute("data-folder");
      var done = [];

      function download(bytes, name, type) {
        var url = URL.createObjectURL(new Blob([bytes], { type: type }));
        var a = document.createElement("a");
        a.href = url;
        a.download = name;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
      }

      function downloadAll() {
        var files = {};
        done.forEach(function (d) { files[folder + "/" + d.name] = [d.bytes, { level: 0 }]; });
        download(fflate.zipSync(files), folder + ".zip", "application/zip");
      }

      function load(i) {
        return new Promise(function (ok, no) {
          var frame = document.createElement("iframe");
          frame.name = "soubor" + i;
          document.body.appendChild(frame);
          rows[i].querySelector("form").submit();
          var started = Date.now();
          (function wait() {
            var ready = false;
            try { ready = frame.contentWindow.rozborPripraven === true; } catch (e) {}
            if (ready) ok(frame);
            else if (Date.now() - started > 120000) no(new Error("Rozbor se nenačetl"));
            else setTimeout(wait, 150);
          })();
        });
      }

      function make(i) {
        var button = rows[i].querySelector("button");
        var name = rows[i].getAttribute("data-file");
        button.textContent = "Připravuji…";
        state.textContent = "Připravuji soubor " + (i + 1) + " z " + rows.length + ", nechte prosím tuto stránku otevřenou.";
        return load(i).then(function (frame) {
          return RozborPdf.makePdf(frame, name.replace(/\.pdf$/, "")).then(function (bytes) {
            frame.remove();
            done.push({ name: name, bytes: bytes });
            button.textContent = "Stáhnout";
            button.disabled = false;
            button.addEventListener("click", function () { download(bytes, name, "application/pdf"); });
          });
        });
      }

      rows.reduce(function (chain, row, i) { return chain.then(function () { return make(i); }); }, Promise.resolve())
        .then(function () {
          downloadAll();
          all.disabled = false;
          all.addEventListener("click", downloadAll);
          state.textContent = "Hotovo. Soubory najdete ve složce Stažené soubory.";
        })
        .catch(function (e) {
          console.error(e);
          state.textContent = "Soubory se nepodařilo připravit. Obnovte stránku a zkuste to znovu.";
        });
    })();
  </script>
</body>
</html>`;
}

module.exports = { addClientPages, renderDownloadAllHTML };
