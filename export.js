// Vytvoří PDF přímo v prohlížeči: skutečný text, klikací obsah, stejné rozložení jako v rozboru.
(function () {
  var MM = 96 / 25.4;
  var PT = 72 / 96;
  var A4 = [595.28, 841.89];
  var FACES = {
    sans: [[400, "Inter-400"], [500, "Inter-500"], [600, "Inter-600"]],
    serif: [[300, "CormorantGaramond-300"], [400, "CormorantGaramond-400"], [500, "CormorantGaramond-500"]]
  };
  var FAMILY = { sans: "Inter", serif: "Cormorant Garamond" };
  var fontBytes = null;

  function loadFonts() {
    if (!fontBytes) {
      var names = FACES.sans.concat(FACES.serif).map(function (f) { return f[1]; });
      fontBytes = Promise.all(names.map(function (n) {
        return fetch("/pdf/" + n + ".ttf").then(function (r) {
          if (!r.ok) throw new Error("Písmo se nenačetlo");
          return r.arrayBuffer();
        });
      })).then(function (list) {
        var out = {};
        names.forEach(function (n, i) { out[n] = new Uint8Array(list[i]); });
        return out;
      });
      fontBytes.catch(function () { fontBytes = null; });
    }
    return fontBytes;
  }

  function toBase64(bytes) {
    var s = "";
    for (var i = 0; i < bytes.length; i += 32768) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 32768));
    return btoa(s);
  }

  function pickFace(style) {
    var kind = /cormorant|georgia|serif/i.test(style.fontFamily) && !/^\s*"?inter/i.test(style.fontFamily) ? "serif" : "sans";
    var want = parseInt(style.fontWeight, 10) || 400;
    var list = FACES[kind];
    var best = list[0];
    list.forEach(function (f) { if (f[0] <= want) best = f; });
    return { name: best[1], bold: want >= 600 && best[0] < 600, italic: style.fontStyle !== "normal", kind: kind };
  }

  function parseColor(value) {
    var m = /rgba?\(([^)]+)\)/.exec(value || "");
    if (!m) return null;
    var p = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);
    var a = p.length > 3 ? p[3] : 1;
    return a > 0 ? { r: p[0] / 255, g: p[1] / 255, b: p[2] / 255, a: a } : null;
  }

  // Zapne tisková pravidla, aby se stránky rozložily jako na A4.
  function usePrintRules(doc) {
    Array.prototype.forEach.call(doc.styleSheets, function (sheet) {
      if (sheet.media && /print/.test(sheet.media.mediaText)) sheet.media.mediaText = "all";
      var rules;
      try { rules = sheet.cssRules; } catch (e) { return; }
      for (var i = rules.length - 1; i >= 0; i--) {
        if (rules[i].type === 3) sheet.deleteRule(i);
        else if (rules[i].media && /print/.test(rules[i].media.mediaText)) rules[i].media.mediaText = "all";
      }
    });
  }

  function useOwnFonts(doc, bytes) {
    var css = "";
    ["sans", "serif"].forEach(function (kind) {
      FACES[kind].forEach(function (f) {
        css += "@font-face{font-family:'" + FAMILY[kind] + "';font-weight:" + f[0] + ";src:url(data:font/ttf;base64," + toBase64(bytes[f[1]]) + ")}";
      });
    });
    var st = doc.createElement("style");
    st.textContent = css + "*{font-variant-ligatures:none}";
    doc.head.appendChild(st);
    return Promise.all(["300", "400", "500", "600"].map(function (w) {
      return Promise.all([
        doc.fonts.load(w + " 16px Inter", "aě"),
        doc.fonts.load(w + " 16px 'Cormorant Garamond'", "aě")
      ]);
    })).then(function () { return css; });
  }

  function textOf(content) {
    var m = /^"((?:[^"\\]|\\.)*)"/.exec(content || "");
    return m ? m[1].replace(/\\(.)/g, "$1") : "";
  }

  // Ozdoby z ::before a ::after nahradí skutečnými prvky, aby šla zjistit jejich poloha.
  function realPseudo(doc) {
    var win = doc.defaultView;
    var jobs = [];
    var extra = [];
    Array.prototype.forEach.call(doc.body.querySelectorAll("*"), function (el) {
      if (el.closest("svg")) return;
      var found = {};
      ["before", "after"].forEach(function (ps) {
        var c = win.getComputedStyle(el, "::" + ps);
        if (c.content === "none" || c.content === "normal" || c.display === "none") return;
        var css = "";
        for (var i = 0; i < c.length; i++) css += c[i] + ":" + c.getPropertyValue(c[i]) + ";";
        found[ps] = { css: css, text: textOf(c.content) };
        if (!el.attachShadow || !/^(H[1-6]|DIV|P|SPAN|SECTION|ARTICLE)$/.test(el.tagName)) {
          if (c.position === "absolute") {
            var color = parseColor(c.backgroundColor);
            if (color) extra.push({ el: el, left: parseFloat(c.left), top: parseFloat(c.top), w: parseFloat(c.width), h: parseFloat(c.height), color: color, radius: parseFloat(c.borderTopLeftRadius) || 0, matrix: c.transform, bl: win.getComputedStyle(el) });
          }
          found[ps] = null;
        }
      });
      if (found.before || found.after) jobs.push([el, found]);
    });
    var off = doc.createElement("style");
    var sel = new Array(16).join("[data-px]");
    off.textContent = sel + "::before," + sel + "::after{content:none !important;display:none !important}";
    doc.head.appendChild(off);
    jobs.forEach(function (j) {
      var root = j[0].attachShadow({ mode: "open" });
      function span(info) {
        var s = doc.createElement("span");
        s.style.cssText = info.css;
        s.textContent = info.text;
        root.appendChild(s);
      }
      if (j[1].before) span(j[1].before);
      root.appendChild(doc.createElement("slot"));
      if (j[1].after) span(j[1].after);
      j[0].setAttribute("data-px", "");
    });
    return extra;
  }

  function findPages(doc) {
    var pages = [];
    var wrapper = doc.querySelector(".report-wrapper") || doc.body;
    var loose = null;
    (function walk(el) {
      Array.prototype.forEach.call(el.children, function (c) {
        var r = c.getBoundingClientRect();
        var h = r.height / MM;
        if (h < 1) return;
        if (h > 294 && h < 298.5) {
          loose = null;
          pages.push({ nodes: [c], top: r.top, left: r.left, bottom: r.bottom });
        } else if (h >= 298.5) {
          walk(c);
        } else if (loose) {
          loose.nodes.push(c);
          loose.bottom = r.bottom;
        } else {
          var parent = c.parentElement.getBoundingClientRect();
          loose = { nodes: [c], top: r.top, left: parent.left, bottom: r.bottom, free: true };
          pages.push(loose);
        }
      });
    })(wrapper);
    // Volný text bez vlastní stránky se umístí na střed listu.
    pages.forEach(function (p) {
      if (p.free) p.top -= Math.max(10 * MM, (297 * MM - (p.bottom - p.top)) / 2 - 4 * MM);
    });
    return pages;
  }

  function loadImage(src) {
    return new Promise(function (ok, no) {
      var img = new Image();
      img.onload = function () { ok(img); };
      img.onerror = function () { no(new Error("Obrázek se nenačetl")); };
      img.src = src;
    });
  }

  function svgToPng(svg, fontCss, win) {
    var r = svg.getBoundingClientRect();
    var copy = svg.cloneNode(true);
    var from = [svg].concat(Array.prototype.slice.call(svg.querySelectorAll("*")));
    var to = [copy].concat(Array.prototype.slice.call(copy.querySelectorAll("*")));
    var keep = ["fill", "fill-opacity", "stroke", "stroke-width", "stroke-opacity", "stroke-linecap", "stroke-linejoin", "stroke-dasharray", "opacity", "font-family", "font-size", "font-weight", "font-style", "letter-spacing", "text-anchor", "dominant-baseline", "display", "visibility", "vector-effect", "paint-order", "stop-color", "stop-opacity"];
    from.forEach(function (el, i) {
      var c = win.getComputedStyle(el);
      to[i].setAttribute("style", keep.map(function (k) { return k + ":" + c.getPropertyValue(k); }).join(";"));
    });
    copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    copy.setAttribute("width", r.width);
    copy.setAttribute("height", r.height);
    if (svg.querySelector("text")) {
      var st = document.createElementNS("http://www.w3.org/2000/svg", "style");
      st.textContent = fontCss;
      copy.insertBefore(st, copy.firstChild);
    }
    var url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(copy));
    return loadImage(url).then(function (img) {
      var wait = svg.querySelector("text") ? 150 : 0;
      return new Promise(function (ok) { setTimeout(ok, wait); }).then(function () {
        var k = 4;
        var cv = document.createElement("canvas");
        cv.width = Math.max(1, Math.round(r.width * k));
        cv.height = Math.max(1, Math.round(r.height * k));
        cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
        return cv.toDataURL("image/png");
      });
    });
  }

  function makePdf(frame, title) {
    var doc = frame.contentDocument;
    var win = frame.contentWindow;
    var L = window.PDFLib;
    var pdf, fonts = {}, fontCss, pages, extra;
    var anchors = [];

    return loadFonts().then(function (bytes) {
      usePrintRules(doc);
      return useOwnFonts(doc, bytes).then(function (css) {
        fontCss = css;
        return L.PDFDocument.create();
      }).then(function (d) {
        pdf = d;
        pdf.setTitle(title);
        pdf.registerFontkit(window.fontkit);
        var chain = Promise.resolve();
        Object.keys(bytes).forEach(function (n) {
          chain = chain.then(function () {
            return pdf.embedFont(bytes[n], { subset: false, customName: n }).then(function (f) {
              fonts[n] = { pdf: f, fk: window.fontkit.create(bytes[n]) };
            });
          });
        });
        return chain;
      });
    }).then(function () {
      extra = realPseudo(doc);
      pages = findPages(doc);
      var bodyColor = parseColor(win.getComputedStyle(doc.body).backgroundColor);
      var chain = Promise.resolve();
      pages.forEach(function (info) {
        chain = chain.then(function () { return drawPage(info, bodyColor); });
      });
      return chain;
    }).then(function () {
      addLinks();
      return pdf.save();
    });

    function drawPage(info, bodyColor) {
      var page = pdf.addPage(A4);
      info.page = page;
      var keys = {};
      Object.keys(fonts).forEach(function (n) { keys[n] = page.node.newFontDictionary(n, fonts[n].pdf.ref); });
      var tasks = Promise.resolve();
      function X(px) { return (px - info.left) * PT; }
      function Y(px) { return A4[1] - (px - info.top) * PT; }
      function rgb(c) { return L.rgb(c.r, c.g, c.b); }

      function box(x, y, w, h, color, alpha, radius) {
        if (w <= 0 || h <= 0) return;
        var a = color.a * alpha;
        radius = Math.min(radius || 0, w / 2, h / 2);
        if (radius < 0.5) {
          page.drawRectangle({ x: X(x), y: Y(y + h), width: w * PT, height: h * PT, color: rgb(color), opacity: a });
        } else if (Math.abs(w - h) < 0.6 && radius >= w / 2 - 0.3) {
          page.drawCircle({ x: X(x + w / 2), y: Y(y + h / 2), size: w / 2 * PT, color: rgb(color), opacity: a });
        } else {
          var R = radius;
          page.drawSvgPath("M" + R + " 0H" + (w - R) + "A" + R + " " + R + " 0 0 1 " + w + " " + R + "V" + (h - R) + "A" + R + " " + R + " 0 0 1 " + (w - R) + " " + h + "H" + R + "A" + R + " " + R + " 0 0 1 0 " + (h - R) + "V" + R + "A" + R + " " + R + " 0 0 1 " + R + " 0Z",
            { x: X(x), y: Y(y), scale: PT, color: rgb(color), opacity: a });
        }
      }

      var paper = bodyColor;
      info.nodes.forEach(function (n) {
        var c = parseColor(win.getComputedStyle(n).backgroundColor);
        if (c && c.a === 1) paper = c;
      });
      if (paper) page.drawRectangle({ x: 0, y: 0, width: A4[0], height: A4[1], color: rgb(paper) });

      function border(c, r, side, alpha) {
        var w = parseFloat(c["border" + side + "Width"]);
        var kind = c["border" + side + "Style"];
        var col = parseColor(c["border" + side + "Color"]);
        if (!w || kind === "none" || kind === "hidden" || !col) return;
        var flat = side === "Top" || side === "Bottom";
        if (kind === "dotted" || kind === "dashed") {
          var y = side === "Top" ? r.top + w / 2 : r.bottom - w / 2;
          var x = side === "Left" ? r.left + w / 2 : r.right - w / 2;
          page.drawLine({
            start: flat ? { x: X(r.left), y: Y(y) } : { x: X(x), y: Y(r.top) },
            end: flat ? { x: X(r.right), y: Y(y) } : { x: X(x), y: Y(r.bottom) },
            thickness: w * PT, color: rgb(col), opacity: col.a * alpha, dashArray: [w * PT, w * PT]
          });
          return;
        }
        if (side === "Top") box(r.left, r.top, r.width, w, col, alpha);
        if (side === "Bottom") box(r.left, r.bottom - w, r.width, w, col, alpha);
        if (side === "Left") box(r.left, r.top, w, r.height, col, alpha);
        if (side === "Right") box(r.right - w, r.top, w, r.height, col, alpha);
      }

      function word(text, rect, c, alpha, zoom) {
        var face = pickFace(c);
        var f = fonts[face.name];
        var size = parseFloat(c.fontSize) * zoom;
        var color = parseColor(c.color);
        if (!color) return;
        var up = c.textTransform === "uppercase" ? text.toLocaleUpperCase("cs") : c.textTransform === "lowercase" ? text.toLocaleLowerCase("cs") : text;
        var fk = f.fk;
        var known = Array.from(up).every(function (ch) { return fk.hasGlyphForCodePoint(ch.codePointAt(0)); });
        if (!known) return picture(up, rect, c, size, alpha);
        var spacing = parseFloat(c.letterSpacing) * zoom || 0;
        var run = fk.layout(up, { liga: false, clig: false });
        var upm = fk.unitsPerEm;
        var base = rect.top + rect.height * fk.ascent / (fk.ascent - fk.descent);
        var parts = [];
        var hex = "";
        run.glyphs.forEach(function (g, i) {
          hex += ("0000" + g.id.toString(16)).slice(-4);
          var adj = -((run.positions[i].xAdvance - g.advanceWidth) * 1000 / upm + spacing * 1000 / size);
          if (Math.abs(adj) > 0.5) {
            parts.push(L.PDFHexString.of(hex), L.PDFNumber.of(Math.round(adj * 10) / 10));
            hex = "";
          }
        });
        if (hex) parts.push(L.PDFHexString.of(hex));
        var arr = pdf.context.obj(parts);
        var ops = [L.pushGraphicsState()];
        var a = color.a * alpha;
        if (a < 1) ops.push(L.setGraphicsState(page.node.newExtGState("GS", pdf.context.obj({ Type: "ExtGState", ca: a, CA: a }))));
        ops.push(L.setFillingColor(rgb(color)), L.beginText());
        if (face.bold) ops.push(L.setStrokingColor(rgb(color)), L.setLineWidth(size * PT / 32), L.setTextRenderingMode(2));
        ops.push(
          L.setFontAndSize(keys[face.name], size * PT),
          L.setTextMatrix(1, 0, face.italic ? 0.25 : 0, 1, X(rect.left), Y(base)),
          L.PDFOperator.of("TJ", [arr]),
          L.endText(), L.popGraphicsState()
        );
        page.pushOperators.apply(page, ops);
      }

      // Znak, který písmo nemá (například emotikon), se vloží jako obrázek.
      function picture(text, rect, c, size, alpha) {
        var k = 4;
        var cv = document.createElement("canvas");
        cv.width = Math.ceil((rect.width + 4) * k);
        cv.height = Math.ceil((rect.height + 4) * k);
        var g = cv.getContext("2d");
        g.scale(k, k);
        g.font = c.fontStyle + " " + c.fontWeight + " " + size + "px " + c.fontFamily;
        g.fillStyle = c.color;
        g.textBaseline = "alphabetic";
        g.fillText(text, 2, 2 + rect.height * 0.78);
        var data = cv.toDataURL("image/png");
        tasks = tasks.then(function () { return pdf.embedPng(data); }).then(function (img) {
          page.drawImage(img, { x: X(rect.left - 2), y: Y(rect.top - 2 + cv.height / k), width: cv.width / k * PT, height: cv.height / k * PT, opacity: alpha });
        });
      }

      function textNode(node, c, alpha, zoom) {
        var re = /[^\s\u00a0]+/g;
        var m;
        var range = doc.createRange();
        while ((m = re.exec(node.data))) {
          var from = m.index;
          var end = m.index + m[0].length;
          range.setStart(node, from);
          range.setEnd(node, end);
          var rects = range.getClientRects();
          if (!rects.length) continue;
          if (rects.length === 1) { word(m[0], rects[0], c, alpha, zoom); underline(rects[0], c, alpha, zoom); continue; }
          // slovo zalomené na více řádků
          var part = "", last = null;
          for (var i = from; i < end; i++) {
            range.setStart(node, i);
            range.setEnd(node, i + 1);
            var r = range.getBoundingClientRect();
            if (last && Math.abs(r.top - last.top) > 2) { word(part, last, c, alpha, zoom); part = ""; last = null; }
            if (!last) last = { left: r.left, top: r.top, height: r.height, width: 0 };
            last.width = r.right - last.left;
            part += node.data[i];
          }
          if (last) word(part, last, c, alpha, zoom);
        }
      }

      function underline(r, c, alpha, zoom) {
        var e = c.__under;
        if (!e) return;
        var s = parseFloat(c.fontSize) * zoom;
        box(r.left, r.top + r.height * 0.86, r.width, Math.max(0.7, s / 15), parseColor(c.color), alpha);
      }

      function marker(li, c, alpha, zoom) {
        var type = c.listStyleType;
        var label = type === "disc" ? "•" : "";
        if (type === "decimal") label = (Array.prototype.indexOf.call(li.parentElement.children, li) + 1) + ".";
        if (!label) return;
        var range = doc.createRange();
        range.selectNodeContents(li);
        var first = range.getClientRects();
        var line = null;
        for (var i = 0; i < first.length; i++) if (first[i].width > 0 && first[i].height < 60) { line = first[i]; break; }
        if (!line) return;
        var f = fonts[pickFace(c).name].fk;
        var size = parseFloat(c.fontSize) * zoom;
        var w = f.layout(label).advanceWidth / f.unitsPerEm * size;
        word(label, { left: li.getBoundingClientRect().left - w - size * 0.5, top: line.top, height: line.height, width: w }, c, alpha, zoom);
      }

      var ready = new Map();
      function drawReady(el, r, alpha) {
        var img = ready.get(el);
        if (img) page.drawImage(img, { x: X(r.left), y: Y(r.bottom), width: r.width * PT, height: r.height * PT, opacity: alpha });
      }

      function visit(el, alpha, zoom, under) {
        var c = win.getComputedStyle(el);
        if (c.display === "none" || c.visibility === "hidden") return;
        alpha *= parseFloat(c.opacity);
        zoom *= parseFloat(c.zoom) || 1;
        if (!images && el.id) anchors.push({ id: el.id, page: page, y: Y(el.getBoundingClientRect().top) });
        var r = el.getBoundingClientRect();
        if (el.tagName === "svg" || el.tagName === "SVG") {
          if (!r.width || !r.height) return;
          if (!images) return drawReady(el, r, alpha);
          tasks = tasks.then(function () { return svgToPng(el, fontCss, win); }).then(function (d) { return pdf.embedPng(d); }).then(function (img) { ready.set(el, img); });
          return;
        }
        if (el.tagName === "IMG") {
          if (!r.width || !r.height) return;
          if (!images) return drawReady(el, r, alpha);
          tasks = tasks.then(function () { return loadImage(el.src); }).then(function (img) {
            var cv = document.createElement("canvas");
            var k = Math.min(1, r.width * 2 / img.naturalWidth);
            cv.width = Math.round(img.naturalWidth * k);
            cv.height = Math.round(img.naturalHeight * k);
            cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
            return pdf.embedPng(cv.toDataURL("image/png"));
          }).then(function (img) { ready.set(el, img); });
          return;
        }
        if (!images && c.display !== "contents") {
          var bg = parseColor(c.backgroundColor);
          if (bg && info.nodes.indexOf(el) === -1) box(r.left, r.top, r.width, r.height, bg, alpha, parseFloat(c.borderTopLeftRadius) || 0);
          if (r.width && r.height + parseFloat(c.borderBottomWidth) > 0) ["Top", "Right", "Bottom", "Left"].forEach(function (s) { border(c, r, s, alpha); });
        }
        extra.forEach(function (x) {
          if (images || x.el !== el) return;
          var dx = 0, dy = 0;
          var m = /matrix\(([^)]+)\)/.exec(x.matrix);
          if (m) { var p = m[1].split(",").map(parseFloat); dx = p[4]; dy = p[5]; }
          box(r.left + parseFloat(x.bl.borderLeftWidth) + (x.left + dx) * zoom, r.top + parseFloat(x.bl.borderTopWidth) + (x.top + dy) * zoom, x.w * zoom, x.h * zoom, x.color, alpha, x.radius * zoom);
        });
        under = under || /underline/.test(c.textDecorationLine);
        if (!images && el.tagName === "LI" && c.display === "list-item" && c.listStyleType !== "none") marker(el, c, alpha, zoom);
        var look = { fontFamily: c.fontFamily, fontWeight: c.fontWeight, fontStyle: c.fontStyle, fontSize: c.fontSize, letterSpacing: c.letterSpacing, textTransform: c.textTransform, color: c.color, __under: under };
        var list = [];
        if (el.shadowRoot) {
          Array.prototype.forEach.call(el.shadowRoot.childNodes, function (n) {
            if (n.nodeName === "SLOT") list = list.concat(Array.prototype.slice.call(el.childNodes));
            else list.push(n);
          });
        } else list = Array.prototype.slice.call(el.childNodes);
        list.forEach(function (n) {
          if (n.nodeType === 3) { if (!images) textNode(n, look, alpha, zoom); }
          else if (n.nodeType === 1 && !/^(SCRIPT|STYLE|TEMPLATE)$/.test(n.tagName)) visit(n, alpha, zoom, under);
        });
      }

      // Nejdřív se připraví obrázky, potom se stránka nakreslí v pořadí prvků.
      var images = true;
      info.nodes.forEach(function (n) { visit(n, 1, 1, false); });
      return tasks.then(function () {
        images = false;
        tasks = Promise.resolve();
        info.nodes.forEach(function (n) { visit(n, 1, 1, false); });
        return tasks;
      }).then(function () {
        return new Promise(function (ok) { setTimeout(ok, 0); });
      });
    }

    function addLinks() {
      var top = {};
      anchors.forEach(function (a) { if (!top[a.id]) top[a.id] = a; });
      pages.forEach(function (info) {
        var refs = [];
        info.nodes.forEach(function (n) {
          var links = Array.prototype.slice.call(n.querySelectorAll("a[href]"));
          if (n.matches("a[href]")) links.push(n);
          links.forEach(function (a) {
            var href = a.getAttribute("href");
            var r = a.getBoundingClientRect();
            if (!r.width) return;
            var data = {
              Type: "Annot", Subtype: "Link", Border: [0, 0, 0],
              Rect: [(r.left - info.left) * PT, A4[1] - (r.bottom - info.top) * PT, (r.right - info.left) * PT, A4[1] - (r.top - info.top) * PT]
            };
            if (href.charAt(0) === "#") {
              var t = top[href.slice(1)];
              if (!t) return;
              data.Dest = [t.page.ref, "XYZ", null, Math.min(A4[1], t.y), null];
            } else if (/^https?:/.test(href)) {
              data.A = { Type: "Action", S: "URI", URI: L.PDFString.of(href) };
            } else return;
            refs.push(pdf.context.register(pdf.context.obj(data)));
          });
        });
        if (refs.length) info.page.node.set(L.PDFName.of("Annots"), pdf.context.obj(refs));
      });
    }
  }

  window.RozborPdf = { makePdf: makePdf };
})();
