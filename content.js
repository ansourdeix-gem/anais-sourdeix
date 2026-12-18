/* =====================================================================
   CONTENU DU SITE — c'est ici que tu modifies tous les textes.
   Chaque texte existe en 3 versions : fr (français), en (anglais), es (espagnol).
   Photos et vidéos : fichiers du dossier "images", listés dans "media".
   ===================================================================== */

const TEXT = {
  fr: {
    "nav.home": "Accueil", "nav.academic": "Académique", "nav.assoc": "Associatif", "nav.pro": "Professionnel", "nav.why": "Pourquoi moi ?",
    "badge": "Business • International • Marketing • ",
    "marquee": "Développement commercial|International business|Marketing|Événementiel|Relation client|Communication",
    "home.eyebrow": "Candidature de stage",
    "home.sub": "Étudiante en Master Direction Commerciale & International Business",
    "home.tagline": "À la recherche d’un stage de <b>3 à 6 mois</b> en développement commercial ou en international business.",
    "home.cta1": "Découvrir mon parcours", "home.cta2": "Télécharger mon CV",
    "home.persoKicker": "Qui je suis",
    "home.persoTitle": "Sportive, <em>curieuse</em> et pleine d’énergie",
    "home.persoText": "Le sport collectif m’a construite : je joue au basket depuis 2014 et j’aime transmettre en entraînant les plus jeunes. Curieuse des autres cultures, j’ai vécu un semestre aux États-Unis qui m’a donné le goût de l’international. Entre deux projets, on me trouve un livre à la main, en train de préparer un prochain voyage… ou de suivre les dernières tendances mode.",
    "home.proKicker": "Côté études & pro",
    "home.proTitle": "Le commerce, l’international <em>et le terrain</em>",
    "home.proText": "En Master 1 à l’IAE Clermont Auvergne, j’allie une formation en direction commerciale et international business à des expériences concrètes en accueil, relation client, communication et événementiel.",
    "home.exploreKicker": "Explorer", "home.exploreTitle": "Mon parcours <em>en 4 étapes</em>",
    "academic.title": "Parcours <em>académique</em>",
    "academic.intro": "Une formation en gestion et en commerce tournée vers l’international.<span class=\"sub-line\">IAE Clermont Auvergne — University of Oklahoma</span>",
    "academic.langTitle": "Langues",
    "assoc.title": "Parcours <em>associatif</em>",
    "assoc.intro": "Le monde associatif est l’endroit où j’ai appris à fédérer, communiquer et mener des projets de A à Z.",
    "pro.title": "Parcours <em>professionnel</em>",
    "pro.intro": "Événementiel, sport, banque, restauration, distribution : des expériences variées, toutes centrées sur le contact humain et le service.",
    "pro.skillsTitle": "Compétences",
    "why.title": "Pourquoi <em>moi ?</em>",
    "why.intro": "Ce que je peux apporter à votre équipe, en quelques mots… et quelques chiffres.",
    "why.seekKicker": "Ce que je recherche",
    "why.seekTitle": "Un stage de 3 à 6 mois",
    "why.seekText": "En développement commercial, international business ou dans une fonction support liée au commerce B2B.<br>Titulaire du permis B avec véhicule personnel, je suis mobile et prête à m’investir pleinement.",
    "why.cta": "Me contacter",
    "contact.kicker": "Contact", "contact.title": "Travaillons <em>ensemble</em>",
    "contact.email": "E-mail", "contact.phone": "Téléphone", "contact.cv": "CV", "contact.cvLink": "Télécharger (PDF)",
    "ui.project": "Projet", "ui.next": "Page suivante", "ui.backHome": "Retour à l’accueil",
    "ui.discover": "Découvrir", "ui.video": "Vidéo", "ui.swipe": "Faites glisser →",
    "nav.about": "À propos", "nav.contact": "Contact", "about.title": "À propos <em>de moi</em>", "ui.top": "Haut de page", "ui.projects": "Projets <em>phares</em>", "ui.also": "Et aussi", "ui.menu": "Menu",
    "seek.c1": "Relation client & commerce", "seek.c2t": "Développement", "seek.c2": "commercial", "seek.c3": "business", "seek.months": "mois", "ui.visit": "Visiter le site",
    "ui.missions": "Missions", "ui.keypoints": "Points clés", "ui.skills": "Compétences mobilisées"
  },

  en: {
    "nav.home": "Home", "nav.academic": "Education", "nav.assoc": "Volunteering", "nav.pro": "Experience", "nav.why": "Why me?",
    "badge": "Business • International • Marketing • ",
    "marquee": "Business development|International business|Marketing|Events|Customer relations|Communication",
    "home.eyebrow": "Internship application",
    "home.sub": "Master’s student in Sales Management & International Business",
    "home.tagline": "Looking for a <b>3 to 6-month internship</b> in business development or international business.",
    "home.cta1": "Discover my journey", "home.cta2": "Download my CV",
    "home.persoKicker": "Who I am",
    "home.persoTitle": "Sporty, <em>curious</em> and full of energy",
    "home.persoText": "Team sports shaped who I am: I have played basketball since 2014 and love passing it on by coaching young players. Curious about other cultures, I spent a semester in the United States that gave me a real taste for international life. Between projects, you’ll find me with a book in hand, planning my next trip… or keeping up with the latest fashion trends.",
    "home.proKicker": "Studies & work",
    "home.proTitle": "Business, international <em>and hands-on</em>",
    "home.proText": "A first-year Master’s student at IAE Clermont Auvergne, I combine studies in sales management and international business with hands-on experience in front-desk work, customer relations, communication and events.",
    "home.exploreKicker": "Explore", "home.exploreTitle": "My journey <em>in 4 steps</em>",
    "academic.title": "Academic <em>background</em>",
    "academic.intro": "Business and management studies with an international focus.<span class=\"sub-line\">IAE Clermont Auvergne — University of Oklahoma</span>",
    "academic.langTitle": "Languages",
    "assoc.title": "Volunteering <em>& clubs</em>",
    "assoc.intro": "Associations are where I learned to bring people together, communicate and run projects from start to finish.",
    "pro.title": "Professional <em>experience</em>",
    "pro.intro": "Events, sport, banking, food service, retail: varied experiences, all built around people and service.",
    "pro.skillsTitle": "Skills",
    "why.title": "Why <em>me?</em>",
    "why.intro": "What I can bring to your team, in a few words… and a few numbers.",
    "why.seekKicker": "What I’m looking for",
    "why.seekTitle": "A 3 to 6-month internship",
    "why.seekText": "In business development, international business or a support role linked to B2B sales.<br>I hold a driving licence and have my own car, so I am mobile and ready to fully commit.",
    "why.cta": "Get in touch",
    "contact.kicker": "Contact", "contact.title": "Let’s work <em>together</em>",
    "contact.email": "Email", "contact.phone": "Phone", "contact.cv": "CV", "contact.cvLink": "Download (PDF)",
    "ui.project": "Project", "ui.next": "Next page", "ui.backHome": "Back to home",
    "ui.discover": "Discover", "ui.video": "Video", "ui.swipe": "Swipe →",
    "nav.about": "About", "nav.contact": "Contact", "about.title": "Get to <em>know me</em>", "ui.top": "Back to top", "ui.projects": "Key <em>projects</em>", "ui.also": "Also", "ui.menu": "Menu",
    "seek.c1": "Customer relations & sales", "seek.c2t": "Business", "seek.c2": "development", "seek.c3": "business", "seek.months": "months", "ui.visit": "Visit the website",
    "ui.missions": "Responsibilities", "ui.keypoints": "Key points", "ui.skills": "Skills used"
  },

  es: {
    "nav.home": "Inicio", "nav.academic": "Formación", "nav.assoc": "Asociativo", "nav.pro": "Profesional", "nav.why": "¿Por qué yo?",
    "badge": "Negocios • Internacional • Marketing • ",
    "marquee": "Desarrollo comercial|Negocios internacionales|Marketing|Eventos|Relación con el cliente|Comunicación",
    "home.eyebrow": "Candidatura de prácticas",
    "home.sub": "Estudiante de Máster en Dirección Comercial y Negocios Internacionales",
    "home.tagline": "En busca de unas <b>prácticas de 3 a 6 meses</b> en desarrollo comercial o negocios internacionales.",
    "home.cta1": "Descubrir mi trayectoria", "home.cta2": "Descargar mi CV",
    "home.persoKicker": "Quién soy",
    "home.persoTitle": "Deportista, <em>curiosa</em> y llena de energía",
    "home.persoText": "El deporte colectivo me ha formado: juego al baloncesto desde 2014 y me encanta transmitirlo entrenando a los más jóvenes. Curiosa por otras culturas, viví un semestre en Estados Unidos que me despertó el gusto por lo internacional. Entre proyecto y proyecto, me encontrarás con un libro en la mano, preparando mi próximo viaje… o siguiendo las últimas tendencias de moda.",
    "home.proKicker": "Estudios y experiencia",
    "home.proTitle": "Comercio, internacional <em>y terreno</em>",
    "home.proText": "Estudiante de primer año de Máster en el IAE Clermont Auvergne, combino una formación en dirección comercial y negocios internacionales con experiencias concretas en atención al público, relación con el cliente, comunicación y eventos.",
    "home.exploreKicker": "Explorar", "home.exploreTitle": "Mi trayectoria <em>en 4 etapas</em>",
    "academic.title": "Formación <em>académica</em>",
    "academic.intro": "Una formación en gestión y comercio con orientación internacional.<span class=\"sub-line\">IAE Clermont Auvergne — University of Oklahoma</span>",
    "academic.langTitle": "Idiomas",
    "assoc.title": "Trayectoria <em>asociativa</em>",
    "assoc.intro": "En el mundo asociativo aprendí a unir a las personas, comunicar y llevar proyectos de principio a fin.",
    "pro.title": "Experiencia <em>profesional</em>",
    "pro.intro": "Eventos, deporte, banca, restauración, distribución: experiencias variadas, todas centradas en el contacto humano y el servicio.",
    "pro.skillsTitle": "Competencias",
    "why.title": "¿Por qué <em>yo?</em>",
    "why.intro": "Lo que puedo aportar a tu equipo, en pocas palabras… y algunas cifras.",
    "why.seekKicker": "Lo que busco",
    "why.seekTitle": "Prácticas de 3 a 6 meses",
    "why.seekText": "En desarrollo comercial, negocios internacionales o una función de apoyo vinculada al comercio B2B.<br>Tengo carné de conducir y vehículo propio: soy flexible y estoy lista para implicarme al cien por cien.",
    "why.cta": "Contactarme",
    "contact.kicker": "Contacto", "contact.title": "Trabajemos <em>juntos</em>",
    "contact.email": "Correo", "contact.phone": "Teléfono", "contact.cv": "CV", "contact.cvLink": "Descargar (PDF)",
    "ui.project": "Proyecto", "ui.next": "Página siguiente", "ui.backHome": "Volver al inicio",
    "ui.discover": "Descubrir", "ui.video": "Vídeo", "ui.swipe": "Desliza →",
    "nav.about": "Sobre mí", "nav.contact": "Contacto", "about.title": "Sobre <em>mí</em>", "ui.top": "Volver arriba", "ui.projects": "Proyectos <em>destacados</em>", "ui.also": "Y también", "ui.menu": "Menú",
    "seek.c1": "Relación cliente y comercio", "seek.c2t": "Desarrollo", "seek.c2": "comercial", "seek.c3": "business", "seek.months": "meses", "ui.visit": "Visitar la web",
    "ui.missions": "Misiones", "ui.keypoints": "Puntos clave", "ui.skills": "Competencias aplicadas"
  }
};

