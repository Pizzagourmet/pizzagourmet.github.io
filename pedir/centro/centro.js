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
var NAV=[["res","Resumen"],["ped","Pedidos web"],["dom","Domicilios"],["ent","Entregados y ruleta"],["go","Pizzerito Go",1],["caja","Caja de contingencia"],["est","Estadísticas"]];
var side=el("aside",{id:"coSide"},'<div class="lg" title="Encoger o abrir el menú"><img src="https://pizzagourmet.github.io/pedir/logo.png" alt="Pizza Gourmet"><b>Pizza Gourmet<small>Centro de Operaciones</small></b></div><nav>'+NAV.map(function(n){return '<button class="nv" data-v="'+n[0]+'" title="'+n[1]+'">'+svg(IC[n[0]])+'<span>'+n[1]+'</span>'+(n[2]?'<em>Pronto</em>':'')+'</button>'}).join("")+'</nav><div class="pie"><div id="coCfg"></div><button class="nv" data-v="cfg" title="Configuración">'+svg(IC.cfg)+'<span>Configuración</span></button><div class="us"><i id="coAv">PG</i><div><b id="coUs">Pizza Gourmet</b><small id="coRol">Caja</small></div></div></div>');
document.body.appendChild(side);
var vista="ped";
function marca(v){vista=v;side.querySelectorAll("button.nv").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-v")===v)});var t={res:"Resumen",ped:"Pedidos web",dom:"Domicilios",ent:"Entregados y ruleta",caja:"Caja de contingencia"}[v];if(t)q("coTit").textContent=t}
function toast(t){var e=q("coToast");e.textContent=t;e.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove("on")},2600)}
function ir(v){
 if(v==="cfg"){q("coCfg").classList.toggle("on");return}
 if(v==="go"){toast("Pizzerito Go: los premios del juego salen en la columna «Pizzerito Go!» y en «Entregados y ruleta». La vista propia viene pronto.");return}
 if(v==="est"){if(!ADM){toast("Estadísticas es de la vista de dirección.");return}eAbre();return}
 document.body.classList.remove("est");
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
 var m={};(datos||[]).forEach(function(x){m[x.code]=x});var ah=Date.now(),hist=false;try{hist=rango()[1]!==hoyF()}catch(e){}   /* 27 dic 2026: en fechas anteriores no se muestra el tiempo transcurrido */
 document.querySelectorAll("#lista tr.f").forEach(function(tr){var n=tr.querySelector(".num"),x=n&&m[n.textContent.trim()];tr.__x=x;if(!x)return;var fe=tr.querySelector("td.fe");if(!fe||fe.querySelector(".cot"))return;if(hist||x.est==="entregado"||x.est==="anulado"||x.est==="programado")return;var mi=Math.max(0,Math.round((ah-x.t)/60000));if(mi>24*60)return;var c=mi<=20?"t0":mi<=30?"t1":mi<=40?"t2":"t3";fe.insertAdjacentHTML("beforeend",'<span class="cot '+c+'" title="Tiempo desde que entró el pedido">'+(mi<60?mi+" min":Math.floor(mi/60)+" h "+(mi%60)+" min")+'</span>')});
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
/* ================= ESTADÍSTICAS (26 dic 2026, Aníbal) — fase 1 =================
   Sale SOLO de los pedidos reales del panel (menú web y Pizzerito). No inventa nada: lo que todavía no
   tiene conexión con la caja (Odoo) lo dice claro. Solo se ve en la vista de dirección (sin ?sede). */
var E={k:"7",d:"",h:"",sede:"",mod:"",pago:"",tab:"gen",act:[],ant:[],ok:false,cargando:false,ord:"v"};
var eBox=el("section",{id:"coEst"},'<p class="sub">Pedidos web · Vista de dirección</p><div id="eFil"></div><div id="eTabs"></div><div id="eCont"></div>');
wrap.parentNode.insertBefore(eBox,wrap);
var ETAB=[["gen","General"],["sed","Sedes"],["cli","Clientes"],["pro","Productos"],["dom","Domicilios"],["hor","Horarios"],["fid","Fidelización"],["ia","Pizzerito IA"]];
var ERAP=[["hoy","Hoy"],["ayer","Ayer"],["sem","Esta semana"],["sema","Semana anterior"],["7","Últimos 7 días"],["30","Últimos 30 días"],["mes","Este mes"],["mesa","Mes pasado"],["otro","Elegir fechas"]];
var esc2=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
function eSum(f,n){var d=new Date(f+"T12:00:00Z");d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)}
function eDias(a,b){return Math.round((Date.parse(b+"T12:00:00Z")-Date.parse(a+"T12:00:00Z"))/864e5)+1}
function eRango(){var h=hoyF();if(E.k==="hoy")return[h,h];if(E.k==="ayer")return[eSum(h,-1),eSum(h,-1)];if(E.k==="sem"||E.k==="sema"){var dw=(new Date(h+"T12:00:00Z").getUTCDay()+6)%7,lu=eSum(h,-dw);return E.k==="sem"?[lu,h]:[eSum(lu,-7),eSum(lu,-1)]}if(E.k==="7")return[eSum(h,-6),h];if(E.k==="30")return[eSum(h,-29),h];if(E.k==="mes")return[h.slice(0,8)+"01",h];if(E.k==="mesa"){var f=eSum(h.slice(0,8)+"01",-1);return[f.slice(0,8)+"01",f]}var a=E.d||h,b=E.h||h;if(a>b){var t=a;a=b;b=t}if(b>h)b=h;if(eDias(a,b)>62)a=eSum(b,-61);return[a,b]}
function eAnt(){var r=eRango(),n=eDias(r[0],r[1]);return[eSum(r[0],-n),eSum(r[0],-1)]}
function eCorta(f){var m=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];return (+f.slice(8))+" "+m[+f.slice(5,7)-1]}
function eBog(t){return new Date((+t||0)-5*36e5)}
function eMod(x){var t=String(x.tipo||"");return t.indexOf("dom")===0?"dom":t.indexOf("recog")===0?"rec":"sede"}
var EMOD={dom:"Domicilio",rec:"Recoger en sede",sede:"Consumo en sede"};
function eFiltra(L){var vp=(q("vpr")||{}).checked;return (L||[]).filter(function(x){return (vp||!x.prueba)&&(!E.sede||x.sede===E.sede)&&(!E.mod||eMod(x)===E.mod)&&(!E.pago||ePago(x)===E.pago)})}
function ePago(x){var t=String(x.pago||"").trim();return t?t.charAt(0).toUpperCase()+t.slice(1).toLowerCase():"Sin dato"}
function eRes(L){var v=L.filter(function(x){return x.est!=="anulado"}),tot=v.reduce(function(a,x){return a+(+x.total||0)},0);return {val:v,ventas:tot,n:v.length,anu:L.length-v.length,tk:v.length?tot/v.length:0}}
function ePct(a,b){if(!b)return null;return (a-b)/b*100}
function eVar(a,b){var p=ePct(a,b);if(p==null)return '<span style="color:var(--t2)">sin dato anterior</span>';return '<span class="'+(p>=0?"up":"dn")+'">'+(p>=0?"▲ ":"▼ ")+Math.abs(p).toFixed(1).replace(".",",")+'%</span>'}
async function eTrae(r){var res=await fetch("/pedir/panel/datos?sede="+SED.join(",")+"&desde="+r[0]+"&hasta="+r[1],{headers:{"x-clave":clave}});var j=await res.json();if(!j||!j.ok)throw new Error((j&&j.error)||"error");return j.pedidos||[]}
async function eCarga(){if(E.cargando)return;E.cargando=true;E.ok=false;ePinta();var r=eRango(),a=eAnt();
 try{E.act=await eTrae(r);E.antOk=eDias(a[0],hoyF())<=62+eDias(r[0],r[1]);try{E.ant=await eTrae(a)}catch(e){E.ant=[];E.antOk=false}E.ok=true;E.err=""}catch(e){E.err="No se pudieron cargar los datos. Revise la conexión y toque «Actualizar».";E.act=[];E.ant=[]}
 E.cargando=false;ePinta()}
