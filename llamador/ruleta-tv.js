/* 14 dic 2026 (Aníbal): LA PIZZA RULETA en el televisor del llamador.
   Venta del punto de $40.000+ con cupo de marketing → sale sola: nombre del cliente, conteo de 10 a 1 y la ruleta gira (la cajera no toca nada).
   El premio lo decide el servidor (probabilidades y cupo del panel). Archivo aparte para no tocar el llamador. */
(function () {
  const SEDE = (new URLSearchParams(location.search).get("sede") || "uraba").replace(/[^a-z]/g, "");
  const BASE = "https://domicilios.pizzagourmet.com.co/pedir/ruleta";
  const COL = [["#FFD200", "#111"], ["#111", "#FFD200"], ["#E11D48", "#fff"], ["#fff", "#111"], ["#F97316", "#fff"], ["#16A34A", "#fff"], ["#2563EB", "#fff"], ["#9333EA", "#fff"], ["#0EA5E9", "#fff"]];
  let vistos = []; try { vistos = JSON.parse(localStorage.getItem("rul_tv_vistos") || "[]"); } catch (e) {}
  const fila = [], esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let ocupado = false, AC = null;
  const css = document.createElement("style");
  css.textContent = "#rulTv{position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at 50% 40%,#2a2a2a,#000 70%);color:#fff;display:none;align-items:center;justify-content:center;gap:4vw;font-family:system-ui,Segoe UI,Roboto,sans-serif}" +
    "#rulTv.on{display:flex}#rulTv .izq{width:40vw;text-align:center}#rulTv h1{font-size:4.4vw;margin:0;font-weight:900}#rulTv h1 span{color:#FFD200}" +
    "#rulTv .nom{font-size:3.4vw;font-weight:800;margin:2vh 0 1vh}#rulTv .sub{font-size:1.8vw;color:#ccc}#rulTv .cnt{font-size:16vw;font-weight:900;color:#FFD200;line-height:1;margin-top:2vh;text-shadow:0 0 4vw rgba(255,210,0,.4)}" +
    "#rulTv .res{font-size:3.6vw;font-weight:900;color:#FFD200;margin-top:2vh}#rulTv .code{display:inline-block;margin-top:2vh;background:#FFD200;color:#111;border-radius:1vw;padding:1.2vh 2vw;font:900 3.2vw ui-monospace,Menlo,Consolas,monospace;letter-spacing:.4vw}" +
    "#rulTv .rw{position:relative;width:min(44vw,80vh);height:min(44vw,80vh)}#rulTv canvas{width:100%;height:100%;border-radius:50%;box-shadow:0 0 0 .8vw #FFD200,0 0 6vw rgba(255,210,0,.3)}" +
    "#rulTv .fl{position:absolute;left:50%;top:-2.2vh;transform:translateX(-50%);border-left:2vw solid transparent;border-right:2vw solid transparent;border-top:5vh solid #fff;z-index:2}" +
    "#rulTv .ce{position:absolute;left:50%;top:50%;width:22%;height:22%;transform:translate(-50%,-50%);border-radius:50%;background:#111;border:.6vw solid #FFD200;display:flex;align-items:center;justify-content:center;font-size:5vw}";
  document.head.appendChild(css);
  const ov = document.createElement("div"); ov.id = "rulTv";
  ov.innerHTML = '<div class="izq"><h1>La Pizza <span>Ruleta</span></h1><div class="nom" id="rtNom"></div><div class="sub" id="rtSub"></div><div class="cnt" id="rtCnt"></div><div id="rtRes"></div></div><div class="rw"><div class="fl"></div><canvas id="rtCv" width="900" height="900"></canvas><div class="ce">🍕</div></div>';
  document.body.appendChild(ov);
  const $ = id => document.getElementById(id);
  let P = [], ROT = 0;
  function dibujar() {
    const cv = $("rtCv"), x = cv.getContext("2d"), n = P.length, R = 450, a0 = 2 * Math.PI / n;
    x.clearRect(0, 0, 900, 900); x.save(); x.translate(R, R); x.rotate(ROT);
    for (let i = 0; i < n; i++) { const [bg, fg] = COL[i % COL.length]; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, R, i * a0 - Math.PI / 2, (i + 1) * a0 - Math.PI / 2); x.closePath(); x.fillStyle = bg; x.fill(); x.strokeStyle = "rgba(0,0,0,.35)"; x.lineWidth = 3; x.stroke();
      x.save(); x.rotate(i * a0 + a0 / 2 - Math.PI / 2); x.textAlign = "right"; x.textBaseline = "middle"; x.fillStyle = fg; const t = P[i].corto; x.font = "900 " + (t.length > 12 ? 34 : 40) + "px system-ui,Segoe UI,Roboto,sans-serif"; x.fillText(t, R - 36, 0); x.restore(); }
    x.restore();
  }
  const ang = id => { const n = P.length, i = Math.max(0, P.findIndex(p => p.id === id)), a0 = 2 * Math.PI / n; return -(i * a0 + a0 / 2); };
  function son(f, d, v) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(); o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(v || .15, AC.currentTime); g.gain.exponentialRampToValueAtTime(.001, AC.currentTime + d); o.connect(g).connect(AC.destination); o.start(); o.stop(AC.currentTime + d); } catch (e) {} }
  const espera = ms => new Promise(r => setTimeout(r, ms));
  async function jugar(ev) {
    ocupado = true;
    try {
      const d = await (await fetch(BASE + "?t=" + ev.tok, { cache: "no-store" })).json();
      if (!d || !d.ok || d.res) return;   // ya giró (por ejemplo, se recargó el televisor)
      P = d.premios; ROT = 0; dibujar();
      $("rtNom").textContent = ev.nombre ? "¡" + ev.nombre.split(" ")[0] + "!" : "¡Turno " + ev.n + "!";
      $("rtSub").textContent = "Por tu compra participas en la ruleta 🎉"; $("rtRes").innerHTML = ""; ov.classList.add("on");
      for (let k = 10; k >= 1; k--) { $("rtCnt").textContent = k; son(k <= 3 ? 1100 : 700, .15); await espera(1000); }
      $("rtCnt").textContent = ""; $("rtSub").textContent = "¡Girando!";
      const pr = fetch(BASE + "/girar", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ t: ev.tok }) }).then(r => r.json());
      const t0 = performance.now(); let fin = null, destino = null, ini = 0, ult = 0;
      await new Promise(res => {
        const paso = now => {
          const k = (now - t0) / 1000;
          if (!fin) { ROT += 0.35; dibujar(); requestAnimationFrame(paso); return; }
          if (destino === null) { ini = ROT; const f = ang(fin.res.id); destino = ini + 5 * 2 * Math.PI + ((f - ini) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) + (Math.random() - .5) * (2 * Math.PI / P.length) * .5; fin.t1 = now; }
          const q = Math.min(1, (now - fin.t1) / 5200), e = 1 - Math.pow(1 - q, 4); ROT = ini + (destino - ini) * e; dibujar();
          const s = Math.floor(ROT / (2 * Math.PI / P.length)); if (s !== ult) { ult = s; son(900, .04, .08); }
          if (q < 1) requestAnimationFrame(paso); else res();
        };
        requestAnimationFrame(paso);
        pr.then(r => { fin = r && r.res ? r : { res: { id: "nada", corto: "Pa la próxima" } }; }).catch(() => { fin = { res: { id: "nada", corto: "Pa la próxima" } }; });
      });
      const r = fin.res, gano = r.id !== "nada";
      $("rtSub").textContent = gano ? "¡Felicitaciones! 🎉" : "¡Gracias por tu compra! 🍕";
      $("rtRes").innerHTML = gano ? '<div class="res">Ganaste ' + esc(r.corto) + "</div>" + (r.code ? '<div class="code">' + esc(r.code) + '</div><div class="sub" style="margin-top:1.5vh">Para tu próxima compra · pídele el código a la cajera</div>' : "") : '<div class="res">¡Pa la próxima! 🍀</div>';
      if (gano) [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => son(f, .3, .12), i * 130));
      await espera(12000);
    } catch (e) { console.log("ruleta tv", e); }
    finally { ov.classList.remove("on"); ocupado = false; }
  }
  async function revisar() {
    try {
      const j = await (await fetch(BASE + "/caja?sede=" + SEDE, { cache: "no-store" })).json();
      for (const ev of (j && j.ruleta) || []) if (ev.estado === "nuevo" && !vistos.includes(ev.tok) && !fila.some(x => x.tok === ev.tok)) fila.push(ev);
    } catch (e) {}
    if (!ocupado && fila.length) { const ev = fila.shift(); vistos.push(ev.tok); vistos = vistos.slice(-50); try { localStorage.setItem("rul_tv_vistos", JSON.stringify(vistos)); } catch (e) {} jugar(ev); }
  }
  setInterval(revisar, 4000); revisar();
})();
