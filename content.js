// BACONDEV | CONTENIDO DEL PORTAFOLIO
// Edita este archivo con Bloc de notas o VS Code. Guarda como UTF-8 y recarga el HTML.
// es = español, en = inglés. Conserva las comillas, llaves y comas de los ejemplos.
// Guarda tus archivos en media/ y escribe la ruta completa, por ejemplo "media/yunque-lado.png".
// Puedes usar .webp, .png o .jpg para fotos y .mp4 para videos. Respeta mayúsculas y extensiones.
// Añade, borra o mueve entradas copiando cada bloque completo, desde { hasta }, incluido.
// id es un nombre único sin espacios. No lo repitas en una lista. null deja un dato opcional vacío.
//
// Una foto extra para una tarjeta o para un sistema (dentro de photos: [ ... ]):
// { image: "media/yunque-lado.png", caption: { es: "Vista lateral", en: "Side view" } },
// Puedes añadir label: { es: "Lado", en: "Side" } para acortar el botón en las fotos de sistemas.
// Para una tarjeta también puedes añadir videos: ["media/yunque-demo.mp4"],
// y para un modelo puedes añadir tris: 1200, si verificaste el conteo en Blender.
// DEMOS DE YOUTUBE: busca youtube: "" y pega cada enlace en su ficha.
// Los videos aparecen encima de las fotos. local guarda la ruta del MP4 para cuando falte el enlace.