/* ---------- Accueil : centres d'intérêt, chiffres clés, boutons ---------- */
/* Les icônes sont dessinées au trait (style identique pour les 4). */
const ICONS = {
  hands: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
  sparkle: '<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/>',
  books: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>'
};

const INTERESTS = [
  { icon: "hands",
    fr: ["Sport", "Je pratique le basket depuis plus de 10 ans et je suis passionnée par les sports collectifs et les sports outdoor (randonnée, running, ski, paddle…)."],
    en: ["Sport", "I’ve played basketball for over 10 years and I’m passionate about team sports and outdoor sports (hiking, running, skiing, paddleboarding…)."],
    es: ["Deporte", "Juego al baloncesto desde hace más de 10 años y me apasionan los deportes colectivos y al aire libre (senderismo, running, esquí, pádel surf…)."] },
  { icon: "sparkle",
    fr: ["Mode", "J’aime prêter attention aux tendances et faire attention à mon apparence. Cela me permet d’exprimer un peu de créativité."],
    en: ["Fashion", "I like keeping an eye on trends and taking care of my appearance. It’s a way for me to express some creativity."],
    es: ["Moda", "Me gusta estar atenta a las tendencias y cuidar mi imagen. Es una forma de expresar un poco de creatividad."] },
  { icon: "books",
    fr: ["Lecture", "Je lis beaucoup durant mon temps libre, en particulier des romans de tous genres. C’est un moyen de nourrir ma curiosité et de m’évader !"],
    en: ["Reading", "I read a lot in my free time, especially novels of every genre. It feeds my curiosity and lets me escape!"],
    es: ["Lectura", "Leo mucho en mi tiempo libre, sobre todo novelas de todos los géneros. ¡Es una forma de alimentar mi curiosidad y evadirme!"] },
  { icon: "plane",
    fr: ["Voyage", "Découvrir d’autres cultures, voir des paysages insolites et sortir de ma zone de confort, c’est une vraie passion pour moi."],
    en: ["Travel", "Discovering other cultures, seeing unusual landscapes and stepping out of my comfort zone is a real passion of mine."],
    es: ["Viajes", "Descubrir otras culturas, ver paisajes insólitos y salir de mi zona de confort es una verdadera pasión para mí."] }
];

