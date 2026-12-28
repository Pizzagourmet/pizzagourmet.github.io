/* 27 dic 2026 (Aníbal): PRUEBA de voz en el menú web. Solo se carga con el link de prueba (?voz=1); el menú normal no la trae.
   Pizzerito guía y sugiere, escrito y hablado. La voz es la del celular (no gasta créditos) y empieza APAGADA: habla solo si el cliente toca el botón.
   No cambia precios, carrito ni envío: solo mira lo que pasa y dice una frase. */
(function () {
  if (window.__pgVoz) return; window.__pgVoz = 1;
  try { if (typeof CAJA !== "undefined" && CAJA) return; } catch (e) {}
  var on = false; try { on = localStorage.getItem("pg_voz_on") === "1"; } catch (e) {}
  var st = document.createElement("style");
  st.textContent = ".vzR{position:relative;flex:0 0 auto;width:42px;height:42px;border-radius:50%;border:2px solid #555;background:#FFD200 url(pizzerito.webp) center/cover;padding:0;cursor:pointer;margin-left:6px}.vzR.si{border-color:#FFD200;box-shadow:0 0 0 3px rgba(255,210,0,.35)}.vzR i{position:absolute;right:-5px;bottom:-5px;width:20px;height:20px;border-radius:50%;background:#111;color:#fff;font:normal 11px/20px system-ui;text-align:center}.vzR.si i{background:#FFD200;color:#111}#vzT{position:fixed;left:10px;right:10px;top:66px;z-index:99991;background:#111;color:#fff;border:2px solid #FFD200;border-radius:16px;padding:12px 36px 12px 62px;font:700 15px/1.35 system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.45);display:none;min-height:60px;max-width:560px;margin:0 auto}#vzT.on{display:block}#vzT img{position:absolute;left:10px;top:9px;width:42px;height:42px;border-radius:50%;background:#FFD200;object-fit:cover}#vzT b{position:absolute;right:8px;top:4px;font-size:18px;padding:4px 8px;cursor:pointer;color:#aaa}";
  document.head.appendChild(st);
  /* 27 dic 2026 (Aníbal): el botón de Pizzerito queda fijo y sin estorbar: una carita redonda arriba, junto a los botones del encabezado, y otra en la barra de la pizza que se está armando (al lado de la ✕). Ya no flota sobre el menú. */
  var BT = [];
  function pone(donde, antes) { try { if (!donde) return; var b = document.createElement("button"); b.className = "vzR"; b.type = "button"; b.innerHTML = "<i></i>"; b.onclick = cambia; if (antes && antes.parentNode === donde) donde.insertBefore(b, antes); else donde.appendChild(b); BT.push(b); } catch (e) {} }
  pone(document.querySelector("header"), null);
  var tp = document.querySelector("#hProd .top"); pone(tp, tp && tp.querySelector(".x"));
  var tip = document.createElement("div"); tip.id = "vzT"; tip.setAttribute("aria-live", "polite"); tip.innerHTML = '<img src="pizzerito.webp" alt=""><b role="button" aria-label="Cerrar">✕</b><span></span>';
  document.body.appendChild(tip);
  var tm = 0, vz = null, tT = 0;
  document.addEventListener("pointerdown", function (e) { try { if (tip.classList.contains("on") && Date.now() - tT > 700 && !tip.contains(e.target)) tip.classList.remove("on"); } catch (x) {} }, true);
  function rot() { BT.forEach(function (b) { b.className = on ? "vzR si" : "vzR"; b.setAttribute("aria-pressed", on ? "true" : "false"); b.setAttribute("aria-label", on ? "Pizzerito te está hablando. Toca para apagar la voz" : "Que Pizzerito me ayude con voz"); b.firstChild.textContent = on ? "🔊" : "🔈"; }); }
  function elige() { try { var L = speechSynthesis.getVoices().filter(function (v) { return /^es/i.test(v.lang); }), pr = ["es-CO", "es-US", "es-MX", "es-419", "es"]; for (var i = 0; i < pr.length; i++) { var f = L.filter(function (v) { return v.lang.replace("_", "-").indexOf(pr[i]) === 0; }); if (f.length) { vz = f[0]; return; } } vz = L[0] || null; } catch (e) {} }
  try { elige(); speechSynthesis.onvoiceschanged = elige; } catch (e) {}
  function pl(n) { return "$" + Math.round(n).toLocaleString("es-CO"); }
  /* 27 dic 2026 (Aníbal): 5 frases fijas suenan con la voz de Pizzerito (audios guardados en el worker); si el audio no carga, habla la voz del celular */
  var VB = "https://pizzerito.soyanibaldiaz.workers.dev/pedir/vozmenu/", VF = { hola: "¡Hola! Soy Pizzerito. Escoge el tamaño de tu pizza y yo te voy guiando.", ing: "Escoge tus ingredientes. El queso ya va incluido.", listo2: "¡Listo, ya tienes tus ingredientes! El borde de queso ya va incluido. Si quieres, pídelo extra queso, queso y arequipe, o queso y bocadillo.", beber: "¡Agregada! ¿Algo de tomar? En tu pedido puedes sumar la bebida antes de enviarlo.", agregada: "¡Agregada! Revisa tu pedido y completa tus datos para el envío.",
    /* 27 dic 2026 (Aníbal): audios completos para montarlo: cada momento del pedido tiene su frase con la voz de Pizzerito */
    ing2: "Escoge dos ingredientes. El queso ya va incluido.", ing3: "Escoge tres ingredientes. El queso ya va incluido.", ing4: "Escoge cuatro ingredientes. El queso ya va incluido.", ingfull: "Escoge todos los ingredientes que quieras.",
    listo0: "¡Listo, ya tienes tus ingredientes!", listo3: "¡Listo, ya tienes tus ingredientes! Puedes sumarle dos sin costo. El borde de queso ya va incluido. Si quieres, pídelo extra queso, queso y arequipe, o queso y bocadillo.", listo4: "¡Listo, ya tienes tus ingredientes! Puedes sumarle dos sin costo.",
    yaesc: "Ya escogiste todos tus ingredientes. Quita uno para cambiarlo.", max2: "Máximo dos sin costo.", faltaing: "Todavía te faltan ingredientes por escoger.", sabor: "Escoge el sabor.",
    /* 28 dic 2026 (Aníbal): la voz también dice cuántos faltan */
    falta1: "Te falta un ingrediente.", falta2: "Te faltan dos ingredientes.", falta3: "Te faltan tres ingredientes.", falta4: "Te faltan cuatro ingredientes.", falta5: "Te faltan cinco ingredientes.", falta6: "Te faltan seis ingredientes.",
    sug: "¡Buena elección! Esta pizza ya viene armada. Si quieres, cámbiale lo que gustes.", carrito: "Este es tu pedido. Elige si es a domicilio o para recoger, y completa tus datos.", repetir: "¡Listo! Te cargué tu último pedido. Revísalo y envíalo.", enviado: "¡Pedido recibido! Toca el botón para recibir la confirmación por WhatsApp." }, au = null, tD = 0;
  function celu(t) { try { if (!("speechSynthesis" in window)) return; speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t.replace(/\$(\d[\d.]*)/g, "$1 pesos").replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, "")); u.lang = (vz && vz.lang) || "es-CO"; if (vz) u.voice = vz; speechSynthesis.speak(u); } catch (e) {} }
  function calla() { try { speechSynthesis.cancel(); } catch (e) {} try { if (au) { au.onerror = null; au.pause(); } } catch (e) {} }
  function di(t, k) {
    try {
      tip.querySelector("span").textContent = t; tip.classList.add("on"); tT = tD = Date.now(); clearTimeout(tm); tm = setTimeout(function () { tip.classList.remove("on"); }, 20000);   /* 27 dic 2026 (Aníbal): la ayuda escrita se queda hasta que el cliente toque otra cosa (o 20 s), para que alcance a leerla sin que estorbe */
      if (!on) return; calla();
      if (k && VF[k]) { if (!au) { au = new Audio(); au.addEventListener("play", function () { if (window.pgMusBaja) window.pgMusBaja(1); }); ["ended", "pause", "error"].forEach(function (e) { au.addEventListener(e, function () { if (window.pgMusBaja) window.pgMusBaja(0); }); }); } var fb = function () { au.onerror = null; celu(VF[k]); }; au.onerror = fb; au.src = VB + k + ".mp3"; var pr = au.play(); if (pr && pr.catch) pr.catch(fb); return; }
      celu(t);
    } catch (e) {}
  }
  tip.querySelector("b").onclick = function () { tip.classList.remove("on"); calla(); };
  function cambia() { on = !on; try { localStorage.setItem("pg_voz_on", on ? "1" : "0"); } catch (e) {} rot(); if (on) { di(VF.hola, "hola"); try { Object.keys(VF).filter(function (k) { return k !== "hola"; }).forEach(function (k) { fetch(VB + k + ".mp3").catch(function () {}); }); } catch (e) {} } else calla(); }
  rot();
  try { if (!on && !localStorage.getItem("pg_voz_tip")) { localStorage.setItem("pg_voz_tip", "1"); setTimeout(function () { di("Toca mi carita, arriba, y te ayudo a armar tu pizza con voz."); }, 1500); } } catch (e) {}
  function env(nombre, antes, despues) {
    var f = window[nombre]; if (typeof f !== "function") return;
    window[nombre] = function () { var a = null, r; try { a = antes ? antes.apply(null, arguments) : null; } catch (e) {} r = f.apply(this, arguments); try { despues(a, arguments); } catch (e) {} return r; };
  }
  function mas() { try { var L = pizzasDe(P.t).filter(function (p) { return !p.combo && p.n > P.n; }).sort(function (x, y) { return x.n - y.n; }); if (L.length && L[0].pr > P.pr) return " Por " + pl(L[0].pr - P.pr) + " más la llevas " + (L[0].n >= 99 ? "full ingredientes" : "de " + L[0].n + " ingredientes") + "."; } catch (e) {} return ""; }
  function intro() { var need = necesarios(); return P.nom + ". " + (need ? "Escoge " + need + (need === 1 ? " ingrediente" : " ingredientes") + "; el queso ya va incluido." : "Escoge todos los ingredientes que quieras.") + mas(); }
  function kIng() { var n = necesarios(); return n === 2 ? "ing2" : n === 3 ? "ing3" : n === 4 ? "ing4" : n === 0 ? "ingfull" : "ing"; }
  /* 28 dic 2026 (Aníbal): al cambiar de tamaño (o al abrir una pizza que ya trae ingredientes) Pizzerito no vuelve a decir «escoge 2 ingredientes» si ya están escogidos:
     si ya están completos dice «¡Listo!», si faltan algunos dice cuántos faltan, y solo si no hay ninguno dice cuántos escoger. */
  function listo() { var T = TAM[P.t], t = "¡Listo, ya tienes tus ingredientes!", g = !!(T.sinCosto && !(S.m[0].gratis || []).length), bo = !!(T.borde && (!S.borde || S.borde === "Sin borde" || S.borde === "Con borde")); if (g) t += " Puedes sumarle 2 sin costo."; if (bo) t += " El borde de queso ya va incluido. Si quieres, pídelo extra queso, queso y arequipe o queso y bocadillo por " + pl(T.borde) + " más."; di(t, g && bo ? "listo3" : bo ? "listo2" : g ? "listo4" : "listo0"); }   /* 27 dic 2026 (Aníbal): no se dice «borde relleno»: el borde de queso lo traen todas */
  function kFalta(f) { var m = /faltan? (\d+) ingrediente/.exec(String(f || "")), k = m ? "falta" + m[1] : ""; return VF[k] ? k : "faltaing"; }
  function guia() { var f = "", ten = 0; try { f = falta(); ten = cuenta(S.m[0].ing) + (S.mitad ? cuenta(S.m[1].ing) : 0); } catch (e) { di(intro(), kIng()); return; } if (!ten) di(intro(), kIng()); else if (!f) listo(); else di(P.nom + ". " + f + ".", kFalta(f)); }
  env("abrirProd", null, function () { if (!P) return; if (P.t) guia(); else if (P.sab) di(VF.sabor, "sabor"); });
  env("cambiarTam", function () { return P ? P.id : ""; }, function (a) { if (P && P.t && P.id !== a) guia(); });
  env("tIng", function () { return falta(); }, function (a) {
    if (!P || !P.t) return; var f = falta();
    if (a && !f) listo();
  });
  env("aviso", null, function (a, args) { if (args && args[0]) { var t = String(args[0]); di(t, /^Ya escogiste/.test(t) ? "yaesc" : /^Máximo 2/.test(t) ? "max2" : ""); } });
  env("agregar", function () { var f = ""; try { f = falta(); } catch (e) {} return { n: carrito.length, f: f }; }, function (a) {
    if (a && a.f) { di(a.f + ".", P && P.t ? kFalta(a.f) : P && P.sab ? "sabor" : ""); return; }
    if (!a || carrito.length <= a.n) return; var hayBeb = carrito.some(function (i) { var p = prodPorId(i.id); return p && (!p.t || p.combo); });
    di(hayBeb ? VF.agregada : VF.beber, hayBeb ? "agregada" : "beber");
  });
  env("abrirSug", null, function () { if (P && P.t) di(VF.sug, "sug"); });
  env("abrirCarrito", function () { return Date.now() - tD; }, function (a) { if (carrito.length && a > 3000) di(VF.carrito, "carrito"); });
  env("repetir", null, function () { if (carrito.length) di(VF.repetir, "repetir"); });
  env("pedirDeNuevo", null, function () { if (carrito.length) di(VF.repetir, "repetir"); });
  env("waPedido", null, function () { di(VF.enviado, "enviado"); });
})();
