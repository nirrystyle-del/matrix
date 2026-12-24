const express = require("express");
const path = require("path");
const { calculateMatrix } = require("./calculations/matrixCalculations");
const { renderMatrixChartHTML } = require("./data/matrixChart");
const { renderCoverHTML } = require("./data/cover");
const fs = require("fs");
const { renderHowToWorkHTML, getDefaultHowToWork } = require("./data/howToWork");
const { renderStudentExplanationHTML } = require("./data/studentExplanation");
const { renderKarmicTailHTML } = require("./data/karmicTails");
const { findCommunication, renderCommunicationHTML } = require("./data/communication");
const { findPersonalQualities, renderPersonalQualitiesHTML } = require("./data/personalQualities");
const { findTalents, renderTalentsHTML } = require("./data/talents");
const { renderLifeScenarioHTML } = require("./data/lifeScenario");
const { findPrograms, renderProgramsHTML } = require("./data/programs");
const { renderSexualityProgramHTML } = require("./data/sexualityProgram");
const { renderPurposeHTML } = require("./data/purpose");
const { renderFinancialChannelHTML } = require("./data/financialChannel");
const { renderFinancialFlowHTML } = require("./data/financialFlow");
const { renderRelationshipChannelHTML } = require("./data/relationshipChannel");
const { renderIdealPartnerHTML } = require("./data/idealPartner");
const { renderLifeGuideHTML } = require("./data/lifeGuide");
const { renderPeriodForecastHTML } = require("./data/forecastBlock");
const { renderHealthHTML } = require("./data/health");
const { addNavigation } = require("./data/navigation");
const { findDestPages } = require("./data/pdfPages");
const { measureAndFit, injectFit } = require("./data/fitPages");
const { addClientPages, renderDownloadAllHTML } = require("./data/clientPages");
const app = express();
const PORT = Number(process.env.PORT) || 3000;
// Na online serveru není prohlížeč pro PDF, tam se vše dopočítá v prohlížeči uživatelky.
const ONLINE = Boolean(process.env.RENDER);

app.use(express.json({
  limit: '50mb'
}));
app.use(express.urlencoded({
  extended: true,
  limit: '50mb'
}));
app.use(express.static(path.join(__dirname, "public")));

// ===== Uložené nastavení první strany (Jak pracovat s rozborem) =====
const SETTINGS_DIR = path.join(__dirname, "nastaveni");
const FIRST_PAGE_FILE = path.join(SETTINGS_DIR, "prvni-strana.json");

function loadFirstPage() {
  try {
    const data = JSON.parse(fs.readFileSync(FIRST_PAGE_FILE, "utf8"));
    if (data && Array.isArray(data.steps)) return data;
  } catch (e) {}
  return getDefaultHowToWork();
}

function cleanFirstPage(data) {
  return {
    heading: String((data && data.heading) || "").slice(0, 300),
    steps: (Array.isArray(data && data.steps) ? data.steps : []).slice(0, 20).map(function(step) {
      return {
        title: String((step && step.title) || "").slice(0, 500),
        text: String((step && step.text) || "").slice(0, 5000)
      };
    })
  };
}

// Online verzi používá víc lidí, proto si první stranu drží prohlížeč každé uživatelky zvlášť.
function firstPageFor(body) {
  if (!ONLINE) return loadFirstPage();
  try {
    const data = JSON.parse(body.firstPage);
    if (data && Array.isArray(data.steps)) return cleanFirstPage(data);
  } catch (e) {}
  return getDefaultHowToWork();
}

function saveFirstPage(data) {
  const clean = cleanFirstPage(data);
  fs.mkdirSync(SETTINGS_DIR, { recursive: true });
  fs.writeFileSync(FIRST_PAGE_FILE, JSON.stringify(clean, null, 2), "utf8");
  return clean;
}

app.get("/api/first-page", function (req, res) {
  if (ONLINE) return res.json({ online: true, settings: getDefaultHowToWork(), defaults: getDefaultHowToWork() });
  res.json({ settings: loadFirstPage(), defaults: getDefaultHowToWork() });
});

app.post("/api/first-page", function (req, res) {
  if (ONLINE) return res.json({ ok: true, settings: cleanFirstPage(req.body) });
  try {
    res.json({ ok: true, settings: saveFirstPage(req.body) });
  } catch (e) {
    res.status(500).json({ ok: false, error: String(e && e.message || e) });
  }
});

app.post("/api/first-page/reset", function (req, res) {
  try {
    if (fs.existsSync(FIRST_PAGE_FILE)) fs.unlinkSync(FIRST_PAGE_FILE);
  } catch (e) {}
  res.json({ ok: true, settings: getDefaultHowToWork() });
});