const CHIPS = {
  fr: ["IAE Clermont Auvergne", "TOEIC 980", "Français · Anglais · Espagnol", "Semestre aux USA", "Permis B"],
  en: ["IAE Clermont Auvergne", "TOEIC 980", "French · English · Spanish", "Semester in the USA", "Driving licence"],
  es: ["IAE Clermont Auvergne", "TOEIC 980", "Francés · Inglés · Español", "Semestre en EE. UU.", "Carné de conducir"]
};

const EXPLORE = [
  { view: "academique", num: "01", fr: ["Parcours académique", "Du bac au Master, en passant par l’Oklahoma."], en: ["Education", "From high school to a Master’s, via Oklahoma."], es: ["Formación académica", "Del bachillerato al Máster, pasando por Oklahoma."] },
  { view: "associatif", num: "02", fr: ["Parcours associatif", "Basket, ambassadrice, projets et événements."], en: ["Volunteering", "Basketball, ambassador role, projects and events."], es: ["Trayectoria asociativa", "Baloncesto, embajadora, proyectos y eventos."] },
  { view: "professionnel", num: "03", fr: ["Parcours professionnel", "Événementiel, sport, relation client."], en: ["Experience", "Events, sport, customer relations."], es: ["Experiencia profesional", "Eventos, deporte, relación con el cliente."] },
  { view: "pourquoi", num: "04", fr: ["Pourquoi moi ?", "Le bilan : ce que je peux vous apporter."], en: ["Why me?", "The takeaway: what I can bring you."], es: ["¿Por qué yo?", "El balance: lo que puedo aportarte."] }
];

/* ---------- Format exact des photos et vidéos (largeur / hauteur) ----------
   Les polaroids prennent exactement ce format. Pour les enregistrements d'écran,
   on recadre légèrement (9/16) pour enlever les bandes noires et la barre du téléphone. */
const MEDIA_RATIO = {
  "ambassadrice-1.jpg": "1088/1400", "basket-salle.jpg": "947/1400", "calendrier-1.jpg": "1131/1400", "calendrier-2.jpg": "1400/1374",
  "cherbourg-1.jpg": "3/2", "cherbourg-2.jpg": "3/2", "cherbourg-3.jpg": "2/3", "cherbourg-4.jpg": "2/3", "cherbourg-5.jpg": "3/2", "cherbourg-6.jpg": "2/3", "cherbourg-7.jpg": "3/2",
  "coach-1.jpg": "1317/1400", "coach-2.jpg": "1070/1400", "community-1.jpg": "1126/1400", "iae-batiment.jpg": "1400/934",
  "joueuse-1.jpg": "1400/881", "mascottes-1.jpg": "1400/923", "oklahoma-1.jpg": "1054/1400", "oklahoma-2.jpg": "1100/1400", "oklahoma-3.jpg": "1050/1400",
  "playoffs-1.jpg": "1158/1400", "seminaire-1.jpg": "1068/1400", "seminaire-2.jpg": "1073/1400", "seminaire-3.jpg": "1033/1400",
  "tournoi-1.jpg": "1128/1400", "tournoi-2.jpg": "1167/1400", "tournoi-3.jpg": "1102/1400", "tournoi-4.jpg": "1071/1400",
  "ambassadrice-video.mp4": "9/16", "mascottes-video.mp4": "9/16", "community-video.mp4": "9/16", "playoffs-video.mp4": "9/16"
};