function eFilHtml(){var r=eRango(),varias=false;try{varias=SED.length>1}catch(e){}
 return '<select id="eK">'+ERAP.map(function(x){return '<option value="'+x[0]+'"'+(E.k===x[0]?" selected":"")+'>'+x[1]+'</option>'}).join("")+'</select>'+
 (E.k==="otro"?'<input type="date" id="eD" value="'+r[0]+'" max="'+hoyF()+'"><input type="date" id="eH" value="'+r[1]+'" max="'+hoyF()+'">':'<span style="color:var(--t2);font-weight:600">'+(r[0]===r[1]?eCorta(r[0]):eCorta(r[0])+" al "+eCorta(r[1]))+'</span>')+
 (varias?'<select id="eS"><option value="">Todas las sedes</option>'+SK.filter(function(k){return SED.indexOf(k)>=0}).map(function(k){return '<option value="'+k+'"'+(E.sede===k?" selected":"")+'>'+esc2(SN[k]||k)+'</option>'}).join("")+'</select>':'')+
 (function(){var m={};(E.act||[]).forEach(function(x){m[ePago(x)]=1});var K=Object.keys(m).sort();if(E.pago&&K.indexOf(E.pago)<0)K.push(E.pago);return K.length>1||E.pago?'<select id="eP"><option value="">Todos los medios de pago</option>'+K.map(function(k){return '<option value="'+esc2(k)+'"'+(E.pago===k?" selected":"")+'>'+esc2(k)+'</option>'}).join("")+'</select>':''})()+'<span class="ch">'+[["","Todo"],["dom","Domicilio"],["rec","Recoger"],["sede","En sede"]].map(function(m){return '<button data-m="'+m[0]+'" class="'+(E.mod===m[0]?"on":"")+'">'+m[1]+'</button>'}).join("")+'</span><span style="flex:1"></span><button id="eAct">Actualizar</button><button id="eCsv">Descargar Excel</button><button id="ePdf" class="pr">Imprimir / PDF</button>'}
