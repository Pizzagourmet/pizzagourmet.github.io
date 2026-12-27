/* 27 dic 2026 (Aníbal): PRUEBA de voz en el menú web. Solo se carga con el link de prueba (?voz=1); el menú normal no la trae.
   Pizzerito guía y sugiere, escrito y hablado. La voz es la del celular (no gasta créditos) y empieza APAGADA: habla solo si el cliente toca el botón.
   No cambia precios, carrito ni envío: solo mira lo que pasa y dice una frase. */
(function () {
  if (window.__pgVoz) return; window.__pgVoz = 1;
  try { if (typeof CAJA !== "undefined" && CAJA) return; } catch (e) {}
  var on = false; try { on = localStorage.getItem("pg_voz_on") === "1"; } catch (e) {}
  var st = document.createElement("style");
  st.textContent = "#vzB{position:fixed;left:10px;bottom:88px;z-index:99990;display:flex;flex-direction:column;gap:8px;align-items:flex-start}#vzB button{font:800 14px system-ui,sans-serif;border:0;border-radius:999px;padding:11px 15px;box-shadow:0 4px 14px rgba(0,0,0,.35);text-decoration:none;cursor:pointer}#vzOn{background:#111;color:#fff}#vzOn.si{background:#FFD200;color:#111}#vzT{position:fixed;left:10px;right:10px;top:10px;z-index:99991;background:#111;color:#fff;border:2px solid #FFD200;border-radius:16px;padding:12px 36px 12px 62px;font:700 15px/1.35 system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.45);display:none;min-height:60px;max-width:560px;margin:0 auto}#vzT.on{display:block}#vzT img{position:absolute;left:10px;top:9px;width:42px;height:42px;border-radius:50%;background:#FFD200;object-fit:cover}#vzT b{position:absolute;right:8px;top:4px;font-size:18px;padding:4px 8px;cursor:pointer;color:#aaa}";
  document.head.appendChild(st);
  var box = document.createElement("div"); box.id = "vzB";
  box.innerHTML = '<button id="vzOn" aria-pressed="false"></button>';   /* 27 dic 2026 (Aníbal): se quitó el botón «Pedir por audio» que mandaba a WhatsApp: sobra */
  var tip = document.createElement("div"); tip.id = "vzT"; tip.setAttribute("aria-live", "polite"); tip.innerHTML = '<img src="pizzerito.webp" alt=""><b role="button" aria-label="Cerrar">✕</b><span></span>';
  document.body.appendChild(box); document.body.appendChild(tip);
  var bOn = document.getElementById("vzOn"), tm = 0, vz = null;
  function rot() { bOn.textContent = on ? "🔊 Pizzerito te habla" : "🔈 Que Pizzerito me ayude"; bOn.className = on ? "si" : ""; bOn.setAttribute("aria-pressed", on ? "true" : "false"); }
  function elige() { try { var L = speechSynthesis.getVoices().filter(function (v) { return /^es/i.test(v.lang); }), pr = ["es-CO", "es-US", "es-MX", "es-419", "es"]; for (var i = 0; i < pr.length; i++) { var f = L.filter(function (v) { return v.lang.replace("_", "-").indexOf(pr[i]) === 0; }); if (f.length) { vz = f[0]; return; } } vz = L[0] || null; } catch (e) {} }
  try { elige(); speechSynthesis.onvoiceschanged = elige; } catch (e) {}
  function pl(n) { return "$" + Math.round(n).toLocaleString("es-CO"); }
  /* 27 dic 2026 (Aníbal): 5 frases fijas suenan con la voz de Pizzerito (audios guardados en el worker); si el audio no carga, habla la voz del celular */
  var VB = "https://pizzerito.soyanibaldiaz.workers.dev/pedir/vozmenu/", VF = { hola: "¡Hola! Soy Pizzerito. Escoge el tamaño de tu pizza y yo te voy guiando.", ing: "Escoge tus ingredientes. El queso ya va incluido.", listo2: "¡Listo, ya tienes tus ingredientes! El borde de queso ya va incluido. Si quieres, pídelo extra queso, queso y arequipe, o queso y bocadillo.", beber: "¡Agregada! ¿Algo de tomar? En tu pedido puedes sumar la bebida antes de enviarlo.", agregada: "¡Agregada! Revisa tu pedido y completa tus datos para el envío." }, au = null;
  function celu(t) { try { if (!("speechSynthesis" in window)) return; speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t.replace(/\$(\d[\d.]*)/g, "$1 pesos").replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, "")); u.lang = (vz && vz.lang) || "es-CO"; if (vz) u.voice = vz; speechSynthesis.speak(u); } catch (e) {} }
  function calla() { try { speechSynthesis.cancel(); } catch (e) {} try { if (au) { au.onerror = null; au.pause(); } } catch (e) {} }
  function di(t, k) {
    try {
      tip.querySelector("span").textContent = t; tip.classList.add("on"); clearTimeout(tm); tm = setTimeout(function () { tip.classList.remove("on"); }, 9000);
      if (!on) return; calla();
      if (k && VF[k]) { if (!au) au = new Audio(); var fb = function () { au.onerror = null; celu(VF[k]); }; au.onerror = fb; au.src = VB + k + ".mp3"; var pr = au.play(); if (pr && pr.catch) pr.catch(fb); return; }
      celu(t);
    } catch (e) {}
  }
  tip.querySelector("b").onclick = function () { tip.classList.remove("on"); calla(); };
  bOn.onclick = function () { on = !on; try { localStorage.setItem("pg_voz_on", on ? "1" : "0"); } catch (e) {} rot(); if (on) { di(VF.hola, "hola"); try { ["ing", "listo2", "beber", "agregada"].forEach(function (k) { fetch(VB + k + ".mp3").catch(function () {}); }); } catch (e) {} } else calla(); };
  rot();
  function env(nombre, antes, despues) {
    var f = window[nombre]; if (typeof f !== "function") return;
    window[nombre] = function () { var a = null, r; try { a = antes ? antes.apply(null, arguments) : null; } catch (e) {} r = f.apply(this, arguments); try { despues(a, arguments); } catch (e) {} return r; };
  }
  function mas() { try { var L = pizzasDe(P.t).filter(function (p) { return !p.combo && p.n > P.n; }).sort(function (x, y) { return x.n - y.n; }); if (L.length && L[0].pr > P.pr) return " Por " + pl(L[0].pr - P.pr) + " más la llevas " + (L[0].n >= 99 ? "full ingredientes" : "de " + L[0].n + " ingredientes") + "."; } catch (e) {} return ""; }
  function intro() { var need = necesarios(); return P.nom + ". " + (need ? "Escoge " + need + (need === 1 ? " ingrediente" : " ingredientes") + "; el queso ya va incluido." : "Escoge todos los ingredientes que quieras.") + mas(); }
  env("abrirProd", null, function () { if (P && P.t) di(intro(), "ing"); });
  env("cambiarTam", function () { return P ? P.id : ""; }, function (a) { if (P && P.t && P.id !== a) di(intro(), "ing"); });
  env("tIng", function () { return falta(); }, function (a) {
    if (!P || !P.t) return; var f = falta();
    if (a && !f) { var T = TAM[P.t], t = "¡Listo, ya tienes tus ingredientes!"; if (T.sinCosto && !(S.m[0].gratis || []).length) t += " Puedes sumarle 2 sin costo."; if (T.borde && (!S.borde || S.borde === "Sin borde" || S.borde === "Con borde")) t += " El borde de queso ya va incluido. Si quieres, pídelo extra queso, queso y arequipe o queso y bocadillo por " + pl(T.borde) + " más."; di(t, "listo2"); }   /* 27 dic 2026 (Aníbal): no se dice «borde relleno»: el borde de queso lo traen todas */
  });
  env("aviso", null, function (a, args) { if (args && args[0]) di(String(args[0])); });
  env("agregar", function () { return carrito.length; }, function (a) {
    if (carrito.length <= a) return; var hayBeb = carrito.some(function (i) { var p = prodPorId(i.id); return p && (!p.t || p.combo); });
    di(hayBeb ? VF.agregada : VF.beber, hayBeb ? "agregada" : "beber");
  });
})();
