// Zjistí, na které stránce PDF leží jednotlivé kotvy (id), z pojmenovaných cílů, které Chrome do PDF zapisuje.
function getObj(s, n) {
  const re = new RegExp("(^|[\\r\\n])" + n + " 0 obj");
  const m = re.exec(s);
  if (!m) return "";
  const start = m.index + m[0].length;
  const end = s.indexOf("endobj", start);
  const body = s.slice(start, end);
  const st = body.indexOf("stream");
  return st >= 0 ? body.slice(0, st) : body;
}

function getPageOrder(s, rootPagesNum) {
  const order = [];
  (function walk(n) {
    const o = getObj(s, n);
    if (/\/Type\s*\/Pages\b/.test(o)) {
      const kids = /\/Kids\s*\[([^\]]*)\]/.exec(o);
      if (!kids) return;
      const refs = kids[1].match(/(\d+)\s+0\s+R/g) || [];
      refs.forEach(r => walk(parseInt(r, 10)));
    } else {
      order.push(n);
    }
  })(rootPagesNum);
  return order;
}

function findDestPages(buffer) {
  const s = buffer.toString("latin1");
  const result = {};
  const catStart = s.search(/\/Type\s*\/Catalog/);
  if (catStart < 0) return result;
  const catText = s.slice(Math.max(0, catStart - 600), catStart + 600);
  const pagesRef = /\/Pages\s+(\d+)\s+0\s+R/.exec(catText);
  const destsRef = /\/Dests\s+(\d+)\s+0\s+R/.exec(catText);
  if (!pagesRef || !destsRef) return result;
  const order = getPageOrder(s, parseInt(pagesRef[1], 10));
  const pageIndex = {};
  order.forEach((n, i) => { pageIndex[n] = i + 1; });
  const dests = getObj(s, parseInt(destsRef[1], 10));
  const re = /\/([^\s\/\[<>()]+)\s*\[\s*(\d+)\s+0\s+R/g;
  let m;
  while ((m = re.exec(dests))) {
    const name = m[1].replace(/#([0-9a-fA-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
    if (pageIndex[m[2]]) result[name] = pageIndex[m[2]];
  }
  return result;
}

module.exports = { findDestPages };