app.get("/", function (req, res) {
  res.sendFile(path.join(__dirname, "formular.html"));
});

app.post("/generate", async function (req, res) {
 if (req.body.outputType === "all4") {
   return handleAllFiles(req, res);
 }
 const { name, birthDate, gender, printMode, outputType, explanationSections } = req.body;
 const readingType = "classic";
 const bwClass = printMode === "bw" ? " bw-mode" : "";
 const bwCssLink = printMode === "bw"
  ? '<link rel="stylesheet" href="/print-bw.css" media="print">'
  : "";
  const cleanFileName = String(name || "klient")
  .trim()
  .replace(/[\\/:*?"<>|]/g, "")
  .replace(/\s+/g, " ");

const filePrefix = printMode === "bw" ? "TISK - " : "";
  if (outputType === "explanation" || outputType === "explanationpdf") {
    const buildExplanation = pages => `
      <!DOCTYPE html>
      <html lang="cs">
      <head>
        <meta charset="UTF-8" />
        <title>${filePrefix}Vysvětlení rozboru - ${cleanFileName}</title>
        <link rel="stylesheet" href="/styles.css">
        <link rel="stylesheet" href="/print.css" media="print">
        ${bwCssLink}
      </head>
      <body class="explanation-pdf-body${bwClass}">
        ${renderStudentExplanationHTML({ name, birthDate, gender, sections: explanationSections, pages })}
      </body>
      </html>
    `;
    if (outputType === "explanationpdf") {
      try {
        const pdf = await buildExplanationPdf(buildExplanation);
        res.setHeader("Content-Type", "application/pdf");
        return res.send(pdf);
      } catch (err) {
        console.error("Vysvětlení se nepodařilo uložit jako PDF:", err && err.message);
        return res.status(500).send("Vysvětlení se nepodařilo uložit jako PDF.");
      }
    }
    return res.send(addClientPages(buildExplanation(null)));
  }

  const matrix = calculateMatrix(birthDate);
  const matrixChartHTML = renderMatrixChartHTML(matrix);
   const coverHTML = renderCoverHTML({ name, birthDate, gender, readingType, matrixChartHTML });  const howToWorkHTML = renderHowToWorkHTML(firstPageFor(req.body));
  const karmicTailHTML = renderKarmicTailHTML(matrix);
  const communicationItems = findCommunication(matrix, gender);
const communicationHTML = renderCommunicationHTML(communicationItems, matrix);
const personalQualities = findPersonalQualities(matrix, gender);
const personalQualitiesHTML = renderPersonalQualitiesHTML(personalQualities);
const personalBlockHTML = `
  <div class="energy-item programs-card personal-section-card">
    <h2>Osobní vlastnosti</h2>

   <div class="energy-text intro-note">
      <p>Člověk může svůj život prožívat ve dvou základních stavech: v plusu nebo v mínusu.</p>

      <p>Když je v pozitivním stavu, cítí se v pohodě a vnitřně stabilně. Život mu jde lehčeji a má pocit, že ví, kam směřuje. Je spokojenější, klidnější a dokáže přijímat to, co přichází, bez zbytečného odporu.</p>

      <p>Když se dostane do negativního stavu, obvykle to znamená, že ztrácí jistotu, oporu nebo směr. V takové fázi se mohou častěji objevovat komplikace, tlak, nepříjemné situace nebo pocit, že se věci nedaří.</p>

      <p>Důležité je, že jakmile se člověk vrátí zpět do „plusu“, situace se začnou postupně uvolňovat a život se znovu zlepší.</p>
    </div>

    ${communicationHTML}

    ${personalQualitiesHTML}
  </div>
`;
const talents = findTalents(matrix);
const talentsHTML = renderTalentsHTML(talents);
const lifeScenarioHTML = renderLifeScenarioHTML(matrix);
const foundPrograms = findPrograms(matrix);
const programsHTML = renderProgramsHTML(foundPrograms);
const sexualityProgramHTML = renderSexualityProgramHTML(matrix);
const purposeHTML = renderPurposeHTML(matrix, gender);
const financialChannelHTML = renderFinancialChannelHTML(matrix, gender);
const financialFlowHTML = renderFinancialFlowHTML(matrix);
const relationshipChannelHTML = renderRelationshipChannelHTML(matrix, gender);
const idealPartnerHTML = renderIdealPartnerHTML(matrix, gender);
const lifeGuideHTML = renderLifeGuideHTML(matrix);
const periodForecastHTML = renderPeriodForecastHTML(birthDate, gender);
const healthHTML = renderHealthHTML(matrix);

  const mainHtml = `
    <!DOCTYPE html>
    <html lang="cs">
    <head>
      <meta charset="UTF-8" />
 <title>${filePrefix}Rozbor Matice osudu - ${cleanFileName}</title>
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/print.css" media="print">
${bwCssLink}
    </head>
    <body class="main-pdf-body${bwClass}">
      <div class="report-wrapper">
        ${coverHTML}

        ${howToWorkHTML}

        ${karmicTailHTML}

${personalBlockHTML}

        ${talentsHTML}

        ${lifeScenarioHTML}

        ${programsHTML}

        ${sexualityProgramHTML}

        ${purposeHTML}

        ${financialChannelHTML}

        ${financialFlowHTML}

        ${relationshipChannelHTML}

        ${idealPartnerHTML}

        ${lifeGuideHTML}

        ${periodForecastHTML}

        ${healthHTML}
      </div>
    </body>
    </html>
  `;

  try {
    const built = await buildWithPageNumbers(mainHtml, outputType === "mainpdf");
    if (outputType === "mainpdf" && built.pdf) {
      res.setHeader("Content-Type", "application/pdf");
      return res.send(built.pdf);
    }
    return res.send(built.html);
  } catch (err) {
    if (!ONLINE) console.error("Obsah se nepodařilo dopočítat:", err && err.message);
    if (outputType === "mainpdf") return res.status(500).send("Rozbor se nepodařilo uložit jako PDF.");
    return res.send(addClientPages(addNavigation(mainHtml, null)));
  }
});

// Prohlížeč na pozadí: nejdřív Google Chrome, potom Microsoft Edge, nakonec vestavěný Chromium.
async function canMakePdf() {
  if (ONLINE) return false;
  try {
    const browser = await launchBrowser();
    await browser.close();
    return true;
  } catch (e) {
    return false;
  }
}

async function launchBrowser() {
  if (ONLINE) throw new Error("Online verze nemá prohlížeč na pozadí.");
  const { chromium } = require("playwright");
  const tries = [{ channel: "chrome" }, { channel: "msedge" }, {}];
  let lastError = null;
  for (const options of tries) {
    try {
      return await chromium.launch(options);
    } catch (e) {
      lastError = e;
    }
  }
  throw lastError;
}

async function renderPdf(page, html) {
  const withBase = html.replace("<head>", '<head><base href="http://localhost:' + PORT + '/">');
  await page.setContent(withBase, { waitUntil: "networkidle", timeout: 120000 });
  await page.emulateMedia({ media: "print" });
  return await page.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true });
}