function eBarras(F,fmt,vacio){if(!F.length)return '<div class="eVac">'+(vacio||"No hay datos en estas fechas.")+'</div>';var mx=Math.max.apply(null,F.map(function(f){return f[1]}))||1;return F.map(function(f,i){return '<div class="eBar'+(i===0?" top":"")+'"><span>'+esc2(f[0])+'</span><i><u style="width:'+Math.max(2,f[1]/mx*100).toFixed(1)+'%"></u></i><b>'+fmt(f[1])+'</b></div>'}).join("")}
function eDona(P){var tot=P.reduce(function(a,p){return a+p[1]},0);if(!tot)return '<div class="eVac">No hay datos en estas fechas.</div>';var C=["#FFCC00","#18181B","#A1A1AA","#E4E4E7"],a0=-Math.PI/2,s="";P.forEach(function(p,i){var f=p[1]/tot;if(f<=0)return;if(f>=0.9999){s+='<circle cx="60" cy="60" r="42" fill="none" stroke="'+C[i%4]+'" stroke-width="20"/>';return}var a1=a0+f*2*Math.PI,x0=60+42*Math.cos(a0),y0=60+42*Math.sin(a0),x1=60+42*Math.cos(a1),y1=60+42*Math.sin(a1);s+='<path d="M'+x0.toFixed(2)+' '+y0.toFixed(2)+' A42 42 0 '+(f>0.5?1:0)+' 1 '+x1.toFixed(2)+' '+y1.toFixed(2)+'" fill="none" stroke="'+C[i%4]+'" stroke-width="20"/>';a0=a1});
 return '<div class="eDo"><svg viewBox="0 0 120 120">'+s+'</svg><div class="lg">'+P.map(function(p,i){return '<div><i style="background:'+C[i%4]+'"></i>'+esc2(p[0])+'<b>'+(p[1]/tot*100).toFixed(1).replace(".",",")+'%</b></div>'}).join("")+'</div></div>'}
