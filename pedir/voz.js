/* 27 dic 2026 (Aníbal): PRUEBA de voz en el menú web. Solo se carga con el link de prueba (?voz=1); el menú normal no la trae.
   Pizzerito guía y sugiere, escrito y hablado. La voz es la del celular (no gasta créditos) y empieza APAGADA: habla solo si el cliente toca el botón.
   No cambia precios, carrito ni envío: solo mira lo que pasa y dice una frase. */
(function () {
  if (window.__pgVoz) return; window.__pgVoz = 1;
  try { if (typeof CAJA !== "undefined" && CAJA) return; } catch (e) {}
  var on = false; try { on = localStorage.getItem("pg_voz_on") === "1"; } catch (e) {}
  var st = document.createElement("style");
  st.textContent = ".vzR{position:relative;flex:0 0 auto;width:42px;height:42px;border-radius:50%;border:2px solid #555;background:#FFD200 url(pizzerito.webp) center/cover;padding:0;cursor:pointer;margin-left:6px}.vzR.si{border-color:#FFD200;box-shadow:0 0 0 3px rgba(255,210,0,.35)}.vzR i{position:absolute;right:-5px;bottom:-5px;width:20px;height:20px;border-radius:50%;background:#111;color:#fff;font:normal 11px/20px system-ui;text-align:center}.vzR.si i{background:#FFD200;color:#111}#vzT{position:relative;flex:0 0 auto;background:#111;color:#fff;border-bottom:2px solid #FFD200;padding:5px 34px 5px 46px;font:700 13px/1.3 system-ui,sans-serif;display:none;min-height:44px;box-sizing:border-box;align-items:center}#vzT.on{display:flex}#vzT img{position:absolute;left:9px;top:7px;width:30px;height:30px;border-radius:50%;background:#FFD200;object-fit:cover}#vzT b{position:absolute;right:2px;top:6px;font-size:16px;padding:6px 9px;cursor:pointer;color:#aaa}";
  st.textContent += "#vzC{position:fixed;inset:0;z-index:99995;background:rgba(0,0,0,.55);display:none;align-items:flex-end;justify-content:center}#vzC.on{display:flex}.vzcB{width:100%;max-width:560px;height:74vh;height:74dvh;max-height:620px;background:#fff;border-radius:18px 18px 0 0;display:flex;flex-direction:column;overflow:hidden;font:15px/1.4 system-ui,sans-serif;color:#111}.vzcH{display:flex;align-items:center;gap:8px;background:#111;color:#fff;padding:10px 12px}.vzcH img{width:36px;height:36px;border-radius:50%;background:#FFD200;object-fit:cover}.vzcH b{flex:1;font-size:15px}.vzcV{border:1px solid #555;background:#222;color:#fff;border-radius:999px;padding:6px 10px;font:700 12px system-ui;cursor:pointer}.vzcV.si{background:#FFD200;color:#111;border-color:#FFD200}.vzcX{border:0;background:#333;color:#fff;width:32px;height:32px;border-radius:50%;font-size:15px;cursor:pointer}.vzcM{flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px;background:#f6f6f4}.vzbu{max-width:86%;padding:9px 12px;border-radius:14px;word-wrap:break-word}.vzbu.vzP{align-self:flex-start;background:#fff;border:1px solid #e3e3e0;border-bottom-left-radius:4px}.vzbu.vzY{align-self:flex-end;background:#FFD200;border-bottom-right-radius:4px;font-weight:600}.vzbu i{color:#777}.vzbu b{font-weight:800}.vzcw{align-self:flex-start;background:#25D366;color:#fff;font-weight:800;text-decoration:none;border-radius:999px;padding:9px 14px;font-size:14px}.vzcQ{display:flex;gap:6px;overflow-x:auto;padding:8px 10px;background:#fff;border-top:1px solid #eee}.vzcQ button{flex:none;border:1px solid #ddd;background:#fafafa;border-radius:999px;padding:7px 11px;font:600 13px system-ui;color:#111;cursor:pointer;white-space:nowrap}.vzcF{display:flex;gap:8px;padding:8px 10px calc(8px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #eee}.vzcF input{flex:1;min-width:0;border:1.5px solid #ccc;border-radius:999px;padding:10px 14px;font:16px system-ui;outline:none}.vzcF input:focus{border-color:#111}.vzcF button{flex:none;width:44px;height:44px;border-radius:50%;border:0;background:#FFD200;color:#111;font-size:18px;font-weight:900;cursor:pointer}";
  document.head.appendChild(st);
  /* 27 dic 2026 (Aníbal): el botón de Pizzerito queda fijo y sin estorbar: una carita redonda arriba, junto a los botones del encabezado, y otra en la barra de la pizza que se está armando (al lado de la ✕). Ya no flota sobre el menú. */
  var BT = [];
  function pone(donde, antes) { try { if (!donde) return; var b = document.createElement("button"); b.className = "vzR"; b.type = "button"; b.innerHTML = "<i></i>"; b.onclick = function () { abreChat(); }; if (antes && antes.parentNode === donde) donde.insertBefore(b, antes); else donde.appendChild(b); BT.push(b); } catch (e) {} }
  pone(document.querySelector("header"), null);
  var tp = document.querySelector("#hProd .top"); pone(tp, tp && tp.querySelector(".x"));
  var tip = document.createElement("div"); tip.id = "vzT"; tip.setAttribute("aria-live", "polite"); tip.innerHTML = '<img src="pizzerito.webp" alt=""><b role="button" aria-label="Cerrar">✕</b><span></span>';
  document.body.appendChild(tip);
  /* 29 dic 2026 (Aníbal): la ayuda ya no flota ni tapa los tamaños: va en un renglón fijo debajo de la barra de progreso de la pantalla que el cliente está viendo, y se queda ahí hasta la frase siguiente */
  function ponTip() { try { var on = function (i) { var e = document.getElementById(i); return e && e.classList.contains("on"); }, a = document.getElementById(on("hCar") ? "pgpC" : on("hProd") ? "pgpP" : "pgpM"); if (a && a.nextSibling !== tip) a.parentNode.insertBefore(tip, a.nextSibling); } catch (e) {} }
  var tm = 0, vz = null, tT = 0;
  function rot() { BT.forEach(function (b) { b.className = on ? "vzR si" : "vzR"; b.setAttribute("aria-pressed", on ? "true" : "false"); b.setAttribute("aria-label", "Pregúntale a Pizzerito"); b.firstChild.textContent = on ? "🔊" : "💬"; }); try { if (cV) { cV.textContent = on ? "🔊 Voz prendida" : "🔈 Que me hable"; cV.className = on ? "vzcV si" : "vzcV"; } } catch (e) {} }
  function elige() { try { var L = speechSynthesis.getVoices().filter(function (v) { return /^es/i.test(v.lang); }), pr = ["es-CO", "es-US", "es-MX", "es-419", "es"]; for (var i = 0; i < pr.length; i++) { var f = L.filter(function (v) { return v.lang.replace("_", "-").indexOf(pr[i]) === 0; }); if (f.length) { vz = f[0]; return; } } vz = L[0] || null; } catch (e) {} }
  try { elige(); speechSynthesis.onvoiceschanged = elige; } catch (e) {}
  function pl(n) { return "$" + Math.round(n).toLocaleString("es-CO"); }
  /* 27 dic 2026 (Aníbal): 5 frases fijas suenan con la voz de Pizzerito (audios guardados en el worker); si el audio no carga, habla la voz del celular */
  var VVOL = 0.5;   /* 28 dic 2026, 8:30 pm (Aníbal): la voz de Pizzerito en el menú, más bajita (a la mitad) */
  var VB = "https://pizzerito.soyanibaldiaz.workers.dev/pedir/vozmenu/", VF = { hola: "¡Hola! Soy Pizzerito. Escoge el tamaño de tu pizza y yo te voy guiando.", ing: "Escoge tus ingredientes. El queso ya va incluido.", listo2: "¡Listo, ya tienes tus ingredientes! El borde de queso ya va incluido. Si quieres, pídelo extra queso, queso y arequipe, o queso y bocadillo.", beber: "¡Agregada! ¿Algo de tomar? En tu pedido puedes sumar la bebida antes de enviarlo.", agregada: "¡Agregada! Revisa tu pedido y completa tus datos para el envío.",
    /* 27 dic 2026 (Aníbal): audios completos para montarlo: cada momento del pedido tiene su frase con la voz de Pizzerito */
    ing2: "Escoge dos ingredientes. El queso ya va incluido.", ing3: "Escoge tres ingredientes. El queso ya va incluido.", ing4: "Escoge cuatro ingredientes. El queso ya va incluido.", ingfull: "Escoge todos los ingredientes que quieras.",
    listo0: "¡Listo, ya tienes tus ingredientes!", listo3: "¡Listo, ya tienes tus ingredientes! Puedes sumarle dos sin costo. El borde de queso ya va incluido. Si quieres, pídelo extra queso, queso y arequipe, o queso y bocadillo.", listo4: "¡Listo, ya tienes tus ingredientes! Puedes sumarle dos sin costo.", borde0: "¡Listo, ya tienes tus ingredientes! Ahora escoge tu borde.", borde4: "¡Listo, ya tienes tus ingredientes! Puedes sumarle dos sin costo. Ahora escoge tu borde.",
    yaesc: "Ya escogiste todos tus ingredientes. Quita uno para cambiarlo.", max2: "Máximo dos sin costo.", faltaing: "Todavía te faltan ingredientes por escoger.", sabor: "Escoge el sabor.",
    /* 28 dic 2026 (Aníbal): la voz también dice cuántos faltan */
    falta1: "Te falta un ingrediente.", falta2: "Te faltan dos ingredientes.", falta3: "Te faltan tres ingredientes.", falta4: "Te faltan cuatro ingredientes.", falta5: "Te faltan cinco ingredientes.", falta6: "Te faltan seis ingredientes.",
    sug: "¡Buena elección! Esta pizza ya viene armada. Si quieres, cámbiale lo que gustes.", carrito: "Este es tu pedido. Elige si es a domicilio o para recoger, y completa tus datos.", repetir: "¡Listo! Te cargué tu último pedido. Revísalo y envíalo.", enviado: "¡Pedido recibido! Toca el botón para recibir la confirmación por WhatsApp." }, au = null, tD = 0;
  function celu(t) { try { if (!("speechSynthesis" in window)) return; speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t.replace(/\$(\d[\d.]*)/g, "$1 pesos").replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, "")); u.lang = (vz && vz.lang) || "es-CO"; if (vz) u.voice = vz; u.volume = VVOL; speechSynthesis.speak(u); } catch (e) {} }
  function calla() { try { speechSynthesis.cancel(); } catch (e) {} try { if (au) { au.onerror = null; au.pause(); } } catch (e) {} }
  function di(t, k) {
    try {
      tip.querySelector("span").textContent = t; ponTip(); tip.classList.add("on"); tT = tD = Date.now();   /* 27 dic 2026 (Aníbal): la ayuda escrita se queda hasta que el cliente toque otra cosa (o 20 s), para que alcance a leerla sin que estorbe */
      if (!on) return; calla();
      if (k && VF[k]) { if (!au) { au = new Audio(); au.addEventListener("play", function () { if (window.pgMusBaja) window.pgMusBaja(1); }); ["ended", "pause", "error"].forEach(function (e) { au.addEventListener(e, function () { if (window.pgMusBaja) window.pgMusBaja(0); }); }); } var fb = function () { au.onerror = null; celu(VF[k]); }; au.onerror = fb; au.volume = VVOL; au.src = VB + k + ".mp3"; var pr = au.play(); if (pr && pr.catch) pr.catch(fb); return; }
      celu(t);
    } catch (e) {}
  }
  /* 28 dic 2026 9:30 pm (Aníbal): frase nueva al abrirse la bebida. Sale escrita y, si el audio con la voz de Pizzerito ya está grabado, suena; si no, se queda callado (nunca la voz robótica del celular) */
  function diS(t, k) { try { tip.querySelector("span").textContent = t; ponTip(); tip.classList.add("on"); tT = tD = Date.now(); if (!on) return; calla(); if (!au) au = new Audio(); au.onerror = null; au.volume = VVOL; au.src = VB + k + ".mp3"; var pr = au.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {} }
  tip.querySelector("b").onclick = function () { tip.classList.remove("on"); calla(); };
  function cambia() { on = !on; try { localStorage.setItem("pg_voz_on", on ? "1" : "0"); } catch (e) {} rot(); if (on) { di(VF.hola, "hola"); try { Object.keys(VF).filter(function (k) { return k !== "hola"; }).forEach(function (k) { fetch(VB + k + ".mp3").catch(function () {}); }); } catch (e) {} } else calla(); }
  /* 28 dic 2026 (Aníbal): AYUDA — al tocar la carita se abre un chat: el cliente escribe su pregunta y Pizzerito responde ahí mismo (el mismo cerebro del WhatsApp).
     Solo responde preguntas; para pedir sigue siendo el menú. La voz se prende y se apaga desde aquí adentro. Tope de preguntas en el servidor. */
  var cW = null, cM = null, cI = null, cV = null, cH = [], cOc = false, cAb = false;
  var CQ = ["¿Cuánto vale el domicilio?", "¿Hasta qué hora atienden?", "¿Qué trae la pizza de 3 ingredientes?", "¿Cómo gano una micro pizza?"];
  function hx(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\*([^*\n]{1,80})\*/g, "<b>$1</b>").replace(/\n/g, "<br>"); }
  function cMsg(q, t, html) { var d = document.createElement("div"); d.className = "vzbu " + q; d.innerHTML = html || hx(t); cM.appendChild(d); cM.scrollTop = cM.scrollHeight; return d; }
  function cWa(txt) { try { var a = document.createElement("a"); a.className = "vzcw"; a.target = "_blank"; a.rel = "noopener"; a.href = "https://wa.me/" + SEDE.wa + "?text=" + encodeURIComponent("Hola 👋 Tengo una pregunta: " + (txt || "")); a.textContent = "📲 Escribir al WhatsApp de la sede"; cM.appendChild(a); cM.scrollTop = cM.scrollHeight; } catch (e) {} }
  function cEnv(q) {
    q = String(q || "").trim().slice(0, 300); if (q.length < 2 || cOc) return; cOc = true; cI.value = ""; cMsg("vzY", q);
    var esp = cMsg("vzP", "", "<i>Pizzerito está escribiendo…</i>"), fin = function () { cOc = false; try { esp.remove(); } catch (e) {} };
    var ac = null, tA = 0; try { ac = new AbortController(); tA = setTimeout(function () { ac.abort(); }, 30000); } catch (e) {}
    fetch(VB.replace("/pedir/vozmenu/", "/pedir/pregunta"), { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sede: SEDE.id, q: q, hist: cH.slice(-6) }), signal: ac ? ac.signal : undefined })
      .then(function (r) { return r.json().then(function (j) { return { st: r.status, j: j }; }); })
      .then(function (x) { clearTimeout(tA); fin(); var j = x.j || {};
        if (x.st === 429 || j.tope) { cMsg("vzP", "Por ahora ya te respondí varias preguntas seguidas 😅 Si necesitas algo más, escríbenos por WhatsApp y te atendemos."); cWa(q); return; }
        if (!j.ok || !j.r || !j.r.length) { cMsg("vzP", "Uy, se me enredó la señal 😅 Intenta otra vez, o escríbenos por WhatsApp."); cWa(q); return; }
        var todo = j.r.join("\n\n"); j.r.forEach(function (m) { cMsg("vzP", m); }); cH.push({ r: "u", t: q }); cH.push({ r: "a", t: todo }); if (j.wa) cWa(q);
        if (on) { calla(); celu(todo.replace(/\*/g, "")); } })
      .catch(function () { clearTimeout(tA); fin(); cMsg("vzP", "No pude responder ahora 😅 Revisa tu internet e intenta otra vez, o escríbenos por WhatsApp."); cWa(q); });
  }
  function cierraChat() { if (cW) cW.classList.remove("on"); cAb = false; }
  function abreChat() {
    try {
      if (!cW) {
        cW = document.createElement("div"); cW.id = "vzC";
        cW.innerHTML = '<div class="vzcB"><div class="vzcH"><img src="pizzerito.webp" alt=""><b>Pregúntale a Pizzerito</b><button type="button" class="vzcV"></button><button type="button" class="vzcX" aria-label="Cerrar">✕</button></div><div class="vzcM"></div><div class="vzcQ"></div><form class="vzcF"><input type="text" maxlength="300" placeholder="Escribe tu pregunta…" enterkeyhint="send" autocomplete="off"><button type="submit" aria-label="Enviar">➤</button></form></div>';
        document.body.appendChild(cW); cM = cW.querySelector(".vzcM"); cI = cW.querySelector("input"); cV = cW.querySelector(".vzcV");
        cW.addEventListener("click", function (e) { if (e.target === cW) cierraChat(); });
        cW.querySelector(".vzcX").onclick = cierraChat; cV.onclick = function () { cambia(); };
        cW.querySelector("form").onsubmit = function (e) { e.preventDefault(); cEnv(cI.value); };
        var Q = cW.querySelector(".vzcQ"); CQ.forEach(function (t) { var b = document.createElement("button"); b.type = "button"; b.textContent = t; b.onclick = function () { cEnv(t); }; Q.appendChild(b); });
        cMsg("vzP", "¡Hola! Soy Pizzerito 🍕 Pregúntame lo que quieras: precios, tamaños, domicilios, horarios o premios. Para pedir, arma tu pizza aquí mismo en el menú.");
        rot();
      }
      tip.classList.remove("on"); cW.classList.add("on"); cAb = true;
    } catch (e) {}
  }
  rot();
  try { if (!on && !localStorage.getItem("pg_voz_tip")) { localStorage.setItem("pg_voz_tip", "1"); setTimeout(function () { di("Toca mi carita, arriba, y pregúntame lo que quieras. También te ayudo con voz."); }, 1500); } } catch (e) {}
  function env(nombre, antes, despues) {
    var f = window[nombre]; if (typeof f !== "function") return;
    window[nombre] = function () { var a = null, r; try { a = antes ? antes.apply(null, arguments) : null; } catch (e) {} r = f.apply(this, arguments); try { despues(a, arguments); } catch (e) {} return r; };
  }
  function mas() { try { var L = pizzasDe(P.t).filter(function (p) { return !p.combo && p.n > P.n; }).sort(function (x, y) { return x.n - y.n; }); if (L.length && L[0].pr > P.pr) return " Por " + pl(L[0].pr - P.pr) + " más la llevas " + (L[0].n >= 99 ? "full ingredientes" : "de " + L[0].n + " ingredientes") + "."; } catch (e) {} return ""; }
  function intro() { var need = necesarios(); return P.nom + ". " + (need ? "Escoge " + need + (need === 1 ? " ingrediente" : " ingredientes") + "; el queso ya va incluido." : "Escoge todos los ingredientes que quieras.") + mas(); }
  function kIng() { var n = necesarios(); return n === 2 ? "ing2" : n === 3 ? "ing3" : n === 4 ? "ing4" : n === 0 ? "ingfull" : "ing"; }
  /* 28 dic 2026 (Aníbal): al cambiar de tamaño (o al abrir una pizza que ya trae ingredientes) Pizzerito no vuelve a decir «escoge 2 ingredientes» si ya están escogidos:
     si ya están completos dice «¡Listo!», si faltan algunos dice cuántos faltan, y solo si no hay ninguno dice cuántos escoger. */
  function listo() { var T = TAM[P.t], t = "¡Listo, ya tienes tus ingredientes!", g = !!(T.sinCosto && !(S.m[0].gratis || []).length), bo = !!(T.borde && (!S.borde || S.borde === "Sin borde" || S.borde === "Con borde")); if (g) t += " Puedes sumarle 2 sin costo."; /* 28 dic 2026, 9:32 pm (Aníbal): ya no se nombran los bordes (quedaba largo y repetitivo): el borde se abre solo con sus opciones a la vista */ if (bo) t += " Ahora escoge tu borde."; di(t, bo ? (g ? "borde4" : "borde0") : g ? "listo4" : "listo0"); }   /* 27 dic 2026 (Aníbal): no se dice «borde relleno»: el borde de queso lo traen todas */
  function kFalta(f) { var m = /faltan? (\d+) ingrediente/.exec(String(f || "")), k = m ? "falta" + m[1] : ""; return VF[k] ? k : "faltaing"; }
  function guia() { var f = "", ten = 0; try { f = falta(); ten = cuenta(S.m[0].ing) + (S.mitad ? cuenta(S.m[1].ing) : 0); } catch (e) { di(intro(), kIng()); return; } if (!ten) di(intro(), kIng()); else if (!f) listo(); else di(P.nom + ". " + f + ".", kFalta(f)); }
  env("abrirProd", null, function () { if (!P) return; if (P.t) guia(); else if (P.sab) di(VF.sabor, "sabor"); });
  env("cambiarTam", function () { return P ? P.id : ""; }, function (a) { if (P && P.t && P.id !== a) guia(); });
  /* 29 dic 2026: como el renglón se queda puesto, se pone al día en silencio para que nunca diga algo viejo */
  function callado(t) { try { if (tip.classList.contains("on")) { tip.querySelector("span").textContent = t; ponTip(); } } catch (e) {} }
  function sigue() { try { if (P && P.t && ABIERTA !== "beb") { var f = falta(); callado(f ? f + "." : "¡Listo! Toca el botón amarillo para agregarla a tu pedido."); } } catch (e) {} }
  env("tBeb", null, sigue);
  env("quitar", null, function () { if (!carrito.length) tip.classList.remove("on"); });
  env("tIng", function () { return falta(); }, function (a) {
    if (!P || !P.t) return; var f = falta();
    if (a && !f) listo(); else if (f) callado(f + ".");
  });
  env("tBorde", null, function () { try { if (P && P.t && ABIERTA === "beb") diS("¿Algo de tomar? Escoge tu bebida, o toca «Sin bebida».", "tomar"); else sigue(); } catch (e) {} });
  env("aviso", null, function (a, args) { if (args && args[0]) { var t = String(args[0]); di(t, /^Ya escogiste/.test(t) ? "yaesc" : /^Máximo 2/.test(t) ? "max2" : ""); } });
  env("agregar", function () { var f = ""; try { f = falta(); } catch (e) {} return { n: carrito.length, f: f }; }, function (a) {
    if (a && a.f) { di(a.f + ".", P && P.t ? kFalta(a.f) : P && P.sab ? "sabor" : ""); return; }
    if (!a || carrito.length <= a.n) return; var hayBeb = (typeof SINBEB !== "undefined" && SINBEB) || carrito.some(function (i) { var p = prodPorId(i.id); return p && (!p.t || p.combo); });
    di(hayBeb ? VF.agregada : VF.beber, hayBeb ? "agregada" : "beber");
  });
  env("abrirSug", null, function () { if (P && P.t) di(VF.sug, "sug"); });
  env("abrirCarrito", function () { return Date.now() - tD; }, function (a) { if (carrito.length && a > 3000) di(VF.carrito, "carrito"); });
  env("repetir", null, function () { if (carrito.length) di(VF.repetir, "repetir"); });
  env("pedirDeNuevo", null, function () { if (carrito.length) di(VF.repetir, "repetir"); });
  env("waPedido", null, function () { di(VF.enviado, "enviado"); });
})();