// Rozbor s klikacím obsahem. Čísla stran zjistí z PDF, které prohlížeč vytvoří na pozadí.
// Stránky, na které by se text nevešel, se mírně zmenší.
async function buildWithPageNumbers(mainHtml, wantPdf) {
  const browser = await launchBrowser();
  try {
    const page = await browser.newPage();
    const firstPdf = await renderPdf(page, addNavigation(mainHtml, null));
    const pages = findDestPages(firstPdf);
    let fitMap = {};
    try { fitMap = await page.evaluate(measureAndFit); } catch (e) { fitMap = {}; }
    const finalHtml = injectFit(addNavigation(mainHtml, pages), fitMap);
    const pdf = wantPdf ? await renderPdf(page, finalHtml) : null;
    return { html: finalHtml, pdf: pdf };
  } finally {
    await browser.close();
  }
}

// Vysvětlení s klikacím obsahem, čísla stran se zjistí stejně jako u rozboru.
async function buildExplanationPdf(build) {
  const browser = await launchBrowser();
  try {
    const page = await browser.newPage();
    const pages = findDestPages(await renderPdf(page, build(null)));
    let fitMap = {};
    try { fitMap = await page.evaluate(measureAndFit); } catch (e) { fitMap = {}; }
    return await renderPdf(page, injectFit(build(pages), fitMap));
  } finally {
    await browser.close();
  }
}

// Zavolá generátor znovu s jinými volbami a vrátí hotové PDF.
function generateInternally(fields) {
  const http = require("http");
  const querystring = require("querystring");
  const body = querystring.stringify(fields);
  return new Promise(function (resolve, reject) {
    const r = http.request({
      host: "127.0.0.1",
      port: PORT,
      path: "/generate",
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", "Content-Length": Buffer.byteLength(body) }
    }, function (resp) {
      const chunks = [];
      resp.on("data", function (c) { chunks.push(c); });
      resp.on("end", function () {
        const buf = Buffer.concat(chunks);
        const isPdf = String(resp.headers["content-type"] || "").indexOf("application/pdf") !== -1;
        if (resp.statusCode !== 200 || !isPdf) return reject(new Error("PDF se nevytvořilo (" + resp.statusCode + ")"));
        resolve(buf);
      });
    });
    r.on("error", reject);
    r.setTimeout(600000, function () { r.destroy(new Error("Vypršel čas")); });
    r.write(body);
    r.end();
  });
}