function eAgr(L,fk,fv){var m={};L.forEach(function(x){var k=fk(x);if(k==null||k==="")return;m[k]=(m[k]||0)+(fv?fv(x):1)});return Object.keys(m).map(function(k){return [k,m[k]]}).sort(function(a,b){return b[1]-a[1]})}
function eCel(x){var c=String(x.cel||"").replace(/\D/g,"").replace(/^57/,"");return c.length===10?c:""}
function eNec(t,que){return '<div class="eNec"><b>'+t+'</b><br>'+que+'</div>'}
function eKpis(A,B){var hayB=E.antOk;return '<div class="eG c4">'+[["Ventas",plataC(A.ventas),hayB?eVar(A.ventas,B.ventas):""],["Pedidos",A.n,hayB?eVar(A.n,B.n):""],["Ticket promedio",plataC(A.tk),hayB?eVar(A.tk,B.tk):""],["Anulados",A.anu,(A.n+A.anu)?"__T"+(A.anu/(A.n+A.anu)*100).toFixed(1).replace(".",",")+"% de los pedidos registrados":""]].map(function(k){return '<div class="eC"><div style="color:var(--t2);font-weight:600;font-size:14px">'+k[0]+'</div><div style="font-size:30px;font-weight:800;letter-spacing:-.02em;margin:4px 0">'+k[1]+'</div><div style="font-size:13px">'+(String(k[2]).indexOf("__T")===0?'<span style="color:var(--t2)">'+k[2].slice(3)+'</span>':k[2]+(k[2]?' <span style="color:var(--t2)">vs. periodo anterior</span>':''))+'</div></div>'}).join("")+'</div>'}
function eVista(){var L=eFiltra(E.act),P=eFiltra(E.ant),A=eRes(L),B=eRes(P),V=A.val,h="";
 if(!L.length&&E.tab!=="fid"&&E.tab!=="ia")return '<div class="eC eVac">No hay pedidos web en estas fechas'+(E.sede?" para esta sede":"")+'.</div>';
 var porSede=eAgr(V,function(x){return SN[x.sede]||x.sede},function(x){return +x.total||0});
 var porHora=eAgr(V,function(x){return eBog(x.t).getUTCHours()},function(x){return 1});
 if(E.tab==="gen"){
  var prod=eAgr(V.reduce(function(a,x){return a.concat((x.items||[]).map(function(i){return {n:String(i.n||"").replace(/[^\wáéíóúñü°+().,\/ -]/gi,"").trim(),q:+i.q||0}}))},[]),function(i){return i.n},function(i){return i.q});
  var hp=porHora[0],ms=porSede[0],obs=[];
  if(ms)obs.push(esc2(ms[0])+" es la sede con más venta por pedidos web: "+plataC(ms[1])+" ("+(A.ventas?(ms[1]/A.ventas*100).toFixed(0):0)+"% del total).");
  if(hp)obs.push("La hora con más pedidos es de "+eH(hp[0])+" a "+eH(+hp[0]+1)+" ("+hp[1]+" pedidos).");
  if(prod[0])obs.push("El producto más pedido es "+esc2(prod[0][0])+" ("+prod[0][1]+" unidades).");
  if(E.antOk&&B.ventas){var pv=ePct(A.ventas,B.ventas);obs.push("Frente al periodo anterior, la venta por pedidos web "+(pv>=0?"subió ":"bajó ")+Math.abs(pv).toFixed(1).replace(".",",")+"%.")}
  h=eKpis(A,B)+'<div class="eG c2"><div class="eC"><h3>Ventas por sede</h3>'+eBarras(porSede,plataC)+'</div><div class="eC ia"><h3>Lo más importante</h3><ul>'+(obs.length?obs.map(function(o){return "<li>"+o+"</li>"}).join(""):"<li>Todavía no hay suficientes pedidos para sacar conclusiones.</li>")+'</ul><div class="eMini" style="color:#52525B">Son cuentas sacadas de los pedidos reales de estas fechas. No son recomendaciones automáticas.</div></div></div>'+
   '<div class="eG c2b"><div class="eC"><h3>Cómo piden</h3>'+eDona(["dom","rec","sede"].map(function(m){return [EMOD[m],V.filter(function(x){return eMod(x)===m}).length]}))+'</div><div class="eC"><h3>Ventas por día</h3>'+eBarras(eAgr(V,function(x){return eBog(x.t).toISOString().slice(0,10)},function(x){return +x.total||0}).sort(function(a,b){return a[0]<b[0]?-1:1}).slice(-14).map(function(f){return [eCorta(f[0]),f[1]]}),plataC).replace(/eBar top/g,"eBar")+'</div></div>'+
   '<div class="eG c2b"><div class="eC"><h3>Ticket promedio por sede</h3>'+eBarras(SK.filter(function(k){return SED.indexOf(k)>=0}).map(function(k){var a=eRes(L.filter(function(x){return x.sede===k}));return [SN[k]||k,a.tk]}).filter(function(f){return f[1]>0}).sort(function(a,b){return b[1]-a[1]}),plataC)+'</div><div class="eC"><h3>Medios de pago</h3>'+eBarras(eAgr(V,ePago,function(x){return +x.total||0}),plataC)+'</div></div>'+
   eNec("Falta para tener toda la venta","Aquí salen solo los pedidos web (menú web y Pizzerito). La venta de las cajas, OlaClick y la separación por canal (Caja, Menú web propio, WhatsApp, OlaClick), las ventas digitales y el porcentaje de independencia digital necesitan la conexión con la caja (Odoo). Es la segunda parte.");
 }
 else if(E.tab==="sed"){
  var F=SK.filter(function(k){return SED.indexOf(k)>=0&&(!E.sede||E.sede===k)}).map(function(k){var a=eRes(L.filter(function(x){return x.sede===k})),b=eRes(P.filter(function(x){return x.sede===k}));return {k:k,a:a,b:b}}).sort(function(x,y){return y.a.ventas-x.a.ventas});
  h='<div class="eG c2"><div class="eC"><h3>Ranking de sedes</h3>'+F.map(function(f,i){return '<div class="eRk'+(i===0&&f.a.ventas?" top":"")+'"><span>'+(i+1)+'.</span>'+esc2(SN[f.k]||f.k)+'<b>'+plataC(f.a.ventas)+'</b></div>'}).join("")+'</div><div class="eC"><h3>Participación</h3>'+eDona(F.map(function(f){return [SN[f.k]||f.k,f.a.ventas]}))+'</div></div>'+
   '<div class="eC"><h3>Comparativo por sede</h3><div style="overflow-x:auto"><table class="eT"><tr><th>Sede</th><th class="n">Ventas</th><th class="n">Participación</th><th class="n">Pedidos</th><th class="n">Ticket</th><th class="n">Domicilios</th><th class="n">Anulados</th><th class="n">Periodo anterior</th><th class="n">Cambio</th></tr>'+F.map(function(f){return '<tr><td><b>'+esc2(SN[f.k]||f.k)+'</b></td><td class="n">'+plataC(f.a.ventas)+'</td><td class="n">'+(A.ventas?(f.a.ventas/A.ventas*100).toFixed(1).replace(".",",")+"%":"—")+'</td><td class="n">'+f.a.n+'</td><td class="n">'+plataC(f.a.tk)+'</td><td class="n">'+f.a.val.filter(function(x){return eMod(x)==="dom"}).length+'</td><td class="n">'+f.a.anu+((f.a.n+f.a.anu)?" ("+(f.a.anu/(f.a.n+f.a.anu)*100).toFixed(0)+"%)":"")+'</td><td class="n">'+(E.antOk?plataC(f.b.ventas):"—")+'</td><td class="n">'+(E.antOk?eVar(f.a.ventas,f.b.ventas):"—")+'</td></tr>'}).join("")+'</table></div></div>';
 }
 else if(E.tab==="cli"){
  var C={};V.forEach(function(x){var c=eCel(x),nom=nrm(x.cliente||"");if(!c||/consumidor final|^mesa\b/.test(nom))return;var o=C[c]||(C[c]={c:c,n:x.cliente||"",p:0,v:0});o.p++;o.v+=(+x.total||0)});
  var LC=Object.keys(C).map(function(k){return C[k]}),ant={};eRes(P).val.forEach(function(x){var c=eCel(x);if(c)ant[c]=1});
  var rec=LC.filter(function(c){return c.p>1}).length,vuel=LC.filter(function(c){return ant[c.c]}).length;
  h='<div class="eG c3">'+[["Clientes identificados",LC.length,"con celular, sin Consumidor final ni Mesa"],["Pidieron más de una vez",rec,LC.length?(rec/LC.length*100).toFixed(0)+"% de los clientes":""],["También pidieron en el periodo anterior",E.antOk?vuel:"—",E.antOk&&LC.length?(vuel/LC.length*100).toFixed(0)+"% de los clientes":""]].map(function(k){return '<div class="eC"><div style="color:var(--t2);font-weight:600;font-size:14px">'+k[0]+'</div><div style="font-size:30px;font-weight:800;margin:4px 0">'+k[1]+'</div><div class="eMini">'+k[2]+'</div></div>'}).join("")+'</div>'+
   '<div class="eC"><h3>Clientes que más compraron</h3><div style="overflow-x:auto"><table class="eT"><tr><th>#</th><th>Cliente</th><th>Celular</th><th class="n">Pedidos</th><th class="n">Compras</th><th class="n">Ticket</th></tr>'+LC.sort(function(a,b){return b.v-a.v}).slice(0,25).map(function(c,i){return '<tr><td>'+(i+1)+'</td><td><b>'+esc2(c.n||"—")+'</b></td><td>'+c.c+'</td><td class="n">'+c.p+'</td><td class="n">'+plataC(c.v)+'</td><td class="n">'+plataC(c.v/c.p)+'</td></tr>'}).join("")+'</table></div></div>'+
   eNec("Falta para tener todos los clientes","Clientes nuevos de verdad (primera compra en la historia), clientes que dejaron de comprar y los clientes de las cajas necesitan la conexión con la caja (Odoo). Aquí no se manda ningún mensaje a los clientes.");
 }
 else if(E.tab==="pro"){
  var IT={};V.forEach(function(x){(x.items||[]).forEach(function(i){var n=String(i.n||"").replace(/[^\wáéíóúñü°+().,\/ -]/gi,"").trim();if(!n)return;var o=IT[n]||(IT[n]={n:n,q:0,v:0});o.q+=(+i.q||0);o.v+=(+i.u||0)*(+i.q||0)})});
  var LP=Object.keys(IT).map(function(k){return IT[k]});
  h='<div class="eG c2b"><div class="eC"><h3>Más pedidos (unidades)</h3>'+eBarras(LP.slice().sort(function(a,b){return b.q-a.q}).slice(0,10).map(function(p){return [p.n,p.q]}),function(n){return n+" und"})+'</div><div class="eC"><h3>Más venta ($)</h3>'+eBarras(LP.slice().sort(function(a,b){return b.v-a.v}).slice(0,10).map(function(p){return [p.n,p.v]}),plataC)+'</div></div>'+
   '<div class="eC"><h3>Todos los productos</h3><div style="overflow-x:auto"><table class="eT"><tr><th>Producto</th><th class="n">Unidades</th><th class="n">Venta</th></tr>'+LP.sort(function(a,b){return b.v-a.v}).map(function(p){return '<tr><td>'+esc2(p.n)+'</td><td class="n">'+p.q+'</td><td class="n">'+plataC(p.v)+'</td></tr>'}).join("")+'</table></div><div class="eMini">La venta por producto es el precio del producto por la cantidad; no incluye domicilio ni empaque.</div></div>';
   }
 else if(E.tab==="dom"){
  var D=V.filter(function(x){return eMod(x)==="dom"}),vd=D.reduce(function(a,x){return a+(+x.total||0)},0),env=D.reduce(function(a,x){return a+(x.extras||[]).filter(function(e){return /domicilio/i.test(e.n||"")}).reduce(function(s,e){return s+(+e.v||0)*(+e.q||1)},0)},0);
  if(!D.length)return '<div class="eC eVac">No hay domicilios en estas fechas.</div>';
  h='<div class="eG c3">'+[["Domicilios",D.length,A.n?(D.length/A.n*100).toFixed(0)+"% de los pedidos web":""],["Venta por domicilio",plataC(vd),"ticket "+plataC(vd/D.length)],["Cobrado por envío",plataC(env),"suma del valor del domicilio"]].map(function(k){return '<div class="eC"><div style="color:var(--t2);font-weight:600;font-size:14px">'+k[0]+'</div><div style="font-size:30px;font-weight:800;margin:4px 0">'+k[1]+'</div><div class="eMini">'+k[2]+'</div></div>'}).join("")+'</div>'+
   '<div class="eG c2b"><div class="eC"><h3>Barrios con más domicilios</h3>'+eBarras(eAgr(D,function(x){return String(x.barrio||"").trim()||"Sin barrio"}).slice(0,12),function(n){return n+""})+'</div><div class="eC"><h3>Domiciliarios</h3>'+eBarras(eAgr(D,function(x){return String(x.rider||"").trim()||"Sin asignar"}).slice(0,12),function(n){return n+""})+'</div></div>'+
   eNec("Falta: tiempos de entrega","El tiempo de entrega de cada domicilio y los demorados salen hoy en «Entregados y ruleta», día por día. Para verlos aquí por rango de fechas hay que guardar ese dato cada noche. Es la segunda parte.");
 }
 else if(E.tab==="hor"){
  var DS=["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"],G={},mx=0,hs={};V.forEach(function(x){var d=eBog(x.t),dw=(d.getUTCDay()+6)%7,hh=d.getUTCHours(),k=dw+"|"+hh;G[k]=(G[k]||0)+1;if(G[k]>mx)mx=G[k];hs[hh]=1});
  var HS=Object.keys(hs).map(Number).sort(function(a,b){return a-b});if(HS.length){var h0=HS[0],h1=HS[HS.length-1];HS=[];for(var i=h0;i<=h1;i++)HS.push(i)}
  h='<div class="eC" style="margin-bottom:18px"><h3>Pedidos por hora</h3>'+eBarras(porHora.slice().sort(function(a,b){return a[0]-b[0]}).map(function(f){return [eH(f[0])+" – "+eH(+f[0]+1),f[1]]}),function(n){return n+""}).replace(/eBar top/g,"eBar")+'</div>'+
   '<div class="eC"><h3>Día y hora</h3><div class="eHm" style="grid-template-columns:54px repeat('+HS.length+',minmax(38px,1fr))"><div></div>'+HS.map(function(x){return '<div class="h">'+eH(x)+'</div>'}).join("")+DS.map(function(dn,di){return '<div class="h">'+dn+'</div>'+HS.map(function(hh){var n=G[di+"|"+hh]||0,a=mx?n/mx:0;return '<div class="c" style="'+(n?"background:rgba(255,204,0,"+(0.15+a*0.85).toFixed(2)+");color:#18181B":"")+'">'+(n||"")+'</div>'}).join("")}).join("")+'</div><div class="eMini">Entre más amarillo, más pedidos. Hora de Colombia.</div></div>';
 }
 else if(E.tab==="fid")h=eNec("Fidelización: falta la conexión","Las tarjetas de micro pizzas, las tarjetas regalo, los cupones y los premios de Pizzerito Go están en la caja (Odoo). Para mostrarlos aquí sin inventar cifras hay que conectar esa información. Es la segunda parte.");
 else h=eNec("Pizzerito IA: falta la conexión","Para medir lo que vende Pizzerito por WhatsApp frente a los otros canales hay que marcar cada pedido con su canal de origen y cruzarlo con la caja (Odoo), sin duplicar ventas. Es la segunda parte. Desde aquí no se manda ningún mensaje automático.");
 return h}
