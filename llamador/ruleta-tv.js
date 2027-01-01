/* 14 dic 2026 (Aníbal): LA PIZZA RULETA en el televisor del llamador.
   Venta del punto de $40.000+ con cupo de marketing → sale sola: nombre del cliente, conteo de 10 a 1 y la ruleta gira (la cajera no toca nada).
   El premio lo decide el servidor (probabilidades y cupo del panel). Archivo aparte para no tocar el llamador. */
(function () {
  /* 21 dic 2026 (Aníbal): con 2 televisores, la ruleta sale solo en el de LISTOS (&ver=listos), nunca en el de PREPARANDO */
  if ((new URLSearchParams(location.search).get("ver") || "") === "prep") return;
  const SEDE = (new URLSearchParams(location.search).get("sede") || "uraba").replace(/[^a-z]/g, "");
  const BASE = "https://domicilios.pizzagourmet.com.co/pedir/ruleta";
  const COL = [["#FFD200", "#111"], ["#111", "#FFD200"], ["#E11D48", "#fff"]];   /* 14 dic 2026 (Aníbal): colores de la marca */
  let vistos = []; try { vistos = JSON.parse(localStorage.getItem("rul_tv_vistos") || "[]"); } catch (e) {}
  const fila = [], esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let ocupado = false, AC = null;
  const css = document.createElement("style");
  css.textContent = "#rulTv{position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at 50% 40%,#2a2a2a,#000 70%);color:#fff;display:none;align-items:center;justify-content:center;gap:4vw;font-family:system-ui,Segoe UI,Roboto,sans-serif}" +
    "#rulTv.on{display:flex}#rulTv .izq{width:40vw;text-align:center}#rulTv h1{font-size:4.4vw;margin:0;font-weight:900}#rulTv h1 span{color:#FFD200}" +
    "#rulTv .nom{font-size:3.4vw;font-weight:800;margin:2vh 0 1vh}#rulTv .sub{font-size:1.8vw;color:#ccc}#rulTv .cnt{font-size:16vw;font-weight:900;color:#FFD200;line-height:1;margin-top:2vh;text-shadow:0 0 4vw rgba(255,210,0,.4)}" +
    "#rulTv .res{font-size:3.6vw;font-weight:900;color:#FFD200;margin-top:2vh}#rulTv .code{display:inline-block;margin-top:2vh;background:#FFD200;color:#111;border-radius:1vw;padding:1.2vh 2vw;font:900 2.4vw system-ui,Segoe UI,Roboto,sans-serif}" +
    "#rulTv .rw{position:relative;width:min(44vw,80vh);height:min(44vw,80vh);border-radius:50%;box-shadow:0 0 0 .8vw #FFD200,0 0 6vw rgba(255,210,0,.3)}#rulTv canvas{width:100%;height:100%}#rulTv #rtImg{display:block;width:100%;height:100%;will-change:transform}" +
    "#rulTv .fl{position:absolute;left:50%;top:-2.2vh;transform:translateX(-50%);border-left:2vw solid transparent;border-right:2vw solid transparent;border-top:5vh solid #fff;z-index:2}" +
    "#rulTv .ce{position:absolute;left:50%;top:50%;width:22%;height:22%;transform:translate(-50%,-50%);border-radius:50%;background:#111;border:.6vw solid #FFD200;display:flex;align-items:center;justify-content:center;font-size:5vw}";
  css.textContent += "#rulTv .logo{height:13vh;margin-bottom:1.5vh;filter:drop-shadow(0 .4vh 1vh rgba(0,0,0,.6))}#rulTv .pzr{position:absolute;left:43.5vw;bottom:-1vh;height:34vh;z-index:3;aspect-ratio:260/349;transform:translateY(60vh);transition:transform .7s cubic-bezier(.2,1.6,.4,1)}#rulTv .pzr img{position:absolute;inset:0;width:100%;height:100%}#rulTv.gana .pzr{transform:translateY(0)}#rulTv .pzr.salta{animation:pzSalta .5s ease-in-out infinite alternate}@keyframes pzSalta{to{margin-bottom:3vh}}#rulTv #rtConf{border-radius:0;box-shadow:none;position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5}";
  /* 14 dic 2026, 7:50 pm (Aníbal): en el TV vertical (Montería) la ruleta va en columna: arriba el logo, el título y el nombre; en el centro la rueda grande; abajo el conteo o el premio. En vertical la página está girada: el ancho visible se mide en vh y el alto en vw. */
  css.textContent += 'body.vert #rulTv{flex-direction:column;justify-content:flex-start;gap:0;padding-top:3vw}body.vert #rulTv .izq{display:contents}'+
    'body.vert #rulTv .logo{order:1;height:8vw;margin:0 0 1vw}body.vert #rulTv h1{order:2;font-size:10vh}body.vert #rulTv .nom{order:3;font-size:8vh;margin:1vw 0 .3vw;text-align:center}body.vert #rulTv .sub{order:4;font-size:3.8vh;text-align:center;padding:0 4vh}'+
    'body.vert #rulTv .rw{order:5;width:86vh;height:86vh;margin-top:2.5vw}body.vert #rulTv .rw{box-shadow:0 0 0 1.4vh #FFD200,0 0 8vh rgba(255,210,0,.3)}body.vert #rulTv .fl{top:-1.6vw;border-left:3.5vh solid transparent;border-right:3.5vh solid transparent;border-top:4vw solid #fff}body.vert #rulTv .ce{font-size:9vh;border-width:1.1vh}'+
    'body.vert #rulTv .cnt{order:6;font-size:15vw;margin-top:2vw}body.vert #rulTv #rtRes{order:7;text-align:center;margin-top:1.5vw;padding:0 4vh}body.vert #rulTv .res{font-size:8vh;margin-top:0}body.vert #rulTv .code{font-size:4.6vh;padding:1vw 4vh;border-radius:2vh}body.vert #rulTv #rtRes .sub{font-size:3.4vh}'+
    'body.vert #rulTv .pzr{left:auto;right:0;bottom:21vw;height:17vw;transform:translateY(80vw)}body.vert #rulTv.gana .pzr{transform:translateY(0)}body.vert #rulTv #rtConf{order:0}';
  document.head.appendChild(css);
  const ov = document.createElement("div"); ov.id = "rulTv";
  ov.innerHTML = '<canvas id="rtConf"></canvas><div class="pzr" id="rtPz"></div><div class="izq"><img class="logo" id="rtLogo" alt="Pizza Gourmet"><h1>La Pizza <span>Ruleta</span></h1><div class="nom" id="rtNom"></div><div class="sub" id="rtSub"></div><div class="cnt" id="rtCnt"></div><div id="rtRes"></div></div><div class="rw"><div class="fl"></div><div id="rtWin" style="position:absolute;inset:0;border-radius:50%;overflow:hidden;-webkit-mask-image:-webkit-radial-gradient(white,black)"><img id="rtImg" alt=""></div><div class="ce">🍕</div></div>';
  document.body.appendChild(ov);
  try { const lg = document.querySelector(".top img"); if (lg) document.getElementById("rtLogo").src = lg.src; else document.getElementById("rtLogo").remove(); } catch (e) {}
  try { const pz = document.querySelector(".pz"); if (pz) document.getElementById("rtPz").innerHTML = pz.innerHTML; } catch (e) {}
  /* confeti al ganar */
  function confeti(ms) { const cv = document.getElementById("rtConf"), x = cv.getContext("2d"); cv.width = cv.clientWidth || innerWidth; cv.height = cv.clientHeight || innerHeight; const C = ["#FFD200", "#fff", "#E11D48", "#111", "#F5B800"], ps = [];
    for (let i = 0; i < 110; i++) ps.push({ x: Math.random() * cv.width, y: -Math.random() * cv.height * .6, w: 6 + Math.random() * 10, h: 8 + Math.random() * 14, vy: 3 + Math.random() * 5, vx: -2 + Math.random() * 4, r: Math.random() * 6, vr: -.2 + Math.random() * .4, c: C[i % C.length] });
    const t0 = performance.now(); const f = now => { x.clearRect(0, 0, cv.width, cv.height); for (const p of ps) { p.x += p.vx; p.y += p.vy; p.r += p.vr; if (p.y > cv.height + 20 && now - t0 < ms) { p.y = -20; p.x = Math.random() * cv.width; } x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); }
      if (now - t0 < ms + 4000) requestAnimationFrame(f); else x.clearRect(0, 0, cv.width, cv.height); }; requestAnimationFrame(f); }
  const $ = id => document.getElementById(id);
  let P = [], ROT = 0, NW = 1;
  /* 18 dic 2026 (Aníbal, TV Samsung de Nuestro Urabá: la ruleta salía dentro de un cuadro negro): la rueda se dibuja aparte y lo que gira es una IMAGEN con las esquinas transparentes; el aro amarillo queda en el marco fijo */
  const CVR = document.createElement("canvas"); CVR.width = 900; CVR.height = 900;
  function dibujar() {
    /* 19 dic 2026, 7:55 pm (Aníbal, foto del TV de Nuestro Urabá: la rueda salía chiquita, sin letras y con solo 3 gajos): el dibujo se hace del tamaño REAL del círculo (en píxeles) y los premios se repiten para que la rueda tenga 8 o 9 gajos */
    const cv = CVR, w0 = $("rtWin"), px = Math.max(200, Math.round((w0 && w0.clientWidth) || 600)), S = Math.min(1600, Math.round(px * (window.devicePixelRatio || 1)));
    if (cv.width !== S) { cv.width = S; cv.height = S; } cv.style.width = px + "px"; cv.style.height = px + "px";
    const x = cv.getContext("2d"), n = P.length, R = S / 2; NW = n * Math.max(1, Math.ceil(8 / n)); const a0 = 2 * Math.PI / NW;
    x.clearRect(0, 0, S, S); x.save(); x.translate(R, R);
    for (let i = 0; i < NW; i++) { const [bg, fg] = COL[i % COL.length]; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, R, i * a0 - Math.PI / 2, (i + 1) * a0 - Math.PI / 2); x.closePath(); x.fillStyle = bg; x.fill(); x.strokeStyle = "rgba(0,0,0,.35)"; x.lineWidth = Math.max(2, R * .007); x.stroke();
      x.save(); x.rotate(i * a0 + a0 / 2 - Math.PI / 2); x.textAlign = "right"; x.textBaseline = "middle"; x.fillStyle = fg; const p9 = P[i % n], t = (p9.emo ? p9.emo + " " : "") + p9.corto; const k9 = t.length > 20 ? t.lastIndexOf(" ") : 0, LN = k9 > 0 ? [t.slice(0, k9), t.slice(k9 + 1)] : [t]; let fs = Math.round(R * (t.length > 12 ? .078 : .09)); do { x.font = "900 " + fs + "px system-ui,Segoe UI,Roboto,sans-serif"; } while (Math.max.apply(null, LN.map(z => x.measureText(z).width)) > R * .67 && --fs > 8);   /* 31 dic 2026 (Aníbal): 12 casillas con emoji; la letra se ajusta sola */ LN.forEach((z, q) => x.fillText(z, R * .93, (q - (LN.length - 1) / 2) * fs * 1.1)); x.restore(); }
    x.restore();
    /* 18 dic 2026, 8 pm (Aníbal, foto del TV de Nuestro Urabá: la rueda salía negra, sin gajos): se muestra el mismo dibujo (canvas) dentro de un círculo recortado; la imagen queda escondida */ try { const w = $("rtWin"); if (w && CVR.parentNode !== w) { CVR.style.display = "block"; CVR.style.willChange = "transform"; w.appendChild(CVR); $("rtImg").style.display = "none"; } } catch (e) { try { $("rtImg").src = cv.toDataURL("image/png"); } catch (e2) {} }
  }
  const gira = () => { const t = "rotate(" + ROT + "rad)"; $("rtImg").style.transform = t; CVR.style.transform = t; };   /* 14 dic 2026: giro fluido (se rota la imagen, no se redibuja) */
  const ang = id => { const n = P.length, i0 = Math.max(0, P.findIndex(p => p.id === id)), a0 = 2 * Math.PI / NW, i = i0 + n * Math.floor(Math.random() * (NW / n)); return -(i * a0 + a0 / 2); };
  function son(f, d, v) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(); o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(v || .15, AC.currentTime); g.gain.exponentialRampToValueAtTime(.001, AC.currentTime + d); o.connect(g).connect(AC.destination); o.start(); o.stop(AC.currentTime + d); } catch (e) {} }
  /* 18 dic 2026 (Aníbal, Montería: el conteo se quedó en 9): la espera ya no depende solo de setTimeout (el TV a veces lo congela); también revisa con el reloj y con cada cuadro */
  const espera = ms => new Promise(r => { const fin = performance.now() + ms; let hecho = false; const ok = () => { if (!hecho) { hecho = true; clearInterval(iv); r(); } };
    setTimeout(ok, ms); const iv = setInterval(() => { if (performance.now() >= fin) ok(); }, 250);
    const chk = () => { if (hecho) return; if (performance.now() >= fin) ok(); else requestAnimationFrame(chk); }; requestAnimationFrame(chk); });
  let JN = 0, INI = 0;
  /* 20 dic 2026 (Aníbal, la ruleta se quedó pegada en Nuestro Urabá y tocaba recargar el TV a mano): VIGILANTE. Si una ruleta lleva más de 90 s en pantalla, se cierra sola y el TV se recarga.
     Revisa por tres caminos (intervalo, cada cuadro y cada consulta) porque algunos televisores congelan los temporizadores. */
  function vigia() { try { if (ocupado && INI && Date.now() - INI > 90000) { INI = 0; ov.classList.remove("on", "gana"); ocupado = false; location.reload(); } } catch (e) {} }
  setInterval(vigia, 5000);   /* 24 dic 2026 (Aníbal: el TV se pegaba después de la ruleta): se quitó la revisión en cada cuadro, que cargaba los televisores */
  const conTope = (pr, ms) => Promise.race([pr, new Promise((_, no) => setTimeout(() => no(new Error("tope")), ms))]);
  async function jugar(ev) {
    ocupado = true; const jn = ++JN; INI = Date.now();
    /* 19 dic 2026, 8 pm (Aníbal, foto TV Nuestro Urabá: la ruleta de Daniela de las 5:13 pm seguía «¡Girando!» a las 8 pm): si una ruleta dura más de 2 minutos, el televisor se recarga solo y vuelve al llamador */
    setTimeout(() => { if (ocupado && JN === jn) location.reload(); }, 120000);
    try {
      const d = await conTope(fetch(BASE + "?t=" + ev.tok, { cache: "no-store" }).then(r => r.json()), 15000);
      if (!d || !d.ok || d.res) return;   // ya giró (por ejemplo, se recargó el televisor)
      P = d.premios; ROT = 0;
      $("rtNom").textContent = ev.nombre ? "¡" + ev.nombre.split(" ")[0] + "!" : "¡Turno " + ev.n + "!";
      $("rtSub").textContent = "Por tu compra participas en la ruleta 🎉"; $("rtRes").innerHTML = ""; ov.classList.add("on");
      await espera(60); dibujar(); gira();   /* 19 dic 2026: se dibuja con la pantalla ya visible, para medir el tamaño real del círculo */
      for (let k = 10; k >= 1; k--) { $("rtCnt").textContent = k; son(k <= 3 ? 1100 : 700, .15); await espera(1000); }
      $("rtCnt").textContent = ""; $("rtSub").textContent = "¡Girando!";
      const pr = fetch(BASE + "/girar", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ t: ev.tok }) }).then(r => r.json());
      const t0 = performance.now(); let fin = null, destino = null, ini = 0, ult = 0, ult0 = 0, vel = 0;
      await new Promise(res => {
        const paso = now => {
          const k = (now - t0) / 1000;
          if (!fin) { const dt = Math.min(.05, (now - (ult0 || now)) / 1000); ult0 = now; vel = Math.min(21, vel + 30 * dt); ROT += vel * dt; gira(); requestAnimationFrame(paso); return; }
          if (destino === null) { ini = ROT; const f = ang(fin.res.id === "?" ? (P[0] && P[0].id) : (fin.res.cas || fin.res.id)); const base = ((f - ini) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), vu = 2 * Math.max(vel, 12), kv = Math.max(3, Math.round((vu - base) / (2 * Math.PI))); destino = ini + kv * 2 * Math.PI + base + (Math.random() - .5) * (2 * Math.PI / NW) * .5; fin.t1 = now; }
          const q = Math.min(1, (now - fin.t1) / 6000), e = 1 - Math.pow(1 - q, 3); ROT = ini + (destino - ini) * e; gira();
          const s = Math.floor(ROT / (2 * Math.PI / NW)); if (s !== ult) { ult = s; son(900, .04, .08); }
          if (q < 1) requestAnimationFrame(paso); else res();
        };
        requestAnimationFrame(paso);
        pr.then(r => { if (!fin) fin = r && r.res ? r : { res: { id: "nada", corto: "Pa la próxima" } }; }).catch(() => { if (!fin) fin = { res: { id: "?", corto: "" } }; });
        /* 20 dic 2026: si el servidor no responde en 20 s, la rueda para igual y el resultado le llega por WhatsApp (no se queda girando) */
        setTimeout(() => { if (!fin) fin = { res: { id: "?", corto: "" } }; }, 20000);
      });
      const r = fin.res, sinDato = r.id === "?", gano = !sinDato && r.id !== "nada";
      if (sinDato) { $("rtSub").textContent = "¡Gracias por tu compra! 🍕"; $("rtRes").innerHTML = '<div class="code">📲 Tu resultado te llega por WhatsApp</div>'; await espera(8000); return; }
      $("rtSub").textContent = gano ? "¡Felicitaciones! 🎉" : "¡Gracias por tu compra! 🍕";
      $("rtRes").innerHTML = gano ? '<div class="res">Ganaste ' + (r.emo ? r.emo + " " : "") + esc(r.corto) + "</div>" + '<div class="code">📲 Tu premio te llega por WhatsApp</div><div class="sub" style="margin-top:1.5vh">Cupón válido para tu próxima compra · 10 días · no aplica en este pedido</div>' : (r.cas === "gracias" ? '<div class="res">¡Gracias por participar! 🙏</div>' : '<div class="res">¡Pa la próxima! 🍀</div>');
      if (gano) { ov.classList.add("gana"); document.getElementById("rtPz").classList.add("salta"); confeti(7000); }
      if (gano) [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => son(f, .3, .12), i * 130));
      await espera(12000);
    } catch (e) { console.log("ruleta tv", e); }
    finally { ov.classList.remove("on", "gana"); try { document.getElementById("rtPz").classList.remove("salta"); } catch (e) {} ocupado = false;
      /* 24 dic 2026 (Aníbal: después de la ruleta el TV se quedaba pegado): al terminar cada ruleta el TV se recarga limpio y vuelve al turnero (los turnos y las ruletas pendientes los vuelve a traer del servidor) */
      setTimeout(() => { try { location.reload(); } catch (e) {} }, 800); }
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
