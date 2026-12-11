// CARTA REAL de El Bar de Juaneto (tomada de "CARTA EBDJ.pdf").
// Producto simple: { nombre, precio, desc, notas, historia, foto }
// Producto con varias medidas: { nombre, precios: { botella: 0, media: 0, copa: 0 } } (deja fuera las que no aplican)
// Una sección puede tener "grupos" (ej. Licores > Ron) con sus propias columnas.
window.CARTA = [
  {
    id: "casa", titulo: "De autor", coctel: true, nota: "Creaciones de la barra de Juaneto, con ingredientes de acá.",
    items: [
      { nombre: "Selva Pasión", vaso: "alto", color: "#E9B83B", base: "Ginebra Selva", precio: 42000, desc: "Ginebra Selva, zumo de limón, almíbar simple, soda Juniper de toronja y azúcar de maracuyá.", notas: ["Frutal", "Cítrico"] },
      { nombre: "Selva Tonic", vaso: "balon", color: "#DCE5C9", base: "Ginebra Selva", precio: 42000, desc: "Ginebra Selva, agua tónica, pimienta y naranja.", notas: ["Especiado", "Burbujeante"] },
      { nombre: "Aurora de Saúco", foto: "assets/fotos/aurora-de-sauco.webp", vaso: "alto", color: "#D3DC9E", base: "Ginebra Selva", precio: 42000, desc: "Gin Selva, sugg de feijoa, sugg de saúco, zumo de limón y soda de toronja.", notas: ["Floral", "Fresco"] },
      { nombre: "Selva Fresh", foto: "assets/fotos/selva-fresh.webp", vaso: "balon", color: "#EBA6B8", base: "Ginebra Selva", precio: 42000, desc: "Selva, zumo de limón, sugg de lychee y Juniper de rosas.", notas: ["Floral", "Dulce"] },
      { nombre: "Carbón Naranja", foto: "assets/fotos/carbon-naranja.webp", vaso: "alto", color: "#EC8B2C", base: "Ron Carbón", precio: 35000, desc: "Ron Carbón y zumo de naranja.", notas: ["Cítrico", "Intenso"] },
      { nombre: "Guaronja", foto: "assets/fotos/guaronja.webp", vaso: "alto", color: "#F3A27C", base: "Aguardiente Antioqueño", lema: "Local, refrescante y lleno de carácter.", precio: 30000, desc: "Aguardiente Antioqueño, zumo de limón, almíbar simple y Juniper de toronja.", notas: ["Cítrico", "Paisa"] },
      { nombre: "Paloma", foto: "assets/fotos/paloma.webp", vaso: "alto", color: "#F2A29C", base: "Tequila", lema: "Un Paloma bien hecho sabe a gloria.", precio: 30000, desc: "Tequila, zumo de limón, sugg de vainilla chocoana, Juniper de toronja y escarchado con sal de flor de Jamaica.", notas: ["Cítrico", "Floral"],
        historia: "Es el cóctel más popular de México, más incluso que la margarita en muchas regiones. La versión más contada dice que nació en una cantina del pueblo de Tequila, en Jalisco, donde se mezclaba tequila con refresco de toronja. La nuestra le suma vainilla del Chocó y sal de flor de Jamaica." },
      { nombre: "Fresh Rose", vaso: "balon", color: "#F1B5C3", base: "Ginebra", lema: "Fresco, floral y fácil de tomar.", precio: 30000, desc: "Ginebra, zumo de limón, sugg de lychee y Juniper de rosas.", notas: ["Floral", "Ligero"] },
      { nombre: "Jäger Tonic", vaso: "alto", color: "#9A6430", base: "Jägermeister", lema: "Refrescante y herbal.", precio: 30000, desc: "Jägermeister y agua tónica.", notas: ["Herbal", "Burbujeante"],
        historia: "El Jägermeister nació en 1935 en Wolfenbüttel, Alemania. Su receta lleva 56 hierbas, raíces y especias, y sigue siendo secreta. Su nombre significa «maestro de caza», por eso lleva un ciervo en la etiqueta. Con tónica se vuelve un trago largo, fresco y con un amargo suave." },
      { nombre: "Moscow Mule", foto: "assets/fotos/moscow-mule.webp", vaso: "cobre", color: "#E9DCA8", base: "Vodka", precio: 30000, desc: "Vodka, zumo de limón y soda de jengibre.", notas: ["Picante", "Refrescante"],
        historia: "A pesar del nombre, nació en Los Ángeles en 1941. Un vendedor de vodka y el dueño de un bar que no lograba vender su cerveza de jengibre se juntaron y crearon este trago para mover los dos productos. Lo sirvieron en taza de cobre, y así se volvió famoso." }
    ]
  },
  {
    id: "clasicos", titulo: "Clásicos", coctel: true, nota: "Los de siempre, hechos como se debe.",
    items: [
      { nombre: "Margarita", vaso: "coupe", color: "#E2E69A", base: "Tequila", precio: 27000, desc: "Tequila, zumo de limón, triple sec y escarchado con sal. Elige: clásica, blue o maracuyá.", notas: ["Cítrico", "Salado"],
        historia: "Nadie sabe con certeza quién la inventó. La historia más contada es la de un cantinero mexicano que, en los años 30 o 40, la creó para una actriz a la que le caían mal casi todos los licores menos el tequila. Hoy es uno de los cócteles más pedidos del mundo." },
      { nombre: "Mojito", vaso: "alto", color: "#CDE8AE", base: "Ron blanco", precio: 27000, desc: "Ron blanco, hierbabuena, azúcar, soda y limón. Elige: clásico, fresa o coco.", notas: ["Fresco", "Herbal"],
        historia: "Nació en Cuba. Su antepasado era «El Draque», una mezcla de aguardiente de caña, limón y hierbabuena que se asocia con los marineros de Francis Drake en el siglo XVI. Con la llegada del ron se convirtió en el mojito, y bares de La Habana como La Bodeguita del Medio lo hicieron famoso en el mundo." },
      { nombre: "Sex on the Beach", vaso: "alto", color: "#F08548", base: "Vodka", precio: 27000, desc: "Zumo de naranja, granadina y vodka.", notas: ["Frutal", "Dulce"],
        historia: "Nació en la Florida a finales de los años 80, en plena temporada de vacaciones de primavera, cuando las marcas de licor competían por el trago del verano. Su nombre atrevido hizo el resto: se volvió un clásico de playa y de fiesta." },
      { nombre: "Gin Tonic", vaso: "balon", color: "#DDEADF", base: "Ginebra", precio: 27000, desc: "Ginebra y agua tónica, con romero o naranja.", notas: ["Fresco", "Burbujeante"],
        historia: "Empezó como medicina. En el siglo XIX, los soldados británicos en la India tomaban tónica con quinina para protegerse de la malaria. Como era muy amarga, le agregaron ginebra, azúcar y limón. Así nació uno de los tragos más pedidos del mundo." },
      { nombre: "Piña Colada", vaso: "alto", color: "#F5ECD0", base: "Ron", precio: 27000, desc: "Piña, ron, leche y azúcar.", notas: ["Dulce", "Tropical"],
        historia: "Se creó en 1954 en el hotel Caribe Hilton de San Juan, Puerto Rico. El bartender Ramón «Monchito» Marrero pasó tres meses probando la mezcla de ron, coco y piña. Gustó tanto que en 1978 Puerto Rico la declaró su bebida nacional." },
      { nombre: "Daiquiri", vaso: "coupe", color: "#EDF0C8", base: "Ron blanco", precio: 27000, desc: "Ron blanco, almíbar simple y zumo de limón.", notas: ["Cítrico", "Seco"],
        historia: "Debe su nombre a la playa de Daiquirí, cerca de Santiago de Cuba. Allí, hacia 1900, unos ingenieros estadounidenses de las minas de hierro mezclaban ron, limón y azúcar para el calor. Luego El Floridita de La Habana lo hizo leyenda, y Hemingway fue uno de sus clientes más fieles." },
      { nombre: "Negroni", foto: "assets/fotos/negroni.webp", vaso: "corto", color: "#B8281E", base: "Ginebra", precio: 32000, desc: "Ginebra, vermouth rojo, Campari y twist de naranja.", notas: ["Amargo", "Intenso"],
        historia: "Florencia, 1919. El conde Camillo Negroni le pidió a su bartender que le hiciera más fuerte su Americano y cambiara la soda por ginebra. El bartender le puso una rodaja de naranja para diferenciarlo, y el trago terminó llevando el apellido del conde." },
      { nombre: "Aperol Spritz", vaso: "balon", color: "#F27B2A", base: "Aperol", precio: 27000, desc: "Aperol, champaña y soda.", notas: ["Amargo", "Burbujeante"],
        historia: "El spritz viene del norte de Italia. En el siglo XIX, los soldados austriacos le agregaban un chorro de agua al vino local porque lo encontraban muy fuerte («spritzen» significa salpicar). El Aperol nació en Padua en 1919 y, con burbujas, se volvió el aperitivo naranja más famoso del mundo." }
    ]
  },
  {
    id: "picar", titulo: "Pa' picar", compacto: true,
    nota: "Elige tu tamaño · el precio aplica a las tres picadas",
    tamanos: [["2 personas", 40000], ["4 personas", 60000], ["6 personas", 90000]],
    items: [
      { nombre: "Picada Tradicional", desc: "Carne de cerdo, chicharrón, pollo, chorizo, arepitas, papa criolla, chimichurri, salsa de ajo y hogao." },
      { nombre: "Picada Costeña", desc: "Carne de cerdo, pollo, butifarras, chorizo, yuquitas, patacón, suero costeño, salsa de ajo y hogao." },
      { nombre: "Picada Línea Amarilla", desc: "Mini empanadas de carne, mini pasteles de pollo, mini empanadas de plátano y queso, guacamole y ají criollo." }
    ]
  },
  {
    id: "sin-licor", titulo: "Sin licor", compacto: true,
    items: [
      { nombre: "Mocktail", precio: 20000, desc: "Rose cider, coconut, toronja y jengibre." },
      { nombre: "Soda maracuyá", precio: 16000 },
      { nombre: "Soda mango", precio: 16000 },
      { nombre: "Soda fresa", precio: 16000 },
      { nombre: "Soda frutos rojos", precio: 16000 },
      { nombre: "Soda lychee", precio: 18000 },
      { nombre: "Soda michelada", precio: 8800 },
      { nombre: "Limonada de coco", precio: 16000 },
      { nombre: "Limonada de cereza", precio: 16000 },
      { nombre: "Limonada de hierbabuena", precio: 16000 },
      { nombre: "Limonada de sandía", precio: 16000 },
      { nombre: "Limonada natural", precio: 8800 }
    ]
  },
  {
    id: "licores", titulo: "Licores", compacto: true,
    grupos: [
      { titulo: "Aguardientes", cols: ["litro", "botella", "media", "copa"], items: [
        { nombre: "Aguardiente Antioqueño sin azúcar", precios: { litro: 155000, botella: 125000, media: 75000, copa: 7000 } },
        { nombre: "Aguardiente Antioqueño tapa verde", precios: { litro: 155000, botella: 125000, media: 75000, copa: 7000 } },
        { nombre: "Aguardiente Antioqueño tradicional", precios: { litro: 155000, botella: 125000, media: 75000, copa: 7000 } },
        { nombre: "Aguardiente Manzanares", precios: { litro: 165000, botella: 150000, media: 85000, copa: 10000 } }
      ]},
      { titulo: "Ron", cols: ["botella", "media", "copa"], items: [
        { nombre: "Ron Medellín 3 años", precios: { botella: 137500, media: 82500, copa: 8000 } },
        { nombre: "Ron Medellín 5 años", precios: { botella: 160000, media: 93000, copa: 8000 } },
        { nombre: "Ron Medellín 8 años", precios: { botella: 198000, media: 115500, copa: 10000 } },
        { nombre: "Ron Viejo de Caldas", precios: { botella: 165000, media: 85000, copa: 8000 } },
        { nombre: "Ron Viejo de Caldas 5 años", precios: { botella: 170500, media: 93500 } },
        { nombre: "Ron Viejo de Caldas 8 años", precios: { botella: 231000, media: 126500, copa: 10000 } },
        { nombre: "Ron Viejo de Caldas Esencial", precios: { botella: 121000, media: 77000 } },
        { nombre: "Ron Carbón", precios: { botella: 379000, copa: 20000 } }
      ]},
      { titulo: "Whisky", cols: ["botella", "media", "copa"], items: [
        { nombre: "Buchanan's 12 años", precios: { botella: 385000, media: 231000, copa: 20900 } },
        { nombre: "Buchanan's Master", precios: { botella: 462000 } },
        { nombre: "Old Parr 12 años", precios: { botella: 363000, media: 270000, copa: 20900 } },
        { nombre: "Johnnie Walker Black Label", precios: { botella: 400000 } },
        { nombre: "Johnnie Walker Red Label", precios: { botella: 181500 } }
      ]},
      { titulo: "Vodka", cols: ["botella", "media", "copa"], items: [
        { nombre: "Vodka Absolut", precios: { botella: 220000, media: 132000, copa: 13000 } },
        { nombre: "Vodka Smirnoff", precios: { botella: 121000 } },
        { nombre: "Vodka Smirnoff Tamarindo", precios: { botella: 125000 } },
        { nombre: "Vodka Smirnoff Lulo", precios: { botella: 121000 } }
      ]},
      { titulo: "Tequila", cols: ["botella", "media", "copa"], items: [
        { nombre: "José Cuervo", precios: { botella: 220000, media: 126500, copa: 14000 } },
        { nombre: "Tequila Jimador Blanco", precios: { botella: 242000, copa: 14000 } },
        { nombre: "Tequila Jimador Reposado", precios: { botella: 280000, media: 170500, copa: 15000 } },
        { nombre: "Don Julio Silver", precios: { botella: 533000 } },
        { nombre: "Don Julio Añejo", precios: { botella: 660000 } },
        { nombre: "Don Julio Reposado", precios: { botella: 660000 } },
        { nombre: "Don Julio 70", precios: { botella: 935000 } }
      ]},
      { titulo: "Ginebra", cols: ["botella", "copa"], items: [
        { nombre: "Gordon's", precios: { botella: 181500, copa: 11000 } },
        { nombre: "Tanqueray", precios: { botella: 379500 } },
        { nombre: "Selva", precios: { botella: 420000, copa: 27500 } },
        { nombre: "Hendrick's", precios: { botella: 544000 } }
      ]},
      { titulo: "Baileys", cols: ["botella", "media", "copa"], items: [
        { nombre: "Baileys", precios: { botella: 198000, media: 132000, copa: 16500 } }
      ]},
      { titulo: "Mamajuana", cols: ["copa"], items: [
        { nombre: "Mamajuana", precios: { copa: 12000 } },
        { nombre: "Mamajuana on the rocks", precios: { copa: 24000 } }
      ]},
      { titulo: "Vinos", cols: ["botella", "copa"], items: [
        { nombre: "Vino", precios: { copa: 25000 } },
        { nombre: "Vino caliente", precios: { copa: 27000 } },
        { nombre: "Sangría (5 personas)", precios: { botella: 99000, copa: 29000 } },
        { nombre: "Vino blanco Las Moras Chardonnay", precios: { botella: 132000 } },
        { nombre: "Vino tinto Las Moras Cabernet", precios: { botella: 132000 } },
        { nombre: "Vino tinto Las Moras Malbec", precios: { botella: 132000 } }
      ]}
    ]
  },
  {
    id: "cervezas", titulo: "Cervezas", compacto: true,
    items: [
      { nombre: "Águila Light", precio: 7500 },
      { nombre: "Águila Original", precio: 7500 },
      { nombre: "Póker", precio: 7500 },
      { nombre: "Pilsen", precio: 7500 },
      { nombre: "Club Colombia", precio: 9500 },
      { nombre: "Coronita", precio: 8000 },
      { nombre: "Corona", precio: 12000 },
      { nombre: "Costeñita", precio: 7000 },
      { nombre: "Stella Artois", precio: 14000 },
      { nombre: "Tres Cordilleras", precio: 13000 },
      { nombre: "Heineken", precio: 12000 },
      { nombre: "Smirnoff Roja", precio: 14000 },
      { nombre: "Smirnoff Verde", precio: 14000 }
    ]
  },
  {
    id: "bebidas", titulo: "Bebidas", compacto: true,
    items: [
      { nombre: "Agua Hatsu", precio: 5500 },
      { nombre: "Soda Bretaña", precio: 5500 },
      { nombre: "Soda Hatsu", precio: 8000 },
      { nombre: "Té Hatsu", precio: 9000 },
      { nombre: "Gatorade", precio: 9000 },
      { nombre: "Electrolit", precio: 16500 },
      { nombre: "Red Bull", precio: 16500 },
      { nombre: "Coca-Cola", precio: 5500 },
      { nombre: "Sprite", precio: 5500 },
      { nombre: "Cuatro", precio: 5500 }
    ]
  },
  {
    id: "cafe", titulo: "Café", compacto: true,
    items: [
      { nombre: "Naranjada de café", precio: 12000 },
      { nombre: "Espresso", precio: 5000 },
      { nombre: "Americano", precio: 6000 },
      { nombre: "Capuccino caliente o frío", precio: 8000 },
      { nombre: "Frapuccino", precio: 12000 },
      { nombre: "Latte caliente o frío", precio: 8000 },
      { nombre: "Aromática", precio: 3000 },
      { nombre: "Mocaccino", precio: 10000 },
      { nombre: "Macchiato", precio: 6000 },
      { nombre: "Affogato", precio: 10000 },
      { nombre: "Infusión", precio: 8000 }
    ]
  }
];