// Plocha počítače (Windows i Mac, také plocha ve OneDrive).
function desktopFolder() {
  const os = require("os");
  const home = os.homedir();
  const candidates = [
    path.join(home, "Desktop"),
    path.join(home, "OneDrive", "Desktop"),
    path.join(home, "OneDrive", "Plocha"),
    path.join(home, "Plocha")
  ];
  for (const c of candidates) {
    try { if (fs.statSync(c).isDirectory()) return c; } catch (e) {}
  }
  return candidates[0];
}

function quickPage(title, text) {
  return `<!DOCTYPE html><html lang="cs"><head><meta charset="UTF-8" /><title>${title}</title>
  <style>body{font-family:Arial,sans-serif;background:#080418;color:#fff;padding:40px}
  .box{max-width:720px;margin:0 auto;background:#fff;color:#120030;padding:28px;border-radius:16px;line-height:1.6}
  li{margin:4px 0}</style></head><body><div class="box">${text}</div></body></html>`;
}

// Uloží 4 soubory (barevný a černobílý rozbor, barevné a černobílé vysvětlení) do složky se jménem klienta na ploše.
async function handleAllFiles(req, res) {
  const { exec } = require("child_process");
  const base = {
    name: req.body.name || "",
    birthDate: req.body.birthDate || "",
    gender: req.body.gender || "female",
    explanationSections: req.body.explanationSections || "[]",
    firstPage: req.body.firstPage || ""
  };
  const cleanName = String(base.name || "klient").trim().replace(/[\\/:*?"<>|]/g, "").replace(/\s+/g, " ") || "klient";

  let hasExplanation = false;
  try {
    const sections = JSON.parse(base.explanationSections);
    hasExplanation = Array.isArray(sections) && sections.some(function (s) {
      return s && (String(s.title || "").trim() || String(s.html || "").replace(/<[^>]*>/g, "").trim());
    });
  } catch (e) {}

  const jobs = [
    { file: "Rozbor Matice osudu - " + cleanName + ".pdf", outputType: "mainpdf", printMode: "" },
    { file: "TISK - Rozbor Matice osudu - " + cleanName + ".pdf", outputType: "mainpdf", printMode: "bw" }
  ];
  if (hasExplanation) {
    jobs.push({ file: "Vysvětlení rozboru - " + cleanName + ".pdf", outputType: "explanationpdf", printMode: "" });
    jobs.push({ file: "TISK - Vysvětlení rozboru - " + cleanName + ".pdf", outputType: "explanationpdf", printMode: "bw" });
  }

  if (!(await canMakePdf())) {
    return res.send(renderDownloadAllHTML(base, jobs, cleanName, hasExplanation));
  }

  const folder = path.join(desktopFolder(), cleanName);
  const saved = [];
  const failed = [];
  try {
    fs.mkdirSync(folder, { recursive: true });
  } catch (err) {
    return res.status(500).send(quickPage("Chyba", "<p>Nepodařilo se vytvořit složku " + folder + ".</p>"));
  }
  for (const job of jobs) {
    try {
      const fields = Object.assign({}, base, { outputType: job.outputType });
      if (job.printMode) fields.printMode = job.printMode;
      const pdf = await generateInternally(fields);
      fs.writeFileSync(path.join(folder, job.file), pdf);
      saved.push(job.file);
    } catch (err) {
      console.error("Soubor se nepodařilo uložit:", job.file, err && err.message);
      failed.push(job.file);
    }
  }
  if (saved.length) {
    const quoted = '"' + folder.replace(/"/g, '\\"') + '"';
    if (process.platform === "darwin") exec("open " + quoted);
    else if (process.platform === "win32") exec("explorer " + quoted);
    else exec("xdg-open " + quoted);
  }

  const list = saved.map(function (f) { return "<li>" + f + "</li>"; }).join("");
  const failList = failed.length ? "<p><b>Nepodařilo se uložit:</b></p><ul>" + failed.map(function (f) { return "<li>" + f + "</li>"; }).join("") + "</ul>" : "";
  const noExplanation = hasExplanation ? "" : "<p>Soubor s vysvětlením nemá žádné bloky, proto se uložil jen rozbor.</p>";
  return res.send(quickPage("Uloženo", "<h1>Hotovo</h1><p>Uloženo do složky <b>" + folder + "</b>:</p><ul>" + list + "</ul>" + failList + noExplanation));
}
app.listen(PORT, function () {
  console.log("Server běží na adrese: http://localhost:" + PORT);
});
