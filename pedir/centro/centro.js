/* PIZZA GOURMET · Centro de Operaciones (26 dic 2026, Aníbal). Capa de diseño: usa los mismos datos y las mismas funciones del panel de pedidos web. */
(function(){
"use strict";
var IC={res:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',ped:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',dom:'<circle cx="5.5" cy="17.5" r="3"/><circle cx="18.5" cy="17.5" r="3"/><path d="M8.5 17.5h7M15 6h2l3 8M9 9h5l2 8.5M6 9l3 0M12 9l-3.5 8.5"/>',ent:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"/>',go:'<path d="M3 9h18l-1.5-5h-15ZM4 9v11h16V9M9 20v-6h6v6"/>',caja:'<rect x="4" y="12" width="16" height="8" rx="2"/><path d="M7 12V5h10v7M7 16h10"/>',est:'<path d="m3 17 6-6 4 4 8-8M15 7h6v6"/>',cfg:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>'};
var svg=function(p,c){return '<svg viewBox="0 0 24 24"'+(c?' class="'+c+'"':'')+'>'+p+'</svg>'};
var q=function(i){return document.getElementById(i)},el=function(t,a,h){var e=document.createElement(t);if(a)for(var k in a)e.setAttribute(k,a[k]);if(h!=null)e.innerHTML=h;return e};
var app=q("app"),wrap=document.querySelector("#app>.wrap");if(!app||!wrap)return;
if(!q("coToast"))document.body.appendChild(el("div",{id:"coToast"}));
document.body.classList.add("co");
var LS=function(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
if(LS("pg_co_dk")==="1")document.documentElement.classList.add("dk");
if(LS("pg_co_min")==="1"&&window.innerWidth>760)document.body.classList.add("min");
var ADM=!new URLSearchParams(location.search).get("sede");
/* estados con el nombre limpio (solo en esta vista) */
try{EST.programado="Programado";EST.cocina="En preparación";EST.asignado="Con domiciliario";EST.cobrado="Cobrado";EST.camino="En camino";EST.entregado="Entregado";EST.anulado="Anulado";EST.noentro="No entró a la caja";EST.cola="En cola"}catch(e){}
/* ---------- menú lateral ---------- */
var NAV=[["res","Resumen"],["ped","Pedidos web"],["dom","Domicilios"],["ent","Entregados y ruleta"],["go","Pizzerito Go",1],["caja","Caja de contingencia"],["est","Estadísticas",1]];
var side=el("aside",{id:"coSide"},'<div class="lg" title="Encoger o abrir el menú"><img src="https://pizzagourmet.github.io/pedir/logo.png" alt="Pizza Gourmet"><b>Pizza Gourmet<small>Centro de Operaciones</small></b></div><nav>'+NAV.map(function(n){return '<button class="nv" data-v="'+n[0]+'" title="'+n[1]+'">'+svg(IC[n[0]])+'<span>'+n[1]+'</span>'+(n[2]?'<em>Pronto</em>':'')+'</button>'}).join("")+'</nav><div class="pie"><div id="coCfg"></div><button class="nv" data-v="cfg" title="Configuración">'+svg(IC.cfg)+'<span>Configuración</span></button><div class="us"><i id="coAv">PG</i><div><b id="coUs">Pizza Gourmet</b><small id="coRol">Caja</small></div></div></div>');
document.body.appendChild(side);
var vista="ped";
function marca(v){vista=v;side.querySelectorAll("button.nv").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-v")===v)});var t={res:"Resumen",ped:"Pedidos web",dom:"Domicilios",ent:"Entregados y ruleta",caja:"Caja de contingencia"}[v];if(t)q("coTit").textContent=t}
function toast(t){var e=q("coToast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove("on")},2600)}
function ir(v){
 if(v==="cfg"){q("coCfg").classList.toggle("on");return}
 if(v==="go"){toast("Pizzerito Go: los premios del juego salen en la columna «Pizzerito Go!» y en «Entregados y ruleta». La vista propia viene pronto.");return}
 if(v==="est"){toast("Estadísticas: módulo en construcción.");return}
 if(v==="ent"){marca(v);verEnt();return}
 if(v==="caja"){marca(v);cerrarEnt();verCaja();return}
 cerrarEnt();cerrarCaja();marca(v);
 if(v==="dom")tipoSel("dom");else if(v==="ped")tipoSel("todos");
 if(v==="res")window.scrollTo({top:0,behavior:"smooth"});
}
side.addEventListener("click",function(e){var b=e.target.closest("button.nv");if(b){ir(b.getAttribute("data-v"));return}if(e.target.closest(".lg")){document.body.classList.toggle("min");LS("pg_co_min",document.body.classList.contains("min")?"1":"0")}});
/* ---------- encabezado ---------- */
var top=el("div",{id:"coTop"},'<h1 id="coTit">Pedidos web</h1><span id="coOn">En línea</span><span class="sp"></span>');
app.insertBefore(top,app.firstChild);
var ddF=q("ddF"),ddS=q("ddS"),son=q("sonido");
if(ddF)top.appendChild(ddF);
if(ddS)top.appendChild(ddS);
if(son){top.appendChild(son);var sIc='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';var sFix=function(){var act=/activo/i.test(son.textContent);son.innerHTML=sIc+(act?"":" Activar");son.title=act?"Sonido activo":"Activar el sonido de pedidos nuevos";son.style.borderColor=act?"#16A34A":""};sFix();son.addEventListener("click",function(){setTimeout(sFix,60)})}
var bell=el("button",{"class":"ib",id:"coBell",title:"Pedidos nuevos sin abrir"},'<svg viewBox="0 0 24 24"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg><u id="coBn"></u>');
var dk=el("button",{"class":"ib",title:"Modo claro u oscuro"},'<svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>');
var fs=el("button",{"class":"ib",title:"Pantalla completa"},'<svg viewBox="0 0 24 24"><path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/></svg>');
top.appendChild(bell);top.appendChild(dk);top.appendChild(fs);
dk.onclick=function(){var on=document.documentElement.classList.toggle("dk");LS("pg_co_dk",on?"1":"0")};
fs.onclick=function(){try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen()}catch(e){toast("Este equipo no deja poner pantalla completa.")}};
bell.onclick=function(){var n=0;try{n=nuevos.size}catch(e){}toast(n?(n+(n===1?" pedido nuevo":" pedidos nuevos")+" sin abrir (están resaltados en azul)."):"No hay pedidos nuevos sin abrir.")};
/* configuración: los mismos botones que ya tenía el panel */
["ctk","ctg"].forEach(function(id){var b=q(id);if(b)q("coCfg").appendChild(b)});
/* usuario */
if(ADM){q("coAv").textContent="AD";q("coUs").textContent="Aníbal Díaz";q("coRol").textContent="Dirección"}else{var sdu=new URLSearchParams(location.search).get("sede");q("coAv").textContent=String(sdu||"PG").slice(0,2).toUpperCase();q("coUs").textContent=(typeof SN!=="undefined"&&SN[sdu])||"Sede";q("coRol").textContent="Caja"}
/* ---------- indicadores y sedes ---------- */
var kpi=el("section",{id:"coKpi","class":"coSk"},'<svg class="pz" viewBox="0 0 170 150"><path d="M-10 20 C60 -10 120 30 150 110 L20 150 Z"/><path d="M-6 34 C52 10 104 44 130 112"/><circle cx="38" cy="62" r="11"/><circle cx="84" cy="96" r="12"/><circle cx="34" cy="112" r="9"/><circle cx="74" cy="48" r="4"/><circle cx="112" cy="118" r="5"/></svg><div><small>Ventas totales</small><b id="k1">—</b></div><div><small>Pedidos</small><b id="k2">—</b></div><div><small>Activos</small><b id="k3">—</b></div><div><small>Anulados</small><b id="k4">—</b></div><div><small>Ticket promedio</small><b id="k5">—</b></div>');
var sedT=el("div",{id:"coSedT"},'<h2>Ventas por sede</h2><a id="coTodas">Ver todas las sedes</a>');
var sedes=el("section",{id:"coSedes"});
app.insertBefore(kpi,wrap);app.insertBefore(sedT,wrap);app.insertBefore(sedes,wrap);
var coSel="";
q("coTodas").onclick=function(){coSel="";try{SOPEN=new Set(SK);localStorage.setItem("pg_panel_abiertas",JSON.stringify(SK))}catch(e){}pintar()};
sedes.addEventListener("click",function(e){var c=e.target.closest(".coSd");if(!c)return;var k=c.getAttribute("data-k");if(c.classList.contains("off")){try{tSede(k)}catch(x){toast("Esa sede no está escogida arriba, en el botón de sedes.")}return}coSel=coSel===k?"":k;try{SOPEN=new Set(coSel?[coSel]:SK)}catch(x){}pintar();if(coSel)wrap.scrollIntoView({behavior:"smooth",block:"start"})});
/* buscador */
var barra=wrap.querySelector(".barra"),inp=el("input",{id:"coQ",type:"search",placeholder:"Buscar pedido, cliente, celular o mesa",autocomplete:"off"});
if(barra){var rs=q("res");barra.insertBefore(inp,rs||null)}
var nrm=function(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")};
inp.addEventListener("input",function(){busca()});
function busca(){var t=nrm(inp.value).trim(),ds=t.replace(/\D/g,"");document.querySelectorAll("#lista tr.f").forEach(function(tr){var x=tr.__x,ok=!t;if(!ok){var s=nrm(tr.textContent)+" "+(x?nrm(x.code+" "+(x.cliente||"")+" "+(x.mesa?"mesa "+x.mesa+" m"+x.mesa:"")):"");ok=s.indexOf(t)>=0||(ds.length>=4&&x&&String(x.cel||"").indexOf(ds)>=0)}tr.style.display=ok?"":"none"})}
function plataC(n){return "$"+Math.round(+n||0).toLocaleString("es-CO")}
function chispa(L){if(L.length<2)return "";var s=0,pts=[],t0=L[0].t,t1=L[L.length-1].t||t0+1,tot=L.reduce(function(a,x){return a+(+x.total||0)},0)||1;L.forEach(function(x){s+=(+x.total||0);pts.push([(x.t-t0)/((t1-t0)||1)*100,40-(s/tot)*34])});var d="M0 40 "+pts.map(function(p){return "L"+p[0].toFixed(1)+" "+p[1].toFixed(1)}).join(" ");return '<svg class="sk" viewBox="0 0 100 42" preserveAspectRatio="none"><path d="'+d+' L100 42 L0 42Z" fill="rgba(255,204,0,.18)"/><path d="'+d+'" fill="none" stroke="#FFCC00" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>'}
var ult=0;
function coPinta(){
 ult=Date.now();kpi.classList.remove("coSk");
 var vp=(q("vpr")||{}).checked,base=(datos||[]).filter(function(x){return vp||!x.prueba});
 var varias=false;try{varias=SED.length>1}catch(e){}
 if(coSel&&(!varias||SED.indexOf(coSel)<0))coSel="";
 var vis=coSel?base.filter(function(x){return x.sede===coSel}):base;
 var val=vis.filter(function(x){return x.est!=="anulado"}),ventas=val.reduce(function(a,x){return a+(+x.total||0)},0);
 q("k1").textContent=plataC(ventas);q("k2").textContent=val.length;q("k3").textContent=val.filter(function(x){return x.est!=="entregado"}).length;q("k4").textContent=vis.filter(function(x){return x.est==="anulado"}).length;q("k5").textContent=val.length?plataC(ventas/val.length):"$0";
 /* sedes: solo cuando el panel maneja varias */
 var mos=ADM&&typeof SK!=="undefined";sedT.style.display=sedes.style.display=mos?"":"none";
 if(mos){q("coTodas").classList.toggle("on",!!coSel);sedes.innerHTML=SK.map(function(k){var esta=SED.indexOf(k)>=0,L=base.filter(function(x){return x.sede===k&&x.est!=="anulado"}).sort(function(a,b){return a.t-b.t}),v=L.reduce(function(a,x){return a+(+x.total||0)},0);return '<div class="coSd'+(coSel===k?" on":"")+(esta?"":" off")+'" data-k="'+k+'" title="'+(esta?"Tocar para ver solo esta sede":"Sede sin escoger: tocar para agregarla")+'"><svg class="st" viewBox="0 0 24 24"><path d="M3 9h18l-1.5-5h-15ZM4 9v11h16V9M9 20v-6h6v6M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/></svg><svg class="ar" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg><b>'+(SN[k]||k)+'</b><strong>'+(esta?plataC(v):"—")+'</strong><small>'+(esta?L.length+(L.length===1?" pedido":" pedidos"):"sin escoger")+'</small>'+(esta?chispa(L):"")+'</div>'}).join("")}
 /* filas: tiempo transcurrido */
 var m={};(datos||[]).forEach(function(x){m[x.code]=x});var ah=Date.now();
 document.querySelectorAll("#lista tr.f").forEach(function(tr){var n=tr.querySelector(".num"),x=n&&m[n.textContent.trim()];tr.__x=x;if(!x)return;var fe=tr.querySelector("td.fe");if(!fe||fe.querySelector(".cot"))return;if(x.est==="entregado"||x.est==="anulado"||x.est==="programado")return;var mi=Math.max(0,Math.round((ah-x.t)/60000));if(mi>24*60)return;var c=mi<=20?"t0":mi<=30?"t1":mi<=40?"t2":"t3";fe.insertAdjacentHTML("beforeend",'<span class="cot '+c+'" title="Tiempo desde que entró el pedido">'+(mi<60?mi+" min":Math.floor(mi/60)+" h "+(mi%60)+" min")+'</span>')});
 var th=document.querySelector("#app>.wrap>table>thead th:nth-child(2)");if(th)th.textContent="HORA · MESA · TIEMPO";
 var nn=0;try{nn=nuevos.size}catch(e){}var bn=q("coBn");bn.textContent=nn;bn.classList.toggle("on",nn>0);
 if(inp.value)busca();
 if(vista==="dom"&&typeof tipoF!=="undefined"&&tipoF!=="dom")marca("ped");else if(vista==="ped"&&typeof tipoF!=="undefined"&&tipoF==="dom")marca("dom");
}
/* se engancha al pintar del panel: cada vez que el panel se actualiza, se actualiza esta capa */
var _p=window.pintar;window.pintar=function(){var r=_p.apply(this,arguments);try{coPinta()}catch(e){console.log("centro",e)}return r};
try{pintar=window.pintar}catch(e){}
marca("ped");
setInterval(function(){var o=q("coOn"),hist=false;try{hist=rango()[1]!==hoyF()}catch(e){}if(hist){o.className="his";o.textContent="Fechas anteriores"}else if(ult&&Date.now()-ult>50000){o.className="off";o.textContent="Sin conexión"}else{o.className="";o.textContent="En línea"}if(ult&&q("app").style.display!=="none"&&!document.hidden){try{document.querySelectorAll("#lista .cot").forEach(function(c){c.remove()});coPinta()}catch(e){}}},30000);
/* Pizzerito IAsistente */
var fab=el("button",{id:"coFab",title:"Pizzerito IAsistente"},'<img src="https://pizzagourmet.github.io/pedir/pizzerito.webp" alt="Pizzerito IAsistente">');document.body.appendChild(fab);fab.onclick=function(){toast("Pizzerito IAsistente: muy pronto vas a poder preguntarle desde aquí.")};
try{if(typeof datos!=="undefined"&&datos&&datos.length)pintar()}catch(e){}
})();
