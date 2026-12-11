// El Bar de Juaneto — carta interactiva
(function(){
  var c = window.JUANETO, C = window.CARTA;
  var fmt = function(n){ return "$" + Number(n).toLocaleString("es-CO"); };
  var esc = function(s){ var d=document.createElement("div"); d.textContent=s==null?"":String(s); return d.innerHTML; };
  var $ = function(id){ return document.getElementById(id); };
  var slug = function(s){ return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-"); };
  var cocteles = C.filter(function(s){ return s.coctel; }), resto = C.filter(function(s){ return !s.coctel; });
  var todos = [].concat.apply([], cocteles.map(function(s){ return s.items.map(function(i){ i._sec = s.titulo; return i; }); }));
  var porSlug = {}; todos.forEach(function(i){ porSlug[slug(i.nombre)] = i; });

  /* ---------- Vasos dibujados ---------- */
  var gid = 0;
  function vaso(it, grande){
    if(it.foto) return '<span class="glass foto'+(grande?' big':'')+'"><img src="'+esc(it.foto)+'" alt="'+esc(it.nombre)+'" loading="lazy" decoding="async"></span>';
    var t = it.vaso || "alto", col = it.color || "#E39A5C", id = "v" + (gid++), shape, liquid, extra = "";
    var line = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
    if(t === "alto"){
      shape = "M34 22 L38 146 Q38 150 42 150 L78 150 Q82 150 82 146 L86 22";
      liquid = '<rect x="20" y="50" width="80" height="110"/>';
      extra = '<rect x="46" y="62" width="14" height="14" rx="2" class="ice"/><rect x="62" y="80" width="13" height="13" rx="2" class="ice"/><rect x="48" y="98" width="12" height="12" rx="2" class="ice"/>' +
              '<path d="M70 10 L62 60" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="84" cy="30" r="10" class="garnish"/>';
    } else if(t === "corto"){
      shape = "M28 70 L32 146 Q32 150 36 150 L84 150 Q88 150 88 146 L92 70";
      liquid = '<rect x="20" y="92" width="80" height="70"/>';
      extra = '<rect x="44" y="100" width="18" height="18" rx="3" class="ice"/><rect x="62" y="112" width="15" height="15" rx="3" class="ice"/><path d="M78 66 q10 6 4 18" class="peel"/>';
    } else if(t === "balon"){
      shape = "M24 24 Q20 100 60 108 Q100 100 96 24 M60 108 L60 146 M40 150 L80 150";
      liquid = '<path d="M21 54 Q20 100 60 108 Q100 100 99 54 Z"/>';
      extra = '<circle cx="48" cy="72" r="7" class="ice"/><circle cx="68" cy="84" r="6" class="ice"/><circle cx="56" cy="92" r="5" class="ice"/><path d="M86 20 q-6 18 -2 34" class="peel"/>';
    } else if(t === "coupe"){
      shape = "M16 48 Q22 88 60 90 Q98 88 104 48 Z M60 90 L60 146 M40 150 L80 150";
      liquid = '<path d="M19 56 Q24 88 60 90 Q96 88 101 56 Z"/>';
      extra = '<path d="M16 48 L104 48" stroke="#F2EBDD" stroke-width="4" stroke-dasharray="2 3" stroke-linecap="round" fill="none"/><circle cx="96" cy="44" r="9" class="garnish"/>';
    } else { // cobre
      shape = "M28 48 L32 146 Q32 150 36 150 L80 150 Q84 150 84 146 L88 48 M86 70 Q108 72 106 96 Q104 118 84 118";
      liquid = '<rect x="20" y="40" width="80" height="120"/>';
      col = "#B8733C";
      extra = '<path d="M38 60 L41 138" stroke="#F0C9A0" stroke-width="4" stroke-linecap="round" opacity=".55"/><path d="M50 40 q8 -16 18 -6" class="mint"/><circle cx="80" cy="44" r="8" class="garnish"/>';
    }
    return '<svg class="glass'+(grande?' big':'')+'" viewBox="0 0 120 160" aria-hidden="true" style="--liq:'+col+'">' +
      '<defs><clipPath id="'+id+'"><path d="'+shape.split(" M")[0]+' Z"/></clipPath></defs>' +
      '<g clip-path="url(#'+id+')"><g class="liquid">'+liquid.replace("/>",' fill="var(--liq)"/>')+'</g></g>' +
      '<g class="deco">'+extra+'</g><path d="'+shape+'" '+line+'/></svg>';
  }

  /* ---------- Promo y estado de hoy ---------- */
  if(c.promo && c.promo.activa){ $("promo").hidden = false; $("promoT").textContent = c.promo.titulo; $("promoD").textContent = c.promo.detalle; }
  (function hoy(){
    var p = new Intl.DateTimeFormat("en-US",{timeZone:"America/Bogota",weekday:"short",hour:"numeric",hourCycle:"h23"}).formatToParts(new Date());
    var dias = {Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}, d = 0, h = 0;
    p.forEach(function(x){ if(x.type==="weekday") d = dias[x.value]; if(x.type==="hour") h = +x.value; });
    var noche = c.noches && c.noches[d], el = $("hoy");
    if(!el) return;
    if(noche){
      var abierto = h >= c.abre || h < 3;
      el.innerHTML = '<span class="dot'+(abierto?' on':'')+'"></span><b>'+(abierto?'Abierto ahora':'Hoy abrimos a las 4:00 p. m.')+'</b><span>'+esc(noche)+'</span>';
    } else {
      var sig = [1,2,3,4,5,6,7].map(function(k){ return (d+k)%7; }).filter(function(k){ return c.noches[k]; })[0];
      var nom = ["domingo","lunes","martes","miércoles","jueves","viernes","sábado"][sig];
      el.innerHTML = '<span class="dot"></span><b>Hoy descansamos</b><span>Volvemos el '+nom+' desde las 4:00 p. m.</span>';
    }
  })();

  /* ---------- Tarjetas de cócteles ---------- */
  function tarjeta(it){
    var s = slug(it.nombre);
    return '<article class="ck" id="c-'+s+'" data-notas="'+esc((it.notas||[]).join("|"))+'">' +
      '<button class="ck-btn" type="button" data-open="'+s+'" aria-label="Ver '+esc(it.nombre)+'">' + vaso(it) +
      '<span class="ck-txt"><span class="ck-top"><span class="ck-name wide">'+esc(it.nombre)+'</span><span class="price">'+fmt(it.precio)+'</span></span>' +
      (it.base?'<span class="base">'+esc(it.base)+'</span>':'') +
      (it.lema?'<span class="lema">'+esc(it.lema)+'</span>':'<span class="ing">'+esc(it.desc)+'</span>') +
      '<span class="ck-more">'+(it.historia?'Ver ficha e historia':'Ver ficha')+' →</span></span></button>' +
      '<button class="add" type="button" data-add="'+s+'" aria-label="Agregar '+esc(it.nombre)+' a mi ronda">+</button></article>';
  }
  $("cocteles").innerHTML = cocteles.map(function(sec){
    return '<section class="sec ck-sec" id="'+esc(sec.id)+'"><h2 class="wide">'+esc(sec.titulo)+'</h2><p class="sub">'+esc(sec.nota||"")+'</p><div class="ck-list">' +
      sec.items.map(tarjeta).join("") + '</div></section>';
  }).join("");

  /* ---------- Destacado ---------- */
  var dest = c.destacado && porSlug[slug(c.destacado.nombre)];
  if(dest){
    var f = $("destacado"); f.hidden = false;
    f.innerHTML = '<div class="feature-txt"><span class="kicker">'+esc(c.destacado.etiqueta)+'</span><h2 class="wide">'+esc(dest.nombre)+'</h2>' +
      '<p>'+esc(dest.lema || dest.desc)+'</p><div class="feature-foot"><span class="price">'+fmt(dest.precio)+'</span>' +
      '<button type="button" class="link" data-open="'+slug(dest.nombre)+'">Ver ficha</button></div></div>' + vaso(dest, true);
  }

  /* ---------- Filtro por sabor ---------- */
  var cuenta = {};
  todos.forEach(function(i){ (i.notas||[]).forEach(function(n){ cuenta[n] = (cuenta[n]||0) + 1; }); });
  var notas = Object.keys(cuenta).sort(function(a,b){ return cuenta[b]-cuenta[a]; }).slice(0, 8);
  var filtros = $("filtros");
  ["Todos"].concat(notas).forEach(function(n, k){
    var b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = n;
    b.setAttribute("aria-pressed", k===0 ? "true" : "false");
    b.addEventListener("click", function(){
      var activo = k===0 ? "" : n, visibles = 0;
      [].forEach.call(filtros.children, function(x){ x.setAttribute("aria-pressed", x===b ? "true" : "false"); });
      [].forEach.call(document.querySelectorAll(".ck-sec"), function(sec){
        var n2 = 0;
        [].forEach.call(sec.querySelectorAll(".ck"), function(ck){
          var ok = !activo || ck.dataset.notas.split("|").indexOf(activo) >= 0; ck.hidden = !ok; if(ok) n2++;
        });
        sec.hidden = n2 === 0; visibles += n2;
      });
      $("vacio").hidden = visibles > 0;
    });
    filtros.appendChild(b);
  });

  /* ---------- Hoja inferior (ficha, quiz, ronda) ---------- */
  var sheet = $("sheet"), sheetBody = $("sheetBody"), ultimoFoco = null;
  function abrir(html, label){
    ultimoFoco = document.activeElement;
    sheetBody.innerHTML = html; sheet.setAttribute("aria-label", label);
    sheet.hidden = false; document.body.classList.add("lock");
    requestAnimationFrame(function(){ sheet.classList.add("open"); });
    setTimeout(function(){ sheetBody.querySelectorAll(".glass").forEach(function(g){ g.classList.add("full"); }); }, 180);
    $("sheetClose").focus();
  }
  function cerrar(){
    sheet.classList.remove("open"); document.body.classList.remove("lock");
    setTimeout(function(){ sheet.hidden = true; sheetBody.innerHTML = ""; }, 260);
    if(ultimoFoco) ultimoFoco.focus();
  }
  $("sheetClose").addEventListener("click", cerrar);
  sheet.addEventListener("click", function(e){ if(e.target === sheet) cerrar(); });
  document.addEventListener("keydown", function(e){ if(e.key === "Escape" && !sheet.hidden) cerrar(); });

  function ficha(s){
    var it = porSlug[s]; if(!it) return;
    var ing = (it.desc||"").replace(/\.$/,"").split(/,\s*|\s+y\s+/).filter(Boolean);
    abrir('<div class="ficha">' + vaso(it, true) +
      '<span class="kicker">'+esc(it._sec)+(it.base?' · '+esc(it.base):'')+'</span>' +
      '<h2 class="wide">'+esc(it.nombre)+'</h2>' + (it.lema?'<p class="lema">'+esc(it.lema)+'</p>':'') +
      (it.notas&&it.notas.length?'<div class="notes">'+it.notas.map(function(n){return '<span>'+esc(n)+'</span>';}).join("")+'</div>':'') +
      '<h3 class="mini">Lo que lleva</h3><ul class="ing-list">'+ing.map(function(x){ return '<li>'+esc(x.charAt(0).toUpperCase()+x.slice(1))+'</li>'; }).join("")+'</ul>' +
      (it.historia?'<h3 class="mini">Su historia</h3><p class="historia">'+esc(it.historia)+'</p>':'') +
      '<div class="ficha-foot"><span class="price">'+fmt(it.precio)+'</span><button type="button" class="btn" data-add="'+s+'">Agregar a mi ronda</button></div></div>', it.nombre);
  }

  /* ---------- Quiz: tu cóctel ideal ---------- */
  var preguntas = [
    { q: "¿Cómo arranca la noche?", o: [
      ["Suave, pa' conversar", ["Fresco","Ligero","Floral"]],
      ["Karaoke a todo pulmón", ["Cítrico","Burbujeante","Refrescante"]],
      ["Rumba en La Disco", ["Frutal","Dulce","Intenso"]],
      ["Una cita especial", ["Floral","Amargo","Burbujeante"]] ]},
    { q: "¿Qué sabor te llama?", o: [
      ["Cítrico y refrescante", ["Cítrico","Refrescante","Fresco"]],
      ["Dulce y frutal", ["Dulce","Frutal","Tropical"]],
      ["Floral y delicado", ["Floral","Ligero"]],
      ["Amargo o herbal", ["Amargo","Herbal","Especiado","Seco"]] ]},
    { q: "¿Con qué licor?", o: [
      ["Ginebra", ["@Ginebra","@Gin"]],
      ["Tequila", ["@Tequila"]],
      ["Ron o vodka", ["@Ron","@Vodka"]],
      ["Aguardiente, ¡paisa!", ["@Aguardiente"]],
      ["Que decida la casa", []] ]}
  ];
  function quiz(paso, sel){
    if(paso === preguntas.length) return resultado(sel);
    var p = preguntas[paso];
    abrir('<div class="quiz"><span class="kicker">Tu cóctel ideal · '+(paso+1)+' de '+preguntas.length+'</span>' +
      '<div class="progress"><i style="width:'+((paso)/preguntas.length*100)+'%"></i></div>' +
      '<h2 class="wide">'+esc(p.q)+'</h2><div class="opts">' +
      p.o.map(function(o, k){ return '<button type="button" class="opt" data-q="'+paso+'" data-k="'+k+'">'+esc(o[0])+'</button>'; }).join("") +
      '</div></div>', "Tu cóctel ideal");
    sheetBody.querySelectorAll(".opt").forEach(function(b){
      b.addEventListener("click", function(){ quiz(paso+1, sel.concat([preguntas[paso].o[+b.dataset.k][1]])); });
    });
  }
  function resultado(sel){
    var puntos = todos.map(function(it){
      var p = 0, notas = it.notas || [];
      sel.forEach(function(lista, qi){
        lista.forEach(function(t){
          if(t.charAt(0) === "@"){ if((it.base||"").indexOf(t.slice(1)) >= 0) p += 4; }
          else if(notas.indexOf(t) >= 0) p += qi === 1 ? 2 : 1;
        });
      });
      if(it._sec === cocteles[0].titulo) p += 0.5;
      return [p + Math.random()*0.3, it];
    }).sort(function(a,b){ return b[0]-a[0]; });
    var top = puntos[0][1], alt = puntos.slice(1,3).map(function(x){ return x[1]; });
    abrir('<div class="quiz res"><span class="kicker">Esta noche te va</span>' + vaso(top, true) +
      '<h2 class="wide">'+esc(top.nombre)+'</h2><p class="lema">'+esc(top.lema || top.desc)+'</p>' +
      '<div class="ficha-foot"><span class="price">'+fmt(top.precio)+'</span><button type="button" class="btn" data-add="'+slug(top.nombre)+'">Agregar a mi ronda</button></div>' +
      '<h3 class="mini">También te pueden gustar</h3><div class="alts">' +
      alt.map(function(a){ return '<button type="button" class="alt" data-open="'+slug(a.nombre)+'">'+vaso(a)+'<span>'+esc(a.nombre)+'</span></button>'; }).join("") +
      '</div><button type="button" class="btn ghost" id="otraVez">Volver a jugar</button></div>', "Tu cóctel ideal");
    $("otraVez").addEventListener("click", function(){ quiz(0, []); });
  }
  [].forEach.call(document.querySelectorAll("[data-quiz]"), function(b){ b.addEventListener("click", function(){ quiz(0, []); }); });

  /* ---------- Mi ronda ---------- */
  var ronda = {};
  try { ronda = JSON.parse(localStorage.getItem("juaneto-ronda") || "{}") || {}; } catch(e){ ronda = {}; }
  Object.keys(ronda).forEach(function(k){ if(!porSlug[k]) delete ronda[k]; });
  function guardar(){ try { localStorage.setItem("juaneto-ronda", JSON.stringify(ronda)); } catch(e){} }
  function contar(){ return Object.keys(ronda).reduce(function(a,k){ return a + ronda[k]; }, 0); }
  function pintarBoton(pulso){
    var n = contar(), b = $("rondaBtn");
    b.hidden = n === 0; $("rondaN").textContent = n;
    if(pulso){ b.classList.remove("pulse"); void b.offsetWidth; b.classList.add("pulse"); }
  }
  function agregar(s){
    ronda[s] = (ronda[s]||0) + 1; guardar(); pintarBoton(true);
    toast(porSlug[s].nombre + " va en tu ronda");
  }
  function verRonda(){
    var ks = Object.keys(ronda);
    if(!ks.length){ cerrar(); return; }
    var total = ks.reduce(function(a,k){ return a + porSlug[k].precio * ronda[k]; }, 0), n = contar();
    abrir('<div class="ronda"><span class="kicker">Muéstrale esta pantalla a tu mesero</span><h2 class="wide">Mi ronda</h2><ul>' +
      ks.map(function(k){ var it = porSlug[k]; return '<li>'+vaso(it)+'<span class="r-name">'+esc(it.nombre)+'<small>'+fmt(it.precio)+' c/u</small></span>' +
        '<span class="qty"><button type="button" data-menos="'+k+'" aria-label="Quitar uno">−</button><b>'+ronda[k]+'</b><button type="button" data-mas="'+k+'" aria-label="Agregar uno">+</button></span></li>'; }).join("") +
      '</ul><div class="ficha-foot"><span>Total ('+n+' cócteles)</span><span class="price">'+fmt(total)+'</span></div>' +
      (c.promo && c.promo.activa && n >= 3 ? '<p class="hint">Pregunta por la promo '+esc(c.promo.titulo)+': con 3 cócteles podrías pagar solo 2.</p>' : '') +
      '<button type="button" class="btn ghost" id="vaciar">Vaciar mi ronda</button></div>', "Mi ronda");
    sheetBody.querySelectorAll("[data-menos]").forEach(function(b){ b.addEventListener("click", function(){ var k=b.dataset.menos; ronda[k]--; if(ronda[k]<=0) delete ronda[k]; guardar(); pintarBoton(); verRonda(); }); });
    sheetBody.querySelectorAll("[data-mas]").forEach(function(b){ b.addEventListener("click", function(){ ronda[b.dataset.mas]++; guardar(); pintarBoton(); verRonda(); }); });
    $("vaciar").addEventListener("click", function(){ ronda = {}; guardar(); pintarBoton(); cerrar(); });
  }
  $("rondaBtn").addEventListener("click", verRonda);
  pintarBoton();

  var tt;
  function toast(msg){ var t = $("toast"); t.textContent = msg; t.hidden = false; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(function(){ t.classList.remove("show"); setTimeout(function(){ t.hidden = true; }, 250); }, 1800); }

  // Clics delegados: abrir ficha / agregar
  document.addEventListener("click", function(e){
    var a = e.target.closest("[data-add]"); if(a){ agregar(a.dataset.add); return; }
    var o = e.target.closest("[data-open]"); if(o){ ficha(o.dataset.open); }
  });

  /* ---------- Resto de la carta ---------- */
  function fila(it){
    return '<div class="row-item"><div><b>'+esc(it.nombre)+'</b>'+(it.desc?'<p>'+esc(it.desc)+'</p>':'')+'</div>'+(it.precio?'<span class="price">'+fmt(it.precio)+'</span>':'')+'</div>';
  }
  function grupo(g){
    return '<h4 class="grp">'+esc(g.titulo)+'</h4>' + g.items.map(function(it){
      return '<div class="liq"><b>'+esc(it.nombre)+'</b><div class="pg" style="--n:'+g.cols.length+'">' +
        g.cols.map(function(k){ var v = it.precios[k]; return '<span'+(v?'':' class="na"')+'><small>'+esc(k)+'</small><b>'+(v?fmt(v):'—')+'</b></span>'; }).join("") + '</div></div>';
    }).join("");
  }
  $("compactos").innerHTML = resto.map(function(sec){
    var h = '<details class="acc" id="'+esc(sec.id)+'"><summary><span class="wide">'+esc(sec.titulo)+'</span></summary><div class="acc-body">';
    if(sec.nota) h += '<p class="sub">'+esc(sec.nota)+'</p>';
    if(sec.tamanos) h += '<div class="sizes">' + sec.tamanos.map(function(t){ return '<div><span>'+esc(t[0])+'</span><b>'+fmt(t[1])+'</b></div>'; }).join("") + '</div>';
    if(sec.items) h += sec.items.map(fila).join("");
    if(sec.grupos) h += sec.grupos.map(grupo).join("");
    return h + '</div></details>';
  }).join("");

  /* ---------- Pestañas ---------- */
  var tabs = $("tabs"), destinos = cocteles.map(function(s){ return [s.id, s.titulo]; }).concat([["historia","Historia"],["karaoke","Karaoke"],["noche","Una noche"],["mas","Más de la carta"],["celebra","Celebra"],["la-casa","Visítanos"]]);
  destinos.forEach(function(d, i){
    var b = document.createElement("button"); b.className = "tab"; b.type = "button"; b.textContent = d[1]; b.dataset.id = d[0];
    if(i===0) b.setAttribute("aria-current","true");
    b.addEventListener("click", function(){ $(d[0]).scrollIntoView(); });
    tabs.appendChild(b);
  });
  function marcar(){
    var y = window.scrollY + 110, actual = destinos[0][0];
    destinos.forEach(function(d){ var el = $(d[0]); if(el && !el.hidden && el.getBoundingClientRect().top + window.scrollY <= y) actual = d[0]; });
    [].forEach.call(tabs.children, function(t){
      var on = t.dataset.id === actual;
      if(on && t.getAttribute("aria-current")!=="true") t.scrollIntoView({inline:"center", block:"nearest"});
      t.setAttribute("aria-current", on ? "true" : "false");
    });
  }
  window.addEventListener("scroll", marcar, {passive:true});

  /* ---------- Nuestra historia ---------- */
  var H = c.historia;
  if(H){
    var ICO = {
      casa: '<path d="M8 30 32 10l24 20M14 26v28h36V26M27 54V40h10v14"/>',
      mic: '<rect x="24" y="8" width="16" height="28" rx="8"/><path d="M16 28a16 16 0 0 0 32 0M32 44v12M24 56h16"/>',
      guitarra: '<path d="M40 8l8 8M44 12 30 26"/><path d="M30 26c-4-2-9-1-11 3-1 3-5 3-8 6-4 5-1 14 6 17s13 1 15-5c1-3 4-5 5-8 2-4-2-9-7-13z"/><circle cx="23" cy="41" r="4"/>',
      copa: '<path d="M14 10h36L32 32zM32 32v20M22 54h20"/><path d="M42 10l8-6"/>',
      llave: '<circle cx="20" cy="32" r="10"/><path d="M30 32h26M48 32v8M54 32v6"/>'
    };
    $("histIntro").textContent = H.intro;
    $("caps").innerHTML = H.capitulos.map(function(k, i){
      var media = k.foto
        ? '<img src="'+esc(k.foto)+'" alt="'+esc(k.titulo)+'" loading="lazy">'
        : '<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">'+(ICO[k.icono]||ICO.copa)+'</svg>';
      return '<li class="cap"><div class="cap-media'+(k.foto?' foto':'')+'">'+media+'</div>' +
        '<div class="cap-txt"><span class="cap-n">'+String(i+1).padStart(2,"0")+'</span><h3 class="wide">'+esc(k.titulo)+'</h3><p>'+esc(k.texto)+'</p></div></li>';
    }).join("");
    $("apodoQ").textContent = H.apodo.pregunta; $("apodoA").textContent = H.apodo.respuesta;
    $("cita").textContent = H.cita;
    // Cada capítulo aparece al entrar en pantalla
    if("IntersectionObserver" in window){
      var io2 = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); io2.unobserve(e.target); } }); }, { threshold: .25 });
      [].forEach.call(document.querySelectorAll(".cap"), function(el){ io2.observe(el); });
    } else { [].forEach.call(document.querySelectorAll(".cap"), function(el){ el.classList.add("in"); }); }
  } else { $("historia").hidden = true; }

  /* ---------- La casa y pie ---------- */
  $("agenda").innerHTML = (c.programacion||[]).map(function(p){ return '<li><span>'+esc(p[0])+'</span><b>'+esc(p[1])+'</b></li>'; }).join("");
  $("dir").textContent = c.direccion; $("hor").textContent = c.horario; $("tel").textContent = c.telefono;
  $("reservar").href = c.reservas;
  $("llegar").href = c.mapa;
  $("igHero").href = c.instagram; $("igHeroU").textContent = c.instagramUsuario;
  $("igCard").href = c.instagram; $("igCardU").textContent = c.instagramUsuario;
  $("karaTexto").textContent = c.karaoke.texto + ", con presentador en vivo y micrófono abierto para todos.";
  var planes = [["Cumpleaños","🎂","Hola, quiero celebrar mi cumpleaños en El Bar de Juaneto. ¿Me cuentan opciones?"],
                ["Despedida","🥂","Hola, queremos hacer una despedida en El Bar de Juaneto. ¿Me cuentan opciones?"],
                ["Evento de empresa","🎤","Hola, quiero cotizar un evento de empresa en El Bar de Juaneto."]];
  $("celebraBtns").innerHTML = planes.map(function(p){
    return '<a class="cel" href="https://wa.me/'+c.whatsapp+'?text='+encodeURIComponent(p[2])+'" target="_blank" rel="noopener"><b>'+esc(p[0])+'</b><small>Escríbenos →</small></a>';
  }).join("");
  $("pie").innerHTML = '<div class="container"><a href="'+esc(c.instagram)+'" target="_blank" rel="noopener">@elbardejuaneto</a>' +
    '<span>El exceso de alcohol es perjudicial para la salud. Prohíbase el expendio de bebidas embriagantes a menores de edad.</span></div>';

  // Los vasos se llenan cuando aparecen en pantalla
  if("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(en){ en.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add("full"); io.unobserve(x.target); } }); }, {threshold:.4});
    document.querySelectorAll(".ck .glass, .feature .glass").forEach(function(g){ io.observe(g); });
  } else { document.querySelectorAll(".glass").forEach(function(g){ g.classList.add("full"); }); }
})();