const content = {

  // Nombre, avatar y enlace de Roblox.
  identity: {
    name: "BaconDev",
    logoLetter: "B",
    robloxName: "Doggy5842",
    robloxProfile: "https://www.roblox.com/es/users/1119726977/profile",
    pageTitle: { es: "BaconDev — Portafolio de Roblox", en: "BaconDev — Roblox Portfolio" },
    avatar: "media/avatar.webp",
    avatarAlt: { es: "Avatar de Roblox", en: "Roblox avatar" },
  },
  role: { es: "Modelador 3D, diseñador de UI y sistemas de juego para Roblox", en: "3D modeler, UI designer and gameplay systems designer for Roblox" },
  intro: {
    es: "Hago modelos low poly estilizados, interfaces y sistemas para Roblox con un estilo visual común.",
    en: "I make stylized low-poly models, Roblox interfaces and gameplay systems with a shared visual style.",
  },

  // Disponibilidad, botones del inicio y etiquetas de los contadores.
  hero: {
    availability: { es: "Disponible para encargos · unas 8 h al día", en: "Open to commissions · about 8 h a day" },
    viewWork: { es: "Ver mi trabajo", en: "See my work" },
    hireMe: { es: "Contáctame", en: "Hire me" },
    robloxProfileButton: { es: "Perfil de Roblox", en: "Roblox profile" },
    modelCount: { es: "modelos 3D", en: "3D models" },
    interfaceCount: { es: "pantallas de UI", en: "UI screens" },
    systemCount: { es: "sistemas", en: "systems" },
  },

  // Menú superior, idioma, tema y enlace para volver arriba.
  navigation: {
    galleryTitle: { es: "Galería", en: "Gallery" },
    systemsLink: { es: "Sistemas", en: "Systems" },
    comparisonsTitle: { es: "Antes y después", en: "Before and after" },
    processTitle: { es: "Cómo trabajo", en: "How I work" },
    contactLink: { es: "Contacto", en: "Contact" },
    backToTop: { es: "Volver arriba", en: "Back to top" },
    themeDay: { es: "Día", en: "Day" },
    themeNight: { es: "Noche", en: "Night" },
    navigationLabel: { es: "Navegación del portafolio", en: "Portfolio navigation" },
    languageLabel: { es: "Idioma", en: "Language" },
    themeLabel: { es: "Tema de color", en: "Color theme" },
    spanishButton: "ES",
    englishButton: "EN",
  },

  // Foto y textos del minijuego.
  minigame: {
    image: "media/anvil.png",
    title: { es: "Golpea el yunque", en: "Strike the anvil" },
    instructions: {
      es: "Golpea cuando el marcador esté en la zona verde. También sirve la barra espaciadora.",
      en: "Hit when the marker is on the green zone. Space also works.",
    },
    strikeButton: { es: "¡Golpear!", en: "Strike!" },
    streak: { es: "racha", en: "streak" },
    best: { es: "récord", en: "best" },
    hitMessage: { es: "¡Perfecto!", en: "Perfect!" },
    missMessage: { es: "Fallaste. Intenta otra vez.", en: "Missed. Try again." },
  },

  // Nombres y textos de las categorías. También las etiquetas del visor de fotos.
  gallery: {
    disciplines: {
      modeling: {
        title: { es: "Modelado 3D", en: "3D modeling" },
        short: { es: "Objetos y equipo", en: "Props and equipment" },
        summary: {
          es: "Estaciones, herramientas y equipo low poly diseñados para distinguirse a escala de juego.",
          en: "Low-poly stations, tools and equipment designed to read clearly at game scale.",
        },
      },
      interfaces: {
        title: { es: "Interfaces", en: "Interfaces" },
        short: { es: "Menús e interfaz en juego", en: "Menus and HUD" },
        summary: {
          es: "Paleta común y controles claros en distintas resoluciones. Adaptadas a móvil horizontal. La vista vertical aún no está optimizada.",
          en: "A shared palette and clear controls across resolutions. Landscape mobile is supported. Portrait mobile is not optimized.",
        },
      },
      systems: {
        title: { es: "Sistemas de juego", en: "Gameplay systems" },
        short: { es: "Prototipos en Luau", en: "Luau prototypes" },
        summary: {
          es: "Sistemas que diseño e integro, con Luau escrito con ayuda de IA bajo mi dirección y revisión.",
          en: "Gameplay systems I design and integrate, with AI-assisted Luau that I direct and review.",
        },
      },
    },
    trisLabel: { es: "tris", en: "tris" },
    close: { es: "Cerrar", en: "Close" },
    view: { es: "Ver", en: "View" },
  },

  // Tarjetas de modelos. El orden de esta lista es el orden de la galería.
  models: [
    {
      id: "forge-set",
      image: "media/forge.png",
      title: { es: "Conjunto de forja", en: "Forge set" },
      summary: { es: "Yunque, crisol y tanque", en: "Anvil, crucible and quench tank" },
      description: {
        es: "Tres estaciones low poly con una paleta común y formas fáciles de distinguir.",
        en: "Three low-poly stations with a shared palette and distinct silhouettes.",
      },
      photos: [
        { image: "media/anvil.png", caption: { es: "Yunque", en: "Anvil" } },
        { image: "media/crisol.png", caption: { es: "Crisol", en: "Crucible" } },
        { image: "media/tank.png", caption: { es: "Tanque de enfriamiento", en: "Quench tank" } },
      ],
    },
    {
      id: "workbench",
      image: "media/workbench.png",
      title: { es: "Banco de trabajo", en: "Workbench" },
      summary: { es: "Estación de fabricación detallada", en: "Detailed crafting station" },
      description: { es: "Banco low poly con herramientas colgadas, remaches y espacio de guardado.", en: "Low-poly workbench with hanging tools, fasteners and storage." },
      photos: [],
    },
    {
      id: "furnace",
      image: "media/furnace.png",
      title: { es: "Horno de piedra", en: "Stone furnace" },
      summary: { es: "Estación de piedra detallada", en: "Detailed stone station" },
      description: { es: "Horno low poly con un arco de piedra y una chimenea fáciles de distinguir.", en: "A low-poly stone furnace with a clear arch and chimney." },
      photos: [],
    },
    {
      id: "anvil",
      image: "media/anvil.png",
      title: { es: "Yunque de forja", en: "Forging anvil" },
      summary: { es: "Pieza de forja", en: "Forging prop" },
      description: { es: "Yunque anguloso sobre una base de madera con aros remachados.", en: "An angular anvil on a timber base with riveted bands." },
      photos: [],
    },
    {
      id: "crucible",
      image: "media/crisol.png",
      title: { es: "Estación de crisol", en: "Crucible station" },
      summary: { es: "Estación de forja", en: "Forging station" },
      description: { es: "Crisol low poly con una superficie de trabajo del conjunto de forja.", en: "A low-poly crucible and work surface from the forge set." },
      photos: [],
    },
    {
      id: "tank",
      image: "media/tank.png",
      title: { es: "Tanque de enfriamiento", en: "Quench tank" },
      summary: { es: "Pieza de forja", en: "Forging prop" },
      description: { es: "Tanque de enfriamiento compacto con un marco reforzado.", en: "A compact quench tank with a reinforced frame." },
      photos: [],
    },
    {
      id: "leather",
      image: "media/leatherworkbench.png",
      title: { es: "Mesa de cuero", en: "Leatherworking table" },
      summary: { es: "Estación de cuero", en: "Leatherworking station" },
      description: { es: "Mesa estilizada con una piel extendida y herramientas de corte.", en: "A stylized table with a stretched hide and cutting tools." },
      photos: [],
    },
    {
      id: "pickaxe",
      image: "media/copper-pickaxe.png",
      title: { es: "Pico de cobre", en: "Copper pickaxe" },
      summary: { es: "Herramienta de recolección", en: "Gathering tool" },
      description: { es: "Pico de cobre facetado y fácil de reconocer a escala de juego.", en: "A faceted copper pickaxe that reads clearly at game scale." },
      photos: [],
    },
    {
      id: "armor",
      image: "media/leaf-armor-complete.png",
      title: { es: "Armadura de hojas", en: "Leaf armor" },
      summary: { es: "Equipo de personaje", en: "Character equipment" },
      description: { es: "Armadura estilizada de hojas en capas con una silueta clara.", en: "Stylized leaf armor with layered foliage and a clear silhouette." },
      photos: [],
    },
    {
      id: "basic-chest",
      image: "media/basic-chest.png",
      title: { es: "Cofre básico", en: "Basic chest" },
      summary: { es: "Objeto low poly", en: "Low-poly prop" },
      description: { es: "Cofre de madera con tapa curva y refuerzos metálicos.", en: "Wooden chest with a curved lid and metal bands." },
      photos: [],
    },
    {
      id: "fox-armor",
      image: "media/foxy-armor-complete.png",
      title: { es: "Armadura de zorro", en: "Fox armor" },
      summary: { es: "Equipo de personaje", en: "Character equipment" },
      description: { es: "Conjunto estilizado con casco de zorro y una paleta naranja y crema.", en: "Stylized armor with a fox helmet and an orange and cream palette." },
      photos: [],
    },
    {
      id: "goblin-armor",
      image: "media/goblin-armor-complete.png",
      title: { es: "Armadura de goblin", en: "Goblin armor" },
      summary: { es: "Equipo de personaje", en: "Character equipment" },
      description: { es: "Conjunto low poly de tonos tierra, con casco de orejas puntiagudas.", en: "Earth-toned low-poly armor with a pointed-ear helmet." },
      photos: [],
    },
  ],

  // Tarjetas de interfaces. Usa photos para agregar capturas al abrir una tarjeta.
  interfaces: [
    {
      id: "inventory",
      image: "media/inventory.png",
      title: { es: "Inventario", en: "Inventory" },
      summary: { es: "Búsqueda y filtros", en: "Search and filters" },
      description: {
        es: "Explora los objetos y revisa la capacidad en una cuadrícula clara con iconos coherentes.",
        en: "Browse items and check capacity in a clear grid with consistent icons.",
      },
      photos: [
        {
          image: "media/inventory-mobile.png",
          caption: { es: "Prueba en móvil horizontal", en: "Landscape mobile playtest" },
        },
      ],
    },
    {
      id: "pets",
      image: "media/petstorage.png",
      title: { es: "Almacén de mascotas", en: "Pet storage" },
      summary: { es: "Colección y equipo", en: "Collection and loadout" },
      description: {
        es: "Consulta la colección y distingue las mascotas equipadas de un vistazo. Las tarjetas y los iconos comparten el estilo del inventario.",
        en: "Browse your collection and spot equipped pets at a glance. Cards and icons share the inventory’s visual style.",
      },
      photos: [
        {
          image: "media/petstorage-mobile.png",
          caption: { es: "Prueba en móvil horizontal", en: "Landscape mobile playtest" },
        },
      ],
    },
    {
      id: "attributes",
      image: "media/attributes.png",
      title: { es: "Árbol de atributos", en: "Attribute tree" },
      summary: { es: "Menú de progresión", en: "Progression menu" },
      description: { es: "Consulta las ramas disponibles y los requisitos de cada nodo.", en: "See the available branches and what each node needs." },
      photos: [
        {
          image: "media/attributes-mobile.png",
          caption: { es: "Vista en móvil horizontal", en: "Landscape mobile view" },
        },
      ],
    },
    {
      id: "profile",
      image: "media/profile.png",
      title: { es: "Perfil de jugador", en: "Player profile" },
      summary: { es: "Equipo y estadísticas", en: "Equipment and stats" },
      description: { es: "Consulta tu avatar, equipo y estadísticas en un solo panel.", en: "See your avatar, equipment and stats in one panel." },
      photos: [
        {
          image: "media/profile-mobile.png",
          caption: { es: "Prueba en móvil horizontal", en: "Landscape mobile playtest" },
        },
      ],
    },
    {
      id: "generator-ui",
      image: "media/generator.png",
      title: { es: "Panel de generadores", en: "Generator panel" },
      summary: { es: "Producción de recursos", en: "Resource production" },
      description: {
        es: "Consulta los recursos guardados, retíralos y revisa los requisitos de mejora.",
        en: "Check stored resources, withdraw them and review upgrade requirements.",
      },
      photos: [
        {
          image: "media/generator-mobile.png",
          caption: { es: "Vista en móvil horizontal", en: "Landscape mobile view" },
        },
      ],
    },
    {
      id: "crates-ui",
      image: "media/crates.png",
      title: { es: "Selección de cajas", en: "Crate selection" },
      summary: { es: "Vista previa de cajas", en: "Crate preview" },
      description: { es: "Revisa la caja, sus recompensas y su costo de apertura.", en: "Preview the crate, its rewards and its opening cost." },
      photos: [
        {
          image: "media/crates-mobile.png",
          caption: { es: "Vista en móvil horizontal", en: "Landscape mobile view" },
        },
      ],
    },
    {
      id: "notifications",
      image: "media/notifications.webp",
      title: { es: "Notificaciones", en: "Notifications" },
      summary: { es: "Avisos de juego", en: "Action feedback" },
      description: { es: "Consulta el resultado de una acción y los objetos recién recogidos.", en: "See the result of an action and recently collected items." },
      photos: [],
    },
    {
      id: "shortcuts",
      image: "media/screenbuttons.png",
      title: { es: "Accesos rápidos", en: "Quick-access buttons" },
      summary: { es: "Navegación en pantalla", en: "In-game navigation" },
      description: { es: "Abre los menús principales desde un grupo compacto de botones ilustrados.", en: "Open common menus from a small row of illustrated controls." },
      photos: [
        {
          image: "media/screenbuttons-mobile.png",
          caption: { es: "Vista en móvil horizontal", en: "Landscape mobile view" },
        },
      ],
    },
  ],

  // Etiquetas comunes de las fichas. defaultContribution se usa si contribution es null.
  systemText: {
    title: { es: "Sistemas de juego", en: "Gameplay systems" },
    overviewHeading: { es: "De qué trata", en: "What it is" },
    flowHeading: { es: "Cómo funciona", en: "How it works" },
    contributionHeading: { es: "Mi parte", en: "My part" },
    defaultContribution: {
      es: "Diseño la arquitectura y la integración. La IA me ayuda a escribir Luau bajo mi dirección y revisión.",
      en: "I design the architecture and integration. AI helps write the Luau code under my direction and review.",
    },
    challengeHeading: { es: "Reto", en: "Challenge" },
    resultHeading: { es: "Resultado", en: "Result" },
    codeHeading: { es: "Código", en: "Code" },
    introduction: { es: "Muestras de juego con explicaciones breves, capturas y demos.", en: "Gameplay samples with short overviews, screenshots and demos." },
    watchOnYoutube: { es: "Ver en YouTube", en: "Watch on YouTube" },
    demo: { es: "Video de la demo", en: "Demo video" },
    pending: { es: "Próximamente", en: "Coming soon" },
    screenshots: { es: "Capturas del sistema", en: "System screenshots" },
    enlarge: { es: "Ampliar", en: "Enlarge" },
  },

  // Fichas de sistemas. La primera foto es la portada. videos admite uno o varios MP4.
  systems: [
    {
      id: "inventory-system",
      title: { es: "Sistema de inventario", en: "Inventory system" },
      tags: ["Luau", "Roblox Studio"],
      summary: {
        es: "El jugador recoge objetos y revisa su capacidad en un inventario con categorías, búsqueda y filtros.",
        en: "Players pick up items and check their capacity in an inventory with categories, search, and filters.",
      },
      contribution: {
        es: "Diseñé la arquitectura e integré el inventario con la recolección, la fabricación y los generadores. Usé IA como apoyo para escribir Luau y revisé y probé el código en Studio.",
        en: "I designed the architecture and integrated the inventory with item pickups, crafting, and generators. I used AI to help write Luau, then reviewed and tested the code in Studio.",
      },
      flow: [
        {
          title: { es: "Recoger", en: "Pick up" },
          description: { es: "Recoge un objeto y búscalo en el inventario.", en: "Pick up an item and find it in your inventory." },
        },
        {
          title: { es: "Encontrar", en: "Find" },
          description: { es: "Busca por nombre o usa las categorías y los filtros.", en: "Search by name or browse with categories and filters." },
        },
        {
          title: { es: "Revisar capacidad", en: "Check capacity" },
          description: { es: "Consulta cuánto espacio te queda.", en: "See how much space you have left." },
        },
      ],
      photos: [
        { image: "media/inventory.png", caption: { es: "Inventario en PC", en: "Desktop inventory" }, label: { es: "PC", en: "Desktop" } },
        { image: "media/inventory-mobile.png", caption: { es: "Inventario en móvil horizontal", en: "Inventory in mobile landscape" }, label: { es: "Móvil", en: "Mobile" } },
      ],
      videos: [
        {
          title: { es: "Inventario", en: "Inventory" },
          youtube: "https://youtu.be/hpJt-XiyYu4?si=PMgtesgFCfKNzPzg", // Demo del sistema de inventario.
        },
      ],
    },
    {
      id: "crafting",
      title: { es: "Fabricación y forja", en: "Crafting & forging" },
      tags: [
        "Luau",
        "Roblox Studio",
        { es: "Cliente–servidor", en: "Client–server" },
        { es: "En desarrollo: 4 de 6 estaciones funcionando", en: "In development: 4 of 6 stations working" },
      ],
      summary: {
        es: "Usa una estación, desbloquea una receta y completa un minijuego para fabricar un objeto.",
        en: "Use a station, unlock a recipe and complete a minigame to craft an item.",
      },
      contribution: null,
      flow: [
        {
          title: { es: "Receta", en: "Recipe" },
          description: { es: "Desbloquea una receta y elige una estación.", en: "Unlock a recipe and choose a station." },
        },
        {
          title: { es: "Servidor", en: "Server" },
          description: {
            es: "Comprueba materiales, distancia y acceso a la receta. En Forja también revisa la rareza.",
            en: "Checks materials, distance and recipe access. Forging also checks rarity.",
          },
        },
        {
          title: { es: "Fabricación", en: "Crafting" },
          description: { es: "Completa el minijuego y recibe el objeto.", en: "Complete the minigame and receive the item." },
        },
      ],
      challenge: {
        es: "Conecté los tres minijuegos de Forja y ajusté el arrastre de la mesa de trabajo a distintas resoluciones.",
        en: "I connected three forging minigames and tuned the workbench drag across resolutions.",
      },
      result: { es: "El flujo va de elegir la receta a recibir el objeto terminado.", en: "The flow goes from choosing a recipe to receiving the finished item." },
      code: null,
      photos: [
        {
          image: "media/forge.png",
          caption: { es: "Estaciones de forja: yunque, crisol y tanque", en: "Forge stations: anvil, crucible and quench tank" },
          label: { es: "Conjunto", en: "Forge set" },
        },
        {
          image: "media/crisol.png",
          caption: { es: "Estaciones, recetas y minijuegos", en: "Stations, recipes and minigames" },
          label: { es: "Crisol", en: "Crucible" },
        },
        {
          image: "media/anvil.png",
          caption: { es: "Yunque de forja", en: "Forging anvil" },
          label: { es: "Yunque", en: "Anvil" },
        },
        {
          image: "media/tank.png",
          caption: { es: "Tanque de enfriamiento", en: "Quench tank" },
          label: { es: "Tanque", en: "Quench tank" },
        },
        {
          image: "media/workbench.png",
          caption: { es: "Mesa de trabajo para fabricación", en: "Crafting workbench" },
          label: { es: "Mesa de trabajo", en: "Workbench" },
        },
        {
          image: "media/inventory.png",
          caption: { es: "Vista del inventario que recibe los objetos", en: "Inventory view for finished items" },
          label: { es: "Inventario", en: "Inventory" },
        },
      ],
      videos: [
        {
          title: { es: "Forja", en: "Forging" },
          youtube: "https://youtu.be/WQfzxkaj2KE", // Pega aquí el enlace de YouTube entre las comillas.
          local: "media/forge-demo.mp4",
        },
        {
          title: { es: "Taller", en: "Workbench" },
          youtube: "https://youtu.be/e5038XDsT4A", // Pega aquí el enlace de YouTube entre las comillas.
          local: "media/workbench-demo.mp4",
        },
      ],
    },
    {
      id: "production",
      title: { es: "Generadores de recursos", en: "Resource generators" },
      tags: [
        "Luau",
        "Roblox Studio",
        { es: "Cliente–servidor", en: "Client–server" },
      ],
      summary: {
        es: "Los generadores modulares producen recursos con el tiempo y permiten mejoras.",
        en: "Modular generators produce resources over time and support upgrades.",
      },
      contribution: null,
      flow: [
        {
          title: { es: "Producir", en: "Produce" },
          description: { es: "El generador guarda recursos con el tiempo.", en: "The generator stores resources over time." },
        },
        {
          title: { es: "Recoger", en: "Collect" },
          description: { es: "Retira los recursos al inventario.", en: "Withdraw resources into inventory." },
        },
        {
          title: { es: "Mejorar", en: "Upgrade" },
          description: { es: "Revisa los requisitos y mejora el generador.", en: "Check the requirements and upgrade the generator." },
        },
      ],
      challenge: null,
      result: null,
      code: null,
      photos: [
        {
          image: "media/generator.png",
          caption: { es: "Producción y mejoras", en: "Production and upgrades" },
          label: { es: "Generador", en: "Generator" },
        },
        {
          image: "media/inventory.png",
          caption: { es: "El inventario recibe los recursos retirados", en: "Inventory receives collected resources" },
          label: { es: "Inventario", en: "Inventory" },
        },
      ],
      videos: [
        {
          title: { es: "Generadores", en: "Generators" },
          youtube: "https://youtu.be/pRturelnme8", // Pega aquí el enlace de YouTube entre las comillas.
          local: "media/generator-demo.mp4",
        },
      ],
    },
    {
      id: "progression",
      title: { es: "Progresión de atributos", en: "Attribute progression" },
      tags: [
        "Luau",
        "Roblox Studio",
        { es: "Cliente–servidor", en: "Client–server" },
      ],
      summary: {
        es: "Gana puntos de atributo haciendo actividades y gástalos en un árbol de nodos.",
        en: "Earn attribute points by doing activities. Spend them in a node tree.",
      },
      contribution: null,
      flow: [
        {
          title: { es: "Ganar", en: "Earn" },
          description: { es: "Las actividades dan puntos de atributo.", en: "Activities award attribute points." },
        },
        {
          title: { es: "Elegir", en: "Choose" },
          description: { es: "Explora los nodos y revisa sus requisitos.", en: "Browse nodes and check their requirements." },
        },
        {
          title: { es: "Desbloquear", en: "Unlock" },
          description: { es: "Gasta puntos para desbloquear un nodo.", en: "Spend points to unlock a node." },
        },
      ],
      challenge: null,
      result: null,
      code: null,
      photos: [
        {
          image: "media/attributes.png",
          caption: { es: "Puntos de atributo y nodos", en: "Attribute points and nodes" },
          label: { es: "Árbol de atributos", en: "Skill tree" },
        },
        {
          image: "media/profile.png",
          caption: { es: "Panel de estadísticas del jugador", en: "Related player stats panel" },
          label: { es: "Perfil", en: "Profile" },
        },
      ],
      videos: [
        {
          title: { es: "Progresión", en: "Progression" },
          youtube: "https://youtu.be/5IGNNqnTfwE", // Pega aquí el enlace de YouTube entre las comillas.
          local: "media/attributes-demo.mp4",
        },
      ],
    },
  ],
  comparisonsText: {
    introduction: { es: "Cómo cambió mi trabajo al mejorarlo.", en: "How my work changed as I improved it." },
    beforeLabel: { es: "Antes", en: "Before" },
    afterLabel: { es: "Ahora", en: "Now" },
  },

  // Cada comparación se muestra cuando tiene before y after. Sustituye null por una foto para activarla.
  comparisons: [
    {
      title: { es: "Inventario", en: "Inventory" },
      before: {
        image: "media/old-inventory.webp",
        caption: { es: "Primera versión: temporal y sin adaptarse a móvil.", en: "First version: temporary and not adapted to mobile." },
      },
      after: {
        image: "media/inventory.png",
        caption: {
          es: "Ahora: categorías, búsqueda, filtros, capacidad y probado en móvil horizontal.",
          en: "Now: categories, search, filters, capacity, and tested in landscape mobile.",
        },
      },
    },
    {
      title: { es: "Modelos del taller", en: "Workshop models" },
      before: null,
      after: {
        image: "media/workshop.webp",
        caption: { es: "Estaciones finales, modeladas en Blender.", en: "Final stations, modeled in Blender." },
      },
    },
  ],

  // Bloques de Cómo trabajo. Cada uno tiene un título y una lista de pasos.
  process: [
    {
      title: { es: "Modelos 3D", en: "3D models" },
      steps: [
        {
          title: { es: "Idea y boceto", en: "Idea and sketch" },
          description: { es: "Boceto la pieza y en algunos casos uso IA como referencia.", en: "I sketch the piece, sometimes using AI as a reference." },
        },
        {
          title: { es: "Bloque base", en: "Block-out" },
          description: { es: "Armo la forma con partes simples para revisar proporciones.", en: "I build the shape with simple parts to check proportions." },
        },
        {
          title: { es: "Modelado en Blender", en: "Modeling in Blender" },
          description: { es: "Lo modelo yo mismo, cada pieza separada.", en: "I model it myself, each piece separate." },
        },
        {
          title: { es: "Color en Studio", en: "Color in Studio" },
          description: { es: "Coloreo cada pieza dentro de Roblox Studio.", en: "I color each piece inside Roblox Studio." },
        },
      ],
    },
    {
      title: { es: "Interfaces", en: "Interfaces" },
      steps: [
        {
          title: { es: "Versión funcional", en: "Working version" },
          description: { es: "Primero una versión temporal que funcione.", en: "First a temporary version that works." },
        },
        {
          title: { es: "Rediseño", en: "Redesign" },
          description: { es: "La rehago con una plantilla reutilizable y diseño adaptable.", en: "I rebuild it with a reusable template and an adaptable layout." },
        },
        {
          title: { es: "Pruebas", en: "Testing" },
          description: { es: "Pruebo en computador y en móvil.", en: "I test on computer and mobile." },
        },
      ],
    },
    {
      title: { es: "Sistemas de juego", en: "Gameplay systems" },
      steps: [
        {
          title: { es: "Describir", en: "Describe" },
          description: {
            es: "Explico qué necesita, por ejemplo guardar objetos, apilar y capacidad ampliable.",
            en: "I explain what it needs, such as saving items, stacking, and expandable capacity.",
          },
        },
        {
          title: { es: "Construir por partes", en: "Build in parts" },
          description: { es: "Pido y reviso cada parte, una por una.", en: "I request and review each part one by one." },
        },
        {
          title: { es: "Conectar", en: "Connect" },
          description: { es: "Lo conecto con los sistemas existentes, dando todo el contexto.", en: "I link it to existing systems, giving full context." },
        },
        {
          title: { es: "Probar", en: "Test" },
          description: { es: "Reviso cada cosa en Studio antes de seguir.", en: "I check each thing in Studio before moving on." },
        },
      ],
    },
  ],
  servicesText: {
    title: { es: "Servicios", en: "Services" },
    seeServices: { es: "Ver servicios", en: "See services" },
  },

  // Tarjetas de servicios. Puedes añadir otra con title y description.
  services: [
    {
      title: { es: "Modelado 3D", en: "3D modeling" },
      description: {
        es: "Herramientas, estaciones y equipo low poly de un mismo mundo. Los modelo a mano y a veces uso bocetos de IA como referencia.",
        en: "Low-poly tools, stations and equipment that fit the same world. I model them by hand, sometimes using AI sketches as reference.",
      },
    },
    {
      title: { es: "Interfaces de juego", en: "Game interfaces" },
      description: {
        es: "Menús e interfaces de juego para distintas resoluciones, incluido móvil horizontal. La vista vertical aún no está optimizada.",
        en: "Clean menus and HUDs for multiple resolutions, including landscape mobile. Portrait mobile is not optimized.",
      },
    },
    {
      title: { es: "Prototipos de juego", en: "Gameplay prototypes" },
      description: {
        es: "Fabricación, producción y progresión diseñadas e integradas en Roblox Studio.",
        en: "Crafting, resource production and progression systems designed and integrated in Roblox Studio.",
      },
    },
  ],

  // Datos de contacto y lista de facts. Conserva la @ en tu usuario si quieres mostrarla.
  contact: {
    platform: "Discord",
    username: "@bacondev_",
    title: { es: "Hablemos de tu proyecto.", en: "Let’s talk about your build." },
    introduction: { es: "Cuéntame qué estás creando, qué necesitas y para cuándo.", en: "Tell me what you’re making, what you need, and when you need it." },
    copyButton: { es: "Copiar usuario", en: "Copy username" },
    copiedMessage: { es: "Usuario copiado.", en: "Username copied." },
    manualCopyMessage: { es: "Selecciona y copia el usuario de arriba.", en: "Select and copy the username above." },
    facts: [
      { es: "Zona horaria: Colombia (UTC−5)", en: "Time zone: Colombia (UTC−5)" },
      { es: "Idiomas: español (nativo), inglés A2–B1", en: "Languages: Spanish (native), English A2–B1" },
      { es: "Respondo lo antes posible", en: "I reply as soon as I can" },
    ],
  },
};
