/* El Bar de Juaneto · sitio de marca. Todo ocurre al bajar: nada de clics obligatorios. */
(function(){
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Barra superior sólida al bajar
  var top = document.getElementById("top");
  function barra(){ top.classList.toggle("solid", window.scrollY > 40); }
  barra();

  // Manifiesto: separar palabras
  var bt = document.querySelector("[data-words]"), words = [];
  if(bt){
    bt.innerHTML = bt.textContent.trim().split(/\s+/).map(function(w){ return '<span class="w">'+w+'</span>'; }).join(" ");
    words = bt.querySelectorAll(".w");
  }
  function manifiesto(){
    if(!bt) return;
    var r = bt.getBoundingClientRect(), vh = window.innerHeight;
    var p = (vh * 0.85 - r.top) / (r.height + vh * 0.35);
    p = Math.max(0, Math.min(1, p));
    var n = Math.round(p * words.length);
    for(var i = 0; i < words.length; i++) words[i].classList.toggle("on", reduce || i < n);
  }

  // Línea de la noche que se llena al bajar
  var linea = document.querySelector(".linea");
  function noche(){
    if(!linea) return;
    var r = linea.getBoundingClientRect(), vh = window.innerHeight;
    var p = (vh * 0.6 - r.top) / r.height;
    linea.style.setProperty("--prog", Math.max(0, Math.min(1, p)) * 100 + "%");
  }

  var tick = false;
  function onScroll(){ if(tick) return; tick = true; requestAnimationFrame(function(){ barra(); manifiesto(); noche(); tick = false; }); }
  window.addEventListener("scroll", onScroll, {passive:true});
  window.addEventListener("resize", onScroll);
  manifiesto(); noche();

  // Apariciones
  document.querySelectorAll(".amb-intro, .noche h2, .pasa h2, .lead, .formatos li, .casa-txt > *, .eventos .wrap > *, .visita .wrap > *").forEach(function(el){ el.classList.add("rv"); });
  var obs = document.querySelectorAll(".rv, .amb, .paso");
  if("IntersectionObserver" in window && !reduce){
    var io = new IntersectionObserver(function(en){
      en.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target); } });
    }, {threshold:.25, rootMargin:"0px 0px -8% 0px"});
    obs.forEach(function(el){ io.observe(el); });
  } else { obs.forEach(function(el){ el.classList.add("in"); }); }
})();