/* ---------- Parcours (frises) ----------
   media : ["fichier", "p" (portrait) ou "l" (paysage)].
   points : missions / points clés (liste). skills : compétences (étiquettes). */
const SECTIONS = {
  academic: [
    {
      date: { fr: "Depuis sept. 2026", en: "Since Sept. 2026", es: "Desde sept. 2026" },
      org: "IAE Clermont Auvergne", link: "https://iae.uca.fr",
      logos: [{ src: "logos/iae.png", h: 26 }],
      title: { fr: "Master Direction Commerciale & International Business", en: "Master’s in Sales Management & International Business", es: "Máster en Dirección Comercial y Negocios Internacionales" },
      text: { fr: "Master 1 Marketing-Vente, parcours Direction Commerciale & International Business.", en: "First year of a Master’s in Marketing & Sales, Sales Management & International Business track.", es: "Primer año de Máster en Marketing y Ventas, itinerario Dirección Comercial y Negocios Internacionales." },
      media: [["iae-batiment.jpg", "l"]]
    },
    {
      date: { fr: "Janv. – mai 2025", en: "Jan. – May 2025", es: "Ene. – mayo 2025" },
      org: "University of Oklahoma — Price College of Business", link: "https://www.ou.edu",
      logos: [{ src: "logos/oklahoma.svg", h: 54 }],
      title: { fr: "Semestre universitaire aux États-Unis", en: "Study semester in the United States", es: "Semestre universitario en Estados Unidos" },
      text: { fr: "Immersion complète sur un campus américain à Norman (Oklahoma) : cours en anglais, vie de campus et ouverture internationale.", en: "Full immersion on an American campus in Norman, Oklahoma: classes in English, campus life and an international outlook.", es: "Inmersión total en un campus estadounidense en Norman (Oklahoma): clases en inglés, vida universitaria y apertura internacional." },
      highlight: true, scatter: true,
      media: [["oklahoma-2.jpg", "p"], ["oklahoma-1.jpg", "p"], ["oklahoma-3.jpg", "p"]]
    },
    {
      date: { fr: "2023 – 2026", en: "2023 – 2026", es: "2023 – 2026" },
      org: "IAE Clermont Auvergne",
      logos: [{ src: "logos/iae.png", h: 26 }],
      title: { fr: "Licence Gestion, parcours Management International", en: "Bachelor’s in Management, International Management track", es: "Grado en Gestión, itinerario Management Internacional" },
      text: { fr: "Formation en gestion d’entreprise à dimension internationale.<br>Obtenue avec la mention Bien.<br>Score IAE : 263.", en: "Business management degree with an international focus.<br>Awarded with honours (mention Bien).<br>IAE score: 263.", es: "Formación en gestión empresarial con dimensión internacional.<br>Obtenido con la mención Notable (Bien).<br>Puntuación IAE: 263." }
    },
    {
      date: { fr: "2023", en: "2023", es: "2023" },
      org: "Lycée Godefroy de Bouillon — Ensemble La Salle",
      logos: [{ src: "logos/lasalle-blanc.png", h: 52, dark: true }],
      title: { fr: "Baccalauréat général, section européenne anglais", en: "French Baccalaureate, European English section", es: "Bachillerato general, sección europea de inglés" },
      text: { fr: "Obtenu avec la mention Très Bien.", en: "Awarded with highest honours (mention Très Bien).", es: "Obtenido con la mención Sobresaliente (Très Bien)." }
    }
  ],

  assoc: [
    {
      date: { fr: "2025 – 2026", en: "2025 – 2026", es: "2025 – 2026" },
      org: "CS Pont-du-Château Basket", link: "https://cspontduchateau.fr",
      title: { fr: "Communication et événementiel associatif", en: "Club communication & events", es: "Comunicación y eventos asociativos" },
      text: { fr: "Community manager bénévole du club : j’ai fait vivre la communication du CSP au quotidien et j’ai contribué à la mise en place d’évènements tout au long de la saison.", en: "Volunteer community manager for the club: I ran CSP’s day-to-day communication and helped set up events throughout the season.", es: "Community manager voluntaria del club: di vida a la comunicación diaria del CSP y contribuí a la puesta en marcha de eventos a lo largo de la temporada." },
      points: {
        fr: ["Gestion des réseaux sociaux du club (publications, interactions, statistiques)", "Création de visuels : planning des rencontres, résultats du week-end, annonces d’événements", "Création du site internet du club pour lui donner de la visibilité (je n’en assure plus la mise à jour aujourd’hui)", "Communication interne", "Organisation d’évènements"],
        en: ["Running the club’s social media (posts, engagement, analytics)", "Designing visuals: match schedules, weekend results, event announcements", "Created the club’s website to give it more visibility (I no longer maintain it today)", "Internal communication", "Event organisation"],
        es: ["Gestión de las redes sociales del club (publicaciones, interacciones, estadísticas)", "Creación de visuales: calendario de partidos, resultados del fin de semana, anuncios de eventos", "Creación de la web del club para darle visibilidad (hoy ya no me encargo de actualizarla)", "Comunicación interna", "Organización de eventos"]
      },
      skills: { fr: ["Community management", "Canva", "Communication interne"], en: ["Community management", "Canva", "Internal communication"], es: ["Community management", "Canva", "Comunicación interna"] },
      highlight: true,
      media: [["community-video.mp4", "p"], ["community-1.jpg", "p"]],
      projects: [
        { media: [["calendrier-1.jpg", "p"], ["calendrier-2.jpg", "p"]],
          fr: ["Lancement des calendriers de l’Avent", "Une opération de fin d’année pour faire vivre le club pendant les fêtes et générer des recettes."],
          en: ["Advent calendar launch", "A holiday-season campaign to bring the club to life and raise funds."],
          es: ["Lanzamiento de calendarios de Adviento", "Una campaña de fin de año para dar vida al club durante las fiestas y generar ingresos."],
          points: {
            fr: ["Création de 3 modèles aux couleurs du CSP : estimation des quantités et des coûts, contact des fournisseurs, choix du design et du contenu, fixation du prix de vente", "Campagne de communication et de précommandes sur les réseaux sociaux", "Un exemplaire gagnant avec un bon d’achat de 80 € pour booster les ventes", "Stand de vente lors des événements du club"],
            en: ["Created 3 designs in CSP colours: estimating quantities and costs, contacting suppliers, choosing the design and contents, setting the selling price", "Communication and pre-order campaign on social media", "One winning calendar with an €80 voucher to boost sales", "Sales stand at club events"],
            es: ["Creación de 3 modelos con los colores del CSP: estimación de cantidades y costes, contacto con proveedores, elección del diseño y del contenido, fijación del precio de venta", "Campaña de comunicación y de reservas en redes sociales", "Un calendario ganador con un vale de 80 € para impulsar las ventas", "Puesto de venta en los eventos del club"]
          },
          skills: { fr: ["Gestion de projet", "Vente", "Communication"], en: ["Project management", "Sales", "Communication"], es: ["Gestión de proyectos", "Venta", "Comunicación"] } },
        { media: [["tournoi-1.jpg", "p"], ["tournoi-2.jpg", "p"], ["tournoi-3.jpg", "p"], ["tournoi-4.jpg", "p"]],
          fr: ["Tournoi de fin de saison sur 3 jours", "Participation à l’organisation de l’événement qui clôture la saison : trois jours de compétition pour toutes les catégories jeunes."],
          en: ["3-day end-of-season tournament", "Helped organise the event that closes the season: three days of competition for all youth categories."],
          es: ["Torneo de fin de temporada de 3 días", "Participación en la organización del evento que cierra la temporada: tres días de competición para todas las categorías juveniles."],
          points: {
            fr: ["Planification de 3 jours de compétition, des U9 aux U18, filles et garçons", "Communication interne et externe (réseaux sociaux, e-mailing, affiches) pour booster les inscriptions", "Sur place pendant l’événement : installation des lieux, buvette et restauration avec des produits locaux, remise des trophées et des médailles…"],
            en: ["Planned 3 days of competition, from U9 to U18, girls and boys", "Internal and external communication (social media, emailing, posters) to boost registrations", "On site during the event: venue set-up, refreshments and food with local products, trophy and medal ceremony…"],
            es: ["Planificación de 3 días de competición, de U9 a U18, chicas y chicos", "Comunicación interna y externa (redes sociales, e-mailing, carteles) para impulsar las inscripciones", "Presente durante el evento: montaje del lugar, bar y comida con productos locales, entrega de trofeos y medallas…"]
          },
          skills: { fr: ["Logistique", "Coordination d’équipe", "Gestion du stress"], en: ["Logistics", "Team coordination", "Stress management"], es: ["Logística", "Coordinación de equipos", "Gestión del estrés"] } }
      ]
    },
    {
      date: { fr: "2025 – 2026", en: "2025 – 2026", es: "2025 – 2026" },
      org: "Université Clermont Auvergne",
      title: { fr: "Ambassadrice des étudiants internationaux", en: "International Student Ambassador", es: "Embajadora de estudiantes internacionales" },
      text: { fr: "Un rôle de lien entre l’université et les étudiants venus du monde entier.", en: "A bridge between the university and students from all over the world.", es: "Un papel de enlace entre la universidad y estudiantes de todo el mundo." },
      points: {
        fr: ["Accompagnement des étudiants internationaux avant leur départ à l’étranger", "Réalisation de capsules vidéo destinées aux étudiants entrants", "Animation de réunions et organisation d’évènements", "Présence sur divers forums d’orientation pour présenter les parcours internationaux aux futurs étudiants"],
        en: ["Supporting students before they leave to study abroad", "Producing short videos for incoming students", "Leading meetings and organising events", "Presenting international programmes to future students at education fairs"],
        es: ["Acompañamiento de estudiantes internacionales antes de su salida al extranjero", "Realización de cápsulas de vídeo para los estudiantes entrantes", "Animación de reuniones y organización de eventos", "Presencia en ferias de orientación para presentar los itinerarios internacionales a los futuros estudiantes"]
      },
      skills: { fr: ["Anglais", "Prise de parole", "Interculturel"], en: ["English", "Public speaking", "Intercultural"], es: ["Inglés", "Hablar en público", "Interculturalidad"] },
      media: [["ambassadrice-video.mp4", "p"], ["ambassadrice-1.jpg", "p"]]
    },
    {
      date: { fr: "2020–21 · 2022–23 · 2025–26", en: "2020–21 · 2022–23 · 2025–26", es: "2020–21 · 2022–23 · 2025–26" },
      org: "Basket",
      title: { fr: "Encadrement de jeunes basketteurs", en: "Coaching young basketball players", es: "Entrenadora de jóvenes jugadores" },
      text: { fr: "Entraînement des équipes U9 et U11 : pédagogie, patience et partage de la passion et des valeurs du sport.", en: "Coaching U9 and U11 teams: teaching, patience and sharing a passion for sport and its values.", es: "Entrenamiento de los equipos U9 y U11: pedagogía, paciencia y transmisión de la pasión y los valores del deporte." },
      skills: { fr: ["Pédagogie", "Leadership", "Patience"], en: ["Teaching", "Leadership", "Patience"], es: ["Pedagogía", "Liderazgo", "Paciencia"] },
      media: [["coach-1.jpg", "p"], ["coach-2.jpg", "p"]]
    },
    {
      date: { fr: "Depuis 2014", en: "Since 2014", es: "Desde 2014" },
      org: "Basket",
      title: { fr: "Joueuse de basketball", en: "Basketball player", es: "Jugadora de baloncesto" },
      text: { fr: "Plus de dix ans de pratique en club : esprit d’équipe, engagement et persévérance.", en: "Over ten years of club basketball: team spirit, commitment and perseverance.", es: "Más de diez años de práctica en club: espíritu de equipo, compromiso y perseverancia." },
      media: [["basket-salle.jpg", "p"], ["joueuse-1.jpg", "l"]]
    }
  ],

  pro: [
    {
      date: { fr: "Avr. – mai 2026", en: "Apr. – May 2026", es: "Abr. – mayo 2026" },
      org: "Handball Club Cournon d’Auvergne",
      logos: [{ src: "logos/hbcca.png", h: 64 }],
      title: { fr: "Stage : administration, communication et partenariats", en: "Internship: administration, communication & partnerships", es: "Prácticas: administración, comunicación y patrocinios" },
      text: { fr: "Deux mois au cœur d’un club de handball, entre bureaux, réseaux sociaux et bord de terrain.", en: "Two months at the heart of a handball club, between the office, social media and the courtside.", es: "Dos meses en el corazón de un club de balonmano, entre la oficina, las redes sociales y la pista." },
      points: {
        fr: ["Participation à la gestion administrative et financière", "Communication et création de contenus", "Organisation d’événements autour des matchs", "Découverte du partenariat sportif et de la relation avec les sponsors"],
        en: ["Contributing to administrative and financial management", "Communication and content creation", "Organising events around home games", "Discovering sports partnerships and sponsor relations"],
        es: ["Participación en la gestión administrativa y financiera", "Comunicación y creación de contenidos", "Organización de eventos en torno a los partidos", "Descubrimiento del patrocinio deportivo y la relación con los patrocinadores"]
      },
      highlight: true,
      projects: [
        { media: [["mascottes-video.mp4", "p"], ["mascottes-1.jpg", "l"]],
          fr: ["Soirée mascottes", "Une soirée spéciale qui a réuni les mascottes de clubs de la région autour d’un match à domicile."],
          en: ["Mascot night", "A special evening bringing together mascots from clubs across the region around a home game."],
          es: ["Noche de mascotas", "Una noche especial que reunió a las mascotas de clubes de la región en torno a un partido en casa."],
          points: {
            fr: ["Démarchage des clubs pour réunir leurs mascottes", "Plus de dix mascottes réunies sur le terrain", "Organisation de l’accueil et du déroulé autour du match", "Animation auprès du public, dans les tribunes comme dans le hall"],
            en: ["Reached out to clubs to bring their mascots together", "More than ten mascots gathered on the court", "Organised the welcome and running order around the game", "Entertaining the public, both in the stands and in the hall"],
            es: ["Contacto con los clubes para reunir a sus mascotas", "Más de diez mascotas reunidas en la pista", "Organización de la acogida y del desarrollo en torno al partido", "Animación para el público, tanto en las gradas como en el vestíbulo"]
          },
          skills: { fr: ["Prospection", "Relationnel", "Événementiel"], en: ["Outreach", "Relationship building", "Event management"], es: ["Prospección", "Relaciones", "Eventos"] } },
        { media: [["playoffs-1.jpg", "p"], ["playoffs-video.mp4", "p"]],
          fr: ["Fanzone des playoffs", "Toute la partie avant-match des playoffs, pour créer l’ambiance et faire venir le public."],
          en: ["Playoff fan zone", "The whole pre-match experience for the playoffs, to build the atmosphere and draw the crowd."],
          es: ["Fan zone de los playoffs", "Toda la previa de los playoffs, para crear ambiente y atraer al público."],
          points: {
            fr: ["Conception des activités d’avant-match pour les supporters", "Gestion de la logistique : installation, matériel, planning", "Communication pour mobiliser le public", "Coordination le jour J"],
            en: ["Designed pre-match activities for fans", "Managed logistics: set-up, equipment, schedule", "Communication to mobilise the crowd", "On-the-day coordination"],
            es: ["Diseño de actividades previas al partido para los aficionados", "Gestión de la logística: montaje, material, planificación", "Comunicación para movilizar al público", "Coordinación el día del evento"]
          },
          skills: { fr: ["Logistique", "Communication", "Gestion du stress"], en: ["Logistics", "Communication", "Stress management"], es: ["Logística", "Comunicación", "Gestión del estrés"] } },
        { wide: true, strip: true,
          media: [["cherbourg-1.jpg", "l"], ["cherbourg-3.jpg", "p"], ["cherbourg-2.jpg", "l"], ["cherbourg-4.jpg", "p"], ["cherbourg-5.jpg", "l"], ["cherbourg-6.jpg", "p"], ["cherbourg-7.jpg", "l"]],
          fr: ["Déplacement à Cherbourg", "Déplacement avec l’équipe à Cherbourg pour des missions de communication autour du match."],
          en: ["Away trip to Cherbourg", "Travelled with the team to Cherbourg for communication assignments around the match."],
          es: ["Desplazamiento a Cherburgo", "Viaje con el equipo a Cherburgo para tareas de comunicación en torno al partido."],
          points: {
            fr: ["Suivi de l’équipe en déplacement", "Couverture photo du match pour la communication du club"],
            en: ["Followed the team on the road", "Photo coverage of the match for the club’s communication"],
            es: ["Seguimiento del equipo fuera de casa", "Cobertura fotográfica del partido para la comunicación del club"]
          } }
      ]
    },
    {
      date: { fr: "Depuis 2024", en: "Since 2024", es: "Desde 2024" },
      org: "1PactEvent",
      logos: [{ src: "logos/1pactevent.png", h: 26, dark: true }],
      title: { fr: "Animatrice de séminaires d’entreprise", en: "Corporate seminar host", es: "Animadora de seminarios de empresa" },
      text: { fr: "Des séminaires et team buildings pour des entreprises, où je suis le premier contact des participants.", en: "Seminars and team-building events for companies, where I am the participants’ first point of contact.", es: "Seminarios y team buildings para empresas, donde soy el primer contacto de los participantes." },
      points: {
        fr: ["Accueil des participants", "Installation des activités", "Animation de séminaires variés (sportifs, créatifs, tournés vers la réflexion…)", "Coordination logistique des événements"],
        en: ["Welcoming participants", "Setting up activities", "Hosting a wide range of seminars (sporty, creative, reflection-based…)", "Coordinating event logistics"],
        es: ["Recepción de los participantes", "Montaje de las actividades", "Animación de seminarios variados (deportivos, creativos, orientados a la reflexión…)", "Coordinación logística de los eventos"]
      },
      skills: { fr: ["Animation", "Aisance à l’oral", "Logistique", "Adaptabilité"], en: ["Facilitation", "Public speaking", "Logistics", "Adaptability"], es: ["Animación", "Expresión oral", "Logística", "Adaptabilidad"] },
      media: [["seminaire-1.jpg", "p"], ["seminaire-3.jpg", "p"], ["seminaire-2.jpg", "p"]]
    },
    {
      date: { fr: "Juil. – août 2026", en: "Jul. – Aug. 2026", es: "Jul. – ago. 2026" },
      org: "McDonald’s",
      logos: [{ src: "logos/mcdonalds.svg", h: 40 }],
      title: { fr: "Équipière polyvalente", en: "Crew member", es: "Empleada polivalente" },
      text: { fr: "Service au comptoir et travail en équipe dans un environnement rythmé ; désignée « équipière du mois » en juillet.", en: "Counter service and teamwork in a fast-paced environment; named “Employee of the Month” in July.", es: "Atención en mostrador y trabajo en equipo en un entorno dinámico; nombrada «empleada del mes» en julio." },
      skills: { fr: ["Rapidité", "Esprit d’équipe", "Service client"], en: ["Speed", "Team spirit", "Customer service"], es: ["Rapidez", "Espíritu de equipo", "Atención al cliente"] }
    },
    {
      date: { fr: "Août 2025", en: "Aug. 2025", es: "Ago. 2025" },
      org: "Crédit Agricole Centre France",
      logos: [{ src: "logos/credit-agricole.svg", h: 40 }],
      title: { fr: "Hôtesse d’accueil", en: "Front-desk receptionist", es: "Azafata de recepción" },
      text: { fr: "Accueil et orientation des clients, prise de rendez-vous, gestion des appels et du courrier, traitement des opérations au guichet.", en: "Welcoming and directing customers, scheduling appointments, handling calls and mail, processing counter transactions.", es: "Recepción y orientación de clientes, gestión de citas, llamadas y correo, y operaciones en ventanilla." },
      skills: { fr: ["Relation client", "Rigueur", "Discrétion"], en: ["Customer relations", "Accuracy", "Discretion"], es: ["Relación con el cliente", "Rigor", "Discreción"] }
    },
    {
      date: { fr: "Étés 2023 – 2024", en: "Summers 2023 – 2024", es: "Veranos 2023 – 2024" },
      org: "Carrefour & Auchan",
      logos: [{ src: "logos/carrefour.svg", h: 34 }, { src: "logos/auchan.svg", h: 26 }],
      title: { fr: "Emplois saisonniers en distribution", en: "Seasonal retail jobs", es: "Empleos de temporada en distribución" },
      text: { fr: "Encaissement, mise en rayon, gestion des stocks et point relais colis.", en: "Checkout, shelf stocking, inventory management and parcel pick-up point.", es: "Caja, reposición, gestión de existencias y punto de recogida de paquetes." },
      skills: { fr: ["Grande distribution", "Polyvalence", "Organisation"], en: ["Retail", "Versatility", "Organisation"], es: ["Gran distribución", "Polivalencia", "Organización"] }
    }
  ]
};