function eH(h){h=((+h%24)+24)%24;return (h%12||12)+(h<12?" am":" pm")}
function ePinta(){if(vista!=="est")return;q("eFil").innerHTML=eFilHtml();q("eTabs").innerHTML=ETAB.map(function(t){return '<button data-t="'+t[0]+'" class="'+(E.tab===t[0]?"on":"")+'">'+t[1]+'</button>'}).join("");
 q("eCont").innerHTML=E.cargando?'<div class="eC eVac">Cargando…</div>':E.err?'<div class="eC eVac">'+E.err+'</div>':E.ok?eVista():""}
function eCsv(){var L=eFiltra(E.act),r=eRango(),f=function(v){v=String(v==null?"":v);return /[";\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
 var rows=[["Fecha","Hora","Sede","Pedido","Cliente","Celular","Modalidad","Barrio","Domiciliario","Medio de pago","Estado","Total"]].concat(L.map(function(x){var d=eBog(x.t).toISOString();return [d.slice(0,10),d.slice(11,16),SN[x.sede]||x.sede,x.code,x.cliente||"",eCel(x),EMOD[eMod(x)],x.barrio||"",x.rider||"",ePago(x),x.est||"",Math.round(+x.total||0)]}));
 var b=new Blob(["\ufeff"+rows.map(function(r){return r.map(f).join(";")}).join("\r\n")],{type:"text/csv;charset=utf-8"}),a=el("a",{href:URL.createObjectURL(b),download:"pedidos-web-"+r[0]+"-a-"+r[1]+".csv"});document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
eBox.addEventListener("change",function(e){var t=e.target;if(t.id==="eK"){E.k=t.value;if(E.k==="otro"){var r=eRango();E.d=E.d||eSum(hoyF(),-6);E.h=E.h||hoyF()}eCarga()}else if(t.id==="eD"){E.d=t.value;eCarga()}else if(t.id==="eH"){E.h=t.value;eCarga()}else if(t.id==="eS"){E.sede=t.value;ePinta()}else if(t.id==="eP"){E.pago=t.value;ePinta()}});
eBox.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(b.id==="eAct")eCarga();else if(b.id==="eCsv"){if(E.ok)eCsv()}else if(b.id==="ePdf")window.print();else if(b.hasAttribute("data-m")){E.mod=b.getAttribute("data-m");ePinta()}else if(b.hasAttribute("data-t")){E.tab=b.getAttribute("data-t");ePinta()}});
function eAbre(){cerrarEnt();cerrarCaja();marca("est");q("coTit").textContent="Estadísticas";document.body.classList.add("est");window.scrollTo(0,0);if(!E.ok)eCarga();else ePinta()}
/* ================= HISTORIAL DE OLACLICK (27 dic 2026, Aníbal) =================
   Solo en la vista de dirección. Se escoge la sede y el Excel de ventas que se descarga de OlaClick; el navegador lo lee y lo manda
   por partes a /pedir/panel/histola, que lo guarda en la base propia. Subir el mismo archivo dos veces no duplica. */
function hLimpia(s){s=String(s==null?"":s);try{s=s.normalize("NFKC")}catch(e){}return s.replace(/[\u{1F000}-\u{1FFFF}\u2600-\u27BF\uFE0F\u2B00-\u2BFF]/gu,"").replace(/\s+/g," ").trim()}
function hFecha(s){var m=/(\d\d)\/(\d\d)\/(\d{4})\s*\|\s*(\d\d):(\d\d)/.exec(String(s||""));return m?m[3]+"-"+m[2]+"-"+m[1]+" "+m[4]+":"+m[5]:""}
function hCol(o,ini){for(var k in o)if(k.indexOf(ini)===0)return o[k];return ""}
function olaLeer(wb,X){
 var hoja=function(n){var w=wb.Sheets[n];return w?X.utils.sheet_to_json(w,{raw:false,defval:""}):null};
 var P=hoja("Pedidos"),D=hoja("Detalles")||[],G=hoja("Pagos")||[];
 if(!P||!P.length||!("Id único del pedido" in P[0])||!("Fecha de creación" in P[0]))return{error:"Este archivo no es el de ventas de OlaClick (no trae la hoja «Pedidos»)."};
 var met={};G.forEach(function(g){var id=g["Id único del pedido"],m=hCol(g,"Método de pago");if(!id||!m)return;(met[id]=met[id]||[]);if(met[id].indexOf(m)<0)met[id].push(m)});
 var CAN={WEB:"OlaClick menú",API:"WhatsApp Pizzerito",POS:"OlaClick caja"},peds=[],malos=0,tot=0,tels={},fmin="",fmax="";
 P.forEach(function(p){var id=String(p["Id único del pedido"]||"").trim(),fe=hFecha(p["Fecha de creación"]);if(!id||!fe){malos++;return}
  var t=String(p["Teléfono"]||"").replace(/\D/g,"").slice(-10);if(!/^3\d{9}$/.test(t))t="";
  var x={id:id,fecha:fe,canal:CAN[p["Origen"]]||String(p["Origen"]||""),tipo:p["Tipo de servicio"]||"",estado:p["Estado del pedido"]||"",cliente:String(p["Cliente"]||"").replace(/\s+/g," ").trim(),tel:t,dir:String(p["Dirección"]||"").trim(),rider:p["Repartidor"]||"",pago:p["Estado de pago"]||"",metodo:(met[id]||[]).join(" + "),sub:+p["Subtotal productos"]||0,descu:+p["Total descuentos"]||0,dom:+p["Precio del entrega"]||0,emp:+p["Precio de embalaje"]||0,total:+p["Total"]||0,prop:+p["Total propina"]||0};
  peds.push(x);if(x.estado!=="Cancelado"){tot+=x.total;if(t)tels[t]=1}if(!fmin||fe<fmin)fmin=fe;if(!fmax||fe>fmax)fmax=fe});
 var cnt={},items=[];D.forEach(function(d){var id=String(d["Id único del pedido"]||"").trim();if(!id)return;var n=cnt[id]=(cnt[id]==null?0:cnt[id]+1);
  items.push({id:id,n:n,cat:hLimpia(d["Categoría"]),prod:hLimpia(hCol(d,"Nombre del producto")),mods:String(hCol(d,"Nombre del modificador")||"").split("\n").map(hLimpia).filter(Boolean).join(" · "),cant:+d["Cantidad"]||0,total:+hCol(d,"Total (Precio")||0})});
 return{pedidos:peds,items:items,malos:malos,total:tot,clientes:Object.keys(tels).length,desde:fmin.slice(0,10),hasta:fmax.slice(0,10)};
}

if(ADM){(function(){
 var SN4={uraba:"Nuestro Urabá",ortiz:"Ortíz",monteria:"Montería",turbo:"Turbo"};
 var bt=el("button",{id:"coHist"},"Subir historial de OlaClick");q("coCfg").appendChild(bt);
 var md=el("div",{id:"coHm"},'<div class="hc"><h3>Subir historial de OlaClick</h3><p>Descargue en OlaClick el Excel de <b>ventas</b> de la sede y súbalo aquí. Queda guardado en la base de Pizza Gourmet. Si sube el mismo archivo dos veces, no se duplica.</p><label>Sede del archivo</label><select id="hSede"><option value="">Escoja la sede…</option>'+Object.keys(SN4).map(function(k){return '<option value="'+k+'">'+SN4[k]+'</option>'}).join("")+'</select><label>Archivo de OlaClick (.xlsx)</label><input type="file" id="hFile" accept=".xlsx"><div id="hInfo"></div><div class="hb"><button id="hCerrar">Cerrar</button><button id="hSubir" class="p" disabled>Subir</button></div><div id="hYa"></div></div>');
 document.body.appendChild(md);
 var leido=null,ocup=false;
 function info(t,c){var e=q("hInfo");e.className=c||"";e.innerHTML=t}
 function plata(n){try{return plataC(n)}catch(e){return "$"+Math.round(n).toLocaleString("es-CO")}}
 function listo(){q("hSubir").disabled=ocup||!leido||!q("hSede").value}
 function ya(){fetch("/pedir/panel/histola",{headers:{"x-clave":clave}}).then(function(r){return r.json()}).then(function(r){if(!r||!r.ok)return;q("hYa").innerHTML=r.sedes.length?"<b>Ya guardado:</b><br>"+r.sedes.map(function(x){return (SN4[x.sede]||x.sede)+": "+x.n+" pedidos, del "+String(x.desde||"").slice(0,10)+" al "+String(x.hasta||"").slice(0,10)+" · "+plata(x.total||0)+" · "+x.clientes+" clientes"}).join("<br>"):"Todavía no hay historial guardado."}).catch(function(){})}
 function libX(){return new Promise(function(ok,no){if(window.XLSX)return ok(window.XLSX);var sc=document.createElement("script");sc.src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";sc.onload=function(){ok(window.XLSX)};sc.onerror=function(){no(new Error("No se pudo cargar el lector de Excel. Revise el internet."))};document.head.appendChild(sc)})}
 bt.onclick=function(){q("coCfg").classList.remove("on");md.classList.add("on");ya()};
 q("hCerrar").onclick=function(){if(ocup)return;md.classList.remove("on")};
 q("hSede").onchange=listo;
 q("hFile").onchange=function(){leido=null;listo();var f=this.files&&this.files[0];if(!f)return;info("Leyendo el archivo…");
  libX().then(function(X){return f.arrayBuffer().then(function(b){var r=olaLeer(X.read(b,{type:"array"}),X);if(r.error){info(r.error,"mal");return}leido=r;info("<b>"+r.pedidos.length+" pedidos</b>, del "+r.desde+" al "+r.hasta+"<br>"+plata(r.total)+" en ventas · "+r.clientes+" clientes con celular"+(r.malos?"<br>"+r.malos+" filas sin fecha o sin número de pedido no se suben.":"")+"<br>Revise que la sede escogida sea la de este archivo.");listo()})}).catch(function(e){info(String(e&&e.message||e),"mal")})};
 q("hSubir").onclick=function(){var sede=q("hSede").value;if(!leido||!sede||ocup)return;if(!confirm("¿Subir "+leido.pedidos.length+" pedidos a la sede "+SN4[sede]+"?"))return;
  ocup=true;listo();var P=leido.pedidos,porId={};leido.items.forEach(function(i){(porId[i.id]=porId[i.id]||[]).push(i)});var i=0,ok=0,T=50;
  function sig(){if(i>=P.length){ocup=false;leido=null;q("hFile").value="";listo();info("✅ Listo: "+ok+" pedidos de "+SN4[sede]+" guardados.","bien");ya();return}
   var lote=P.slice(i,i+T),its=[];lote.forEach(function(p){(porId[p.id]||[]).forEach(function(x){its.push(x)})});if(its.length>550&&T>5){T=Math.max(5,Math.floor(T/2));return sig()}
   info("Subiendo… "+Math.min(i+T,P.length)+" de "+P.length);
   fetch("/pedir/panel/histola",{method:"POST",headers:{"x-clave":clave,"content-type":"application/json"},body:JSON.stringify({sede:sede,pedidos:lote,items:its})}).then(function(r){return r.json()}).then(function(r){if(!r||!r.ok)throw new Error((r&&r.error)||"No se pudo guardar");ok+=r.pedidos;i+=lote.length;sig()}).catch(function(e){ocup=false;listo();info("⚠️ Se detuvo en el pedido "+i+" de "+P.length+": "+String(e&&e.message||e)+"<br>Puede volver a tocar «Subir»: lo que ya subió no se duplica.","mal")})}
  sig()};
})()}
if(!ADM){var bE=side.querySelector('button.nv[data-v="est"]');if(bE)bE.style.display="none"}
try{if(typeof datos!=="undefined"&&datos&&datos.length)pintar()}catch(e){}
})();
