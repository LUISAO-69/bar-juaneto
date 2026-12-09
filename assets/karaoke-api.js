// Fila del karaoke. Con sheetUrl usa la Hoja de Google (apps-script.gs); sin él, modo demo en este navegador.
window.KaraokeAPI = (function(){
  var url = (window.JUANETO || {}).sheetUrl, KEY = "juaneto-fila-demo";
  function leerDemo(){ try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch(e){ return []; } }
  function guardarDemo(f){ try { localStorage.setItem(KEY, JSON.stringify(f)); } catch(e){} }
  var RX = "juaneto-reacciones-demo", VK = "juaneto-video-demo";
  function leerRx(){ try { return JSON.parse(localStorage.getItem(RX)) || { seq: 0, eventos: [] }; } catch(e){ return { seq: 0, eventos: [] }; } }
  function guardarRx(r){ try { localStorage.setItem(RX, JSON.stringify(r)); } catch(e){} }
  function nuevoId(){ return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  return {
    demo: !url,
    // Agrega una canción; devuelve el id
    pedir: function(d){
      var id = nuevoId();
      if(!url){
        var f = leerDemo(); f.push({ id: id, nombre: d.nombre, mesa: d.mesa, cancion: d.cancion, artista: d.artista, dueto: d.dueto, hora: new Date().toISOString() });
        guardarDemo(f); return Promise.resolve(id);
      }
      var body = new URLSearchParams({ tipo: "karaoke", id: id, nombre: d.nombre, mesa: d.mesa || "", cancion: d.cancion, artista: d.artista, dueto: d.dueto || "" });
      return fetch(url, { method: "POST", mode: "no-cors", body: body }).then(function(){ return id; });
    },
    // Canciones pendientes, en orden de llegada
    cola: function(){
      if(!url) return Promise.resolve(leerDemo());
      return fetch(url + "?accion=cola&t=" + Date.now()).then(function(r){ return r.json(); }).then(function(j){ return j.cola || []; });
    },
    // Reacciones del público: { corazon: 3, fuego: 1, aplauso: 0, mic: 0 }
    reaccionar: function(conteos){
      if(!url){
        var r = leerRx(); Object.keys(conteos).forEach(function(t){ if(conteos[t] > 0){ r.seq++; r.eventos.push({ s: r.seq, t: t, n: conteos[t] }); } });
        r.eventos = r.eventos.slice(-100); guardarRx(r); return Promise.resolve();
      }
      return fetch(url, { method: "POST", mode: "no-cors", body: new URLSearchParams({ tipo: "reaccion", datos: JSON.stringify(conteos) }) });
    },
    // Reacciones nuevas después de "desde" → { seq, eventos: [{ s, t, n }] }
    reacciones: function(desde){
      if(!url){ var r = leerRx(); return Promise.resolve({ seq: r.seq, eventos: r.eventos.filter(function(e){ return e.s > desde; }) }); }
      return fetch(url + "?accion=reacciones&desde=" + (desde || 0) + "&t=" + Date.now()).then(function(x){ return x.json(); });
    },
    TIPOS: { corazon: "❤️", fuego: "🔥", aplauso: "👏", mic: "🎤" },
    // Saca el ID de 11 caracteres de cualquier link de YouTube (watch, youtu.be, shorts, embed)
    idYouTube: function(s){
      s = String(s || "").trim();
      if(/^[\w-]{11}$/.test(s)) return s;
      var m = s.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/);
      return m ? m[1] : "";
    },
    // El presentador pone el video de la canción actual en el proyector (cid = id de la canción)
    ponerVideo: function(cid, vid, pin){
      if(!url){ try { localStorage.setItem(VK, JSON.stringify({ cid: cid, vid: vid, t: Date.now() })); } catch(e){} return Promise.resolve(); }
      return fetch(url, { method: "POST", mode: "no-cors", body: new URLSearchParams({ tipo: "video", cid: cid, vid: vid, pin: pin || "" }) });
    },
    // Video que debe sonar ahora → { cid, vid, t }
    video: function(){
      if(!url){ try { return Promise.resolve(JSON.parse(localStorage.getItem(VK)) || {}); } catch(e){ return Promise.resolve({}); } }
      return fetch(url + "?accion=video&t=" + Date.now()).then(function(r){ return r.json(); });
    },
    // El presentador marca una canción como cantada (necesita el PIN)
    hecha: function(id, pin){
      if(!url){ guardarDemo(leerDemo().filter(function(x){ return x.id !== id; })); return Promise.resolve(); }
      return fetch(url, { method: "POST", mode: "no-cors", body: new URLSearchParams({ tipo: "hecha", id: id, pin: pin || "" }) });
    }
  };
})();