/* ---------- Langues & compétences ---------- */
const LANGUAGES = {
  fr: [["Français", "Langue maternelle", 100], ["Anglais", "TOEIC 980 · Duolingo English Test C1", 95], ["Espagnol", "Cours de niveau C1", 80]],
  en: [["French", "Native", 100], ["English", "TOEIC 980 · Duolingo English Test C1", 95], ["Spanish", "C1-level courses", 80]],
  es: [["Francés", "Lengua materna", 100], ["Inglés", "TOEIC 980 · Duolingo English Test C1", 95], ["Español", "Cursos de nivel C1", 80]]
};

const SKILLS = {
  fr: [["Savoir-être", ["Collaboration et travail d’équipe", "Organisation et planification", "Gestion de projets", "Relation client"]], ["Outils", ["IA générative", "Canva", "Excel, PowerPoint, Word", "Réseaux sociaux (publications, interactions, statistiques)"]]],
  en: [["Soft skills", ["Collaboration & teamwork", "Organisation & planning", "Project management", "Customer relations"]], ["Tools", ["Generative AI", "Canva", "Excel, PowerPoint, Word", "Social media (posts, engagement, analytics)"]]],
  es: [["Habilidades", ["Colaboración y trabajo en equipo", "Organización y planificación", "Gestión de proyectos", "Relación con el cliente"]], ["Herramientas", ["IA generativa", "Canva", "Excel, PowerPoint, Word", "Redes sociales (publicaciones, interacciones, estadísticas)"]]]
};

