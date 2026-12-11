// Datos del bar. Cambia aquí y se actualiza toda la página.
window.JUANETO = {
  nombre: "El Bar de Juaneto",
  // Link de invitación del grupo VIP de WhatsApp (WhatsApp > grupo > Invitar con enlace)
  grupoVip: "https://chat.whatsapp.com/PEGAR-AQUI-EL-LINK",
  // URL de la app web de Google Apps Script (ver apps-script.gs). Vacío = modo demo, no guarda nada.
  sheetUrl: "",
  instagram: "https://www.instagram.com/elbardejuaneto/",
  instagramUsuario: "@elbardejuaneto",
  reservas: "https://wa.link/ytibzm",
  telefono: "+57 300 302 9502",
  whatsapp: "573003029502",  // para mensajes con texto listo (celebraciones)
  mapa: "https://www.google.com/maps/search/?api=1&query=El+Bar+de+Juaneto+Carrera+28+29-17+Marinilla",

  // Karaoke: días (0 = domingo … 6 = sábado) y hora en que se abren los pedidos de canciones
  karaoke: { dias: [4, 5], desde: 20, texto: "Jueves y viernes desde las 8:00 p. m." },
  direccion: "Carrera 28 # 29-17, Zona Rosa, Marinilla",
  horario: "Miércoles a domingo desde las 4:00 p. m.",

  // Cóctel destacado arriba de la carta (debe llamarse igual que en menu.js)
  destacado: { nombre: "Fresh Rose", etiqueta: "Cóctel de la semana" },

  // Promo de cócteles. Pon activa: false para ocultarla.
  promo: { activa: true, titulo: "3x2 en cócteles", detalle: "Pagas 2 y brindas con 3. Aplican condiciones y restricciones." },

  // Qué pasa cada día (0 = domingo … 6 = sábado). Días sin texto = cerrado. Hora de Colombia.
  abre: 16,  // 4:00 p. m.
  noches: {
    3: "Cócteles y buena música",
    4: "Noche de karaoke desde las 8:00 p. m.",
    5: "Noche de karaoke desde las 8:00 p. m.",
    6: "Música en vivo y rumba crossover",
    0: "Cócteles y buena música"
  },

  // Programación semanal (sale en "La casa")
  programacion: [
    ["Jueves y viernes", "Karaoke desde las 8:00 p. m."],
    ["Sábados", "Música en vivo y rumba crossover"],
    ["La Disco", "Fiestas y DJs invitados"]
  ],

  // Nuestra historia: capítulos cortos (2 o 3 líneas cada uno).
  // icono: casa | guitarra | copa | mic | llave. foto: ruta opcional, ej. "assets/fotos/fachada.webp"
  // Cuando el dueño mande su historia real, se reemplaza el texto aquí.
  historia: {
    intro: "Una casa paisa, un músico y una barra de cócteles. Así empezó todo, en abril de 2025.",
    capitulos: [
      { titulo: "La casa", icono: "casa", foto: "assets/fotos/fachada.webp",
        texto: "Una casa de tradición en la Zona Rosa de Marinilla. El zócalo de rombos de su fachada es el mismo que ves en esta página: lo volvimos nuestra firma." },
      { titulo: "Juaneto", icono: "mic", foto: "assets/fotos/escenario.webp",
        texto: "El de la casa es músico. Por eso aquí la música no es de fondo: se canta, se baila y el micrófono se le presta a todo el que se le mida." },
      { titulo: "La guitarra", icono: "guitarra", foto: "assets/fotos/guitarra.webp",
        texto: "Cuelga en la pared y le decimos el alma del lugar. Su historia se cuenta mejor en persona: pregúntale a Juaneto." },
      { titulo: "La barra", icono: "copa", foto: "assets/fotos/barra.webp",
        texto: "Aquí nacen los cócteles de autor: Selva Pasión, Aurora de Saúco, Guaronja. Ingredientes de acá y una regla: que cada trago tenga carácter." },
      { titulo: "Acá, en tu casa", icono: "llave", foto: "assets/fotos/casa-llena.webp",
        texto: "Tres ambientes —la barra, el salón de artistas y La Disco— y una sola idea: que llegues como visita y te vayas como de la familia." }
    ],
    apodo: {
      pregunta: "¿Y por qué Juaneto?",
      respuesta: "Esa la cuenta él, y la cuenta mejor que nadie. Pídesela en la barra o búscala en nuestro Instagram."
    },
    cita: "Acá, en tu casa."
  }
};