/* ---------- Pourquoi moi ---------- */
const STATS = [
  { value: 980, suffix: "", fr: "au TOEIC", en: "TOEIC score", es: "en el TOEIC" },
  { value: 3, suffix: "", fr: "langues parlées", en: "languages spoken", es: "idiomas" },
  { value: 5, suffix: "", fr: "mois d’études aux USA", en: "months studying in the US", es: "meses de estudios en EE. UU." },
  { value: 12, suffix: "+", fr: "ans de sport collectif", en: "years of team sport", es: "años de deporte colectivo" }
];

/* Le dernier point (n° 6) est mis en avant sur le site. */
const REASONS = {
  fr: [
    ["Une vraie aisance relationnelle", "Mes différentes expériences m’ont permis de devenir à l’aise avec tous types de publics et de créer du lien, que ce soit dans les secteurs associatif et événementiel, ou encore dans la grande distribution, le domaine bancaire ou la restauration rapide."],
    ["Un profil tourné vers l’international", "En témoignent un semestre à l’University of Oklahoma, un anglais certifié (TOEIC 980), un espagnol de niveau C1 et un rôle d’ambassadrice auprès des étudiants internationaux."],
    ["Des projets menés de A à Z", "Soirée mascottes, fanzone des playoffs, tournoi sportif sur trois jours, calendriers de l’Avent : je sais transformer une idée en un événement réussi, de la logistique à la communication. Je sais gérer mon stress et mettre mon dynamisme au profit de la réalisation de mes projets."],
    ["Un fort esprit d’équipe", "Mes nombreuses saisons de basket en tant que joueuse, mes quelques saisons en tant que coach et ma distinction d’« équipière du mois » montrent que je m’épanouis au sein d’un collectif et que je donne le meilleur de moi-même. C’est aussi grâce à la collaboration que tous les projets cités plus haut ont pu voir le jour !"],
    ["Une communicante polyvalente", "Réseaux sociaux, supports visuels sur Canva, capsules vidéo, outils bureautiques et IA générative : je suis opérationnelle rapidement sur les missions de communication et de marketing."],
    ["La curiosité et l’envie d’apprendre", "Curieuse de nature, j’aime découvrir de nouveaux environnements et relever de nouveaux défis. Je cherche un stage pour développer mes compétences sur le terrain et apprendre auprès de professionnels expérimentés. Je le vois comme une préparation à une future alternance… peut-être auprès de vous ?"]
  ],
  en: [
    ["Genuine people skills", "My different experiences have made me comfortable with all kinds of people and good at building relationships, whether in volunteering and events, or in retail, banking and fast food."],
    ["An international mindset", "As shown by a semester at the University of Oklahoma, certified English (TOEIC 980), C1-level Spanish and an ambassador role for international students."],
    ["Projects delivered end to end", "Mascot night, playoff fan zone, a three-day sports tournament, Advent calendars: I know how to turn an idea into a successful event, from logistics to communication. I can manage stress and channel my energy into making my projects happen."],
    ["Strong team spirit", "My many seasons as a basketball player, a few seasons as a coach and my “Employee of the Month” award show that I thrive as part of a team and give my very best. All the projects mentioned above were also made possible through collaboration!"],
    ["A versatile communicator", "Social media, Canva designs, short videos, office tools and generative AI: I can quickly take on communication and marketing tasks."],
    ["Curiosity and eagerness to learn", "Curious by nature, I love discovering new environments and taking on new challenges. I’m looking for an internship to build my skills in the field and learn from experienced professionals. I see it as preparation for a future work-study contract… perhaps with you?"]
  ],
  es: [
    ["Facilidad para las relaciones", "Mis diferentes experiencias me han permitido sentirme cómoda con todo tipo de público y crear vínculos, ya sea en el ámbito asociativo y de eventos, o en la gran distribución, la banca o la restauración rápida."],
    ["Un perfil orientado a lo internacional", "Como lo demuestran un semestre en la University of Oklahoma, inglés certificado (TOEIC 980), español de nivel C1 y un papel de embajadora de estudiantes internacionales."],
    ["Proyectos llevados de principio a fin", "Noche de mascotas, fan zone de los playoffs, torneo deportivo de tres días, calendarios de Adviento: sé convertir una idea en un evento exitoso, de la logística a la comunicación. Sé gestionar el estrés y poner mi dinamismo al servicio de mis proyectos."],
    ["Un fuerte espíritu de equipo", "Mis numerosas temporadas como jugadora de baloncesto, algunas temporadas como entrenadora y mi distinción de «empleada del mes» demuestran que me realizo dentro de un equipo y doy lo mejor de mí. ¡Todos los proyectos citados arriba también fueron posibles gracias a la colaboración!"],
    ["Una comunicadora polivalente", "Redes sociales, soportes visuales en Canva, cápsulas de vídeo, ofimática e IA generativa: soy operativa rápidamente en tareas de comunicación y marketing."],
    ["La curiosidad y las ganas de aprender", "Curiosa por naturaleza, me encanta descubrir nuevos entornos y asumir nuevos retos. Busco unas prácticas para desarrollar mis competencias sobre el terreno y aprender de profesionales con experiencia. Lo veo como una preparación para un futuro contrato de alternancia… ¿quizás con vosotros?"]
  ]
};
