/**
 * ColdSnap Projects Data
 *
 * HOW TO ADD A NEW PROJECT:
 * ========================
 *
 * Simply add a new object to the COLDSNAP_PROJECTS array below.
 * Each project should follow this structure:
 *
 * {
 *   id: 'unique-id',                    // Required: Unique identifier (no spaces, use hyphens)
 *   category: 'Category Name',          // Required: one of the CATEGORIES below (drives the Work filters)
 *   fit: ['app', 'museum'],             // Optional: project-picker matching (js/request-helper.js): what (kiosk, game, app, web), who (museum, school, public, company)
 *   type: 'Game' | 'App' | 'Website',   // Required: Short type label shown on cards
 *   title: 'Project Title',             // Required: Display title
 *   shortDescription: 'Brief desc...',  // Optional: Short text for card (max ~100 chars)
 *   description: 'Full description...', // Optional: Detailed description for the viewer
 *   icon: '🎮',                         // Optional: Emoji icon if no thumbnail
 *   thumbnail: '/path/to/image.jpg',    // Optional: Thumbnail image path
 *   media: [                            // Optional: images/videos for the viewer (run tools/coldsnap-media.py after adding)
 *     '/path/to/image1.jpg',
 *     '/path/to/video.mp4'
 *   ],
 *   tech: ['Unity', 'C#', 'Firebase'],  // Optional: Technology tags
 *   features: [                         // Optional: List of features for the viewer
 *     'Feature 1',
 *     'Feature 2'
 *   ],
 *   links: [                            // Optional: Action buttons in the viewer
 *     { label: 'Play Now', href: 'https://...', icon: 'fa-play' },
 *     { label: 'Copy URL', copy: 'text to copy', copied: 'toast after copying' },  // copy button (labelFr, copiedFr too)
 *     { label: 'GitHub', href: 'https://...', icon: 'fa-github' }
 *   ],
 *   related: ['other-id'],              // Optional: linked projects, shown first in Related projects (the app's other half, say)
 *   featured: true,                     // Optional: the project the viewer opens on
 *   coinSlot: 'https://...',            // Optional: shows a coin to drag into a slot, which opens this address (js/arcade-coin.js)
 *   fr: {                               // Optional: French text; any field missing here falls back to English
 *     type: '...', shortDescription: '...', description: '...', features: ['...'],
 *     thumbnail: '...', media: ['...']  // Optional: French screenshots, when the app's UI is in French
 *   }
 * }
 *
 * CATEGORIES:
 * - 'Interactive Installations' - Museum kiosks, training centres, large-screen exhibits
 * - 'Games' - PC, mobile and web games
 * - 'Flutter Apps' - Cross-platform mobile/desktop apps
 * - 'Web Platforms' - Web applications and sites
 * - 'Open Source' - Public tools, libraries and plugins
 *
 * Links are what a visitor wants to do next (play, download, try, visit); legal pages stay off them.
 */

const COLDSNAP_ALL_PROJECTS = [
  // ============================================
  // INTERACTIVE INSTALLATIONS
  // ============================================
  {
    id: 'cpps-exhibit',
    category: 'Interactive Installations',
    fit: ['kiosk', 'game', 'museum', 'school', 'public'],
    type: 'Museum Installation',
    title: 'CPPS Earthquake Museum',
    featured: true,
    shortDescription: 'Exhibit framework, touchscreen mini-games and an escape game for a public earthquake training centre',
    description: 'A public earthquake training centre in Switzerland where visitors learn, by playing, what an earthquake is and how to react. The technology behind it: 27 interactive stations across 3 spaces with 30+ touchscreen mini-games, designed with seismologists and university professors; a fleet of 30 kiosk tablets updated remotely; Escape With Wallis, an hour-long escape game through the exhibit; and the reservation and payment platform for schools, companies and public services. The centre also houses Europe\'s largest earthquake simulator.\n\nMade with Valbilon.',
    icon: '🏛️',
    thumbnail: '/assets/projects/cpps/cpps-4-thumb.webp',
    media: [
      '/assets/projects/cpps/cpps-4.jpg',
      '/assets/projects/cpps/cpps-1.jpg',
      '/assets/projects/cpps/cpps-2.jpg',
      '/assets/projects/cpps/cpps-3.jpg',
      '/assets/projects/cpps/cpps-5.jpg'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Exhibition hall with wall screens, a long wooden table of interactive stations and a seismic cable installation',
      'Exhibit corner with a wall touchscreen, Swiss seismic map and rock samples on a wooden counter',
      'Touchscreen game \'The magnitude of an earthquake\': a magnitude slider compares the 1964 Alaska quake with Switzerland',
      'Touchscreen game \'How to locate an earthquake\': seismometers placed on a map of the Alps to find the epicentre',
      'Exhibition space with an illuminated landscape diorama, a wall touchscreen and a wooden house model'
    ],
    stats: [
      { value: '30k', label: 'visitors / year', fr: 'visiteurs / an' },
      { value: '27', label: 'interactive stations', fr: 'stations interactives' },
      { value: '30+', label: 'touchscreen mini-games', fr: 'mini-jeux tactiles' }
    ],
    tech: ['Unity', 'Android', 'Docker', 'Firebase', 'Stripe', 'Kiosk UI'],
    features: [
      '30+ touchscreen mini-games across 3 spaces and 27 stations',
      'Fleet of 30 kiosked wall tablets, centrally configured and remotely updated',
      'Escape With Wallis: hour-long escape game, 3,000+ sessions completed',
      'Reservation and payment platform, 50,000 users a year',
      'Designed with seismology experts and university professors',
      'Multi-language content'
    ],
    // Case study: told as challenge -> what we built -> result. Facts from the Valbilon case studies
    // (cpps-exhibit, escape-with-wallis, cpps-platform); quotes are real visitor reviews shown there.
    caseStudy: {
      lead: 'A public earthquake training centre in Sion, Switzerland, where visitors learn by playing what an earthquake is and how to react. It also houses Europe\'s largest earthquake simulator. Made with Valbilon.',
      facts: [
        { label: 'Client', value: 'CPPS, Centre pédagogique prévention séismes (Sion, Switzerland)' },
        { label: 'Years', value: '2023–2024' },
        { label: 'Our part', value: 'Exhibit software, touchscreen games, wall tablets, escape game and booking platform' },
        { label: 'Languages', value: 'French, German, Italian, English' }
      ],
      chapters: [
        {
          title: 'The challenge',
          body: 'The CPPS teaches the public what an earthquake is and how to react when one hits. The subject is hard to show: a quake is rare, invisible until it happens, and described in numbers few people can picture. The centre welcomes school classes, companies and public services, and one teacher cannot make sure thirty pupils really look at every exhibit.'
        },
        {
          title: 'What we built',
          body: 'The interactive layer of the whole centre, designed with seismologists and university professors.',
          points: [
            'Touchscreen games where visitors do the seismologist\'s work: they read real seismograms from three stations and draw circles on the map of Valais until the epicentre appears.',
            'Magnitude made physical: energy shown as spheres that grow 32 times with each step, and the 1964 Alaska fault compared with Switzerland, a quarter of its size.',
            '30 wall tablets in kiosk mode, one at every station, that explain the activity in front of them and quiz visitors on it. They are configured and updated remotely.',
            'Escape With Wallis, an hour-long game that leads groups from kiosk to kiosk, so a class can visit the whole centre on its own.',
            'The booking and payment platform for schools, companies and public bodies, with reports and accounting documents generated automatically.',
            'One platform behind every screen: the centre edits a text once, in four languages, and every screen follows.'
          ]
        },
        {
          title: 'The result',
          body: 'Around 30,000 people visit the centre each year. Escape With Wallis has been played more than 3,000 times and the booking platform serves 50,000 users a year. Classes can run their visit without a guide, and the CPPS team uses the same game to lead school groups.'
        }
      ],
      quotesTitle: 'What visitors say',
      quotes: [
        { text: 'Wow, didn\'t expect to spend so much time in the center, but the game they had was absolutely amazing! It made the whole experience fly by!', who: 'A family of four' },
        { text: 'Just completed the center\'s game and it was a blast! We need to come back with our kids, they\'re gonna love it!', who: 'A local couple' }
      ]
    },
    links: [
      { label: 'See it on Valbilon', labelFr: 'Voir le projet sur Valbilon', href: 'https://www.valbilon.com/projects/cpps-exhibit', icon: 'fa-external-link' }
    ],
    fr: {
      alt: [
        'Salle d\'exposition avec écrans muraux, longue table en bois de stations interactives et installation de câble sismique',
        'Coin d\'exposition avec écran tactile mural, carte sismique de la Suisse et échantillons de roche sur un comptoir en bois',
        'Jeu tactile « La magnitude d\'un séisme » : un curseur compare le séisme d\'Alaska de 1964 à la Suisse',
        'Jeu tactile « Localiser un séisme » : des sismomètres placés sur une carte des Alpes pour trouver l\'épicentre',
        'Espace d\'exposition avec diorama de paysage éclairé, écran tactile mural et maquette de maison en bois'
      ],
      type: 'Installation muséale',
      shortDescription: 'Parcours d\'exposition, mini-jeux tactiles et escape game pour un centre public de formation aux séismes',
      description: 'Un centre public de formation aux séismes, en Suisse, où l\'on apprend en jouant ce qu\'est un séisme et comment réagir. Toute la technologie derrière : 27 stations interactives sur 3 espaces avec plus de 30 mini-jeux tactiles, conçues avec des sismologues et des professeurs d\'université ; une flotte de 30 tablettes en mode kiosque mises à jour à distance ; Escape With Wallis, un escape game d\'une heure à travers l\'exposition ; et la plateforme de réservation et de paiement pour écoles, entreprises et services publics. Le centre abrite aussi le plus grand simulateur de séisme d\'Europe.\n\nRéalisé avec Valbilon.',
      features: [
        'Plus de 30 mini-jeux tactiles sur 3 espaces et 27 stations',
        'Flotte de 30 tablettes murales en kiosque, pilotées et mises à jour à distance',
        'Escape With Wallis : escape game d\'une heure, plus de 3 000 sessions jouées',
        'Plateforme de réservation et de paiement, 50 000 utilisateurs par an',
        'Conçu avec des sismologues et des professeurs d\'université',
        'Contenus multilingues'
      ],
      caseStudy: {
        lead: 'Un centre public de formation aux séismes, à Sion, où l\'on apprend en jouant ce qu\'est un séisme et comment réagir. Il abrite aussi le plus grand simulateur de séisme d\'Europe. Réalisé avec Valbilon.',
        facts: [
          { label: 'Client', value: 'CPPS, Centre pédagogique prévention séismes (Sion, Suisse)' },
          { label: 'Années', value: '2023–2024' },
          { label: 'Notre part', value: 'Logiciels d\'exposition, jeux tactiles, tablettes murales, escape game et plateforme de réservation' },
          { label: 'Langues', value: 'Français, allemand, italien, anglais' }
        ],
        chapters: [
          {
            title: 'Le défi',
            body: 'Le CPPS apprend au public ce qu\'est un séisme et comment réagir quand la terre tremble. Le sujet se montre mal : un séisme est rare, invisible jusqu\'au moment où il frappe, et décrit par des chiffres que peu de gens arrivent à se représenter. Le centre accueille des classes, des entreprises et des services publics, et un enseignant seul ne peut pas s\'assurer que trente élèves regardent vraiment chaque expérience.'
          },
          {
            title: 'Ce que nous avons construit',
            body: 'Toute la couche interactive du centre, conçue avec des sismologues et des professeurs d\'université.',
            points: [
              'Des jeux tactiles où le visiteur fait lui-même le travail du sismologue : il lit de vrais sismogrammes enregistrés par trois stations et trace des cercles sur la carte du Valais jusqu\'à faire apparaître l\'épicentre.',
              'La magnitude rendue concrète : l\'énergie devient une sphère 32 fois plus grosse à chaque degré, et la faille de l\'Alaska de 1964 est comparée à la Suisse, quatre fois plus petite.',
              '30 tablettes murales en mode kiosque, une par station, qui expliquent l\'activité d\'en face et posent des questions dessus. Elles se configurent et se mettent à jour à distance.',
              'Escape With Wallis, un jeu d\'une heure qui mène les groupes de borne en borne : une classe peut visiter tout le centre en autonomie.',
              'La plateforme de réservation et de paiement pour les écoles, les entreprises et les services publics, avec rapports et documents comptables générés automatiquement.',
              'Une seule plateforme derrière tous les écrans : le centre modifie un texte une fois, dans les quatre langues, et chaque écran suit.'
            ]
          },
          {
            title: 'Le résultat',
            body: 'Le centre accueille environ 30 000 visiteurs par an. Escape With Wallis a été joué plus de 3 000 fois et la plateforme de réservation sert 50 000 utilisateurs par an. Les classes peuvent mener leur visite sans guide, et l\'équipe du CPPS utilise ce même jeu pour accompagner les groupes scolaires.'
          }
        ],
        quotesTitle: 'Ce qu\'en disent les visiteurs',
        quotes: [
          { text: 'Je ne pensais pas passer autant de temps au centre, mais leur jeu était vraiment génial ! La visite est passée à toute vitesse.', who: 'Une famille de quatre (avis traduit de l\'anglais)' },
          { text: 'On vient de finir le jeu du centre et c\'était super ! Il faut qu\'on revienne avec nos enfants, ils vont adorer.', who: 'Un couple de la région (avis traduit de l\'anglais)' }
        ]
      }
    }
  },
  {
    id: 'exploreum',
    category: 'Flutter Apps',
    fit: ['app', 'game', 'museum', 'public'],
    type: 'Edutainment App',
    title: 'Exploreum',
    shortDescription: 'Museums, towns and walks turned into interactive stories to play on your phone',
    description: 'Exploreum turns a museum visit, a walk through town or an outdoor site into a story to play on a phone. Each experience mixes illustrated pages with quizzes, estimates, sorting challenges and map games; guided walks always show the next stop, and some experiences unlock on site with a QR code. No account, no ads, in French, English and German. Partner museums and venues run their own scenarios and events from a web back office.\n\nExploreum is a Valbilon product, which we design and build with Valbilon.',
    icon: '🧭',
    thumbnail: '/assets/projects/exploreum/exploreum-en-card.webp',
    media: [
      '/assets/projects/exploreum/exploreum-en-1.jpg',
      '/assets/projects/exploreum/exploreum-en-2.jpg',
      '/assets/projects/exploreum/exploreum-en-3.jpg',
      '/assets/projects/exploreum/exploreum-en-4.jpg',
      '/assets/projects/exploreum/exploreum-en-5.jpg'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Story intro: a night mountain lit by a flash, \'Step inside the story\'',
      'Hands-on challenge: draw distance circles on a map to find the vent of an eruption',
      'Trail map of Visp with numbered stops through the old town',
      'Hazard Watch experience card: virtual, about 20 minutes, with a start button',
      'Badges screen with milestones and streaks to collect'
    ],
    tech: ['Flutter', 'Firebase', 'Cloud Functions', 'Next.js', 'App Check', 'OpenStreetMap'],
    features: [
      'Illustrated story pages with quizzes, estimates, sorting and puzzle challenges',
      'On-site experiences unlocked by QR code on printed signs',
      'Guided walks with a step-by-step map',
      'Audio guide and several languages for some experiences',
      'Daily streak, badges, and resume where you left off',
      '"Near you" list, only when location is shared',
      'A page for each partner museum and venue',
      'Web back office for partners: scenarios, events, printed codes',
      'Play without an account; iPhone, Android and web'
    ],
    links: [
      { label: 'Website', labelFr: 'Site web', href: 'https://exploreum.eu/', icon: 'fa-globe' },
      { label: 'Try the App', labelFr: 'Essayer l\'app', href: 'https://app.exploreum.eu/', icon: 'fa-play' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.coldsnap.exploreum', icon: 'fa-android', style: 'play-store' },
      { label: 'App Store', href: 'https://apps.apple.com/app/exploreum/id6822310253', icon: 'fa-apple', style: 'app-store' },
      { label: 'See it on Valbilon', labelFr: 'Voir le projet sur Valbilon', href: 'https://valbilon.com/products/exploreum', icon: 'fa-external-link' },
    ],
    fr: {
      alt: [
        'Introduction de l\'histoire : une montagne de nuit éclairée par un éclair, « Entrez dans l\'histoire »',
        'Défi concret : tracer des cercles de distance sur une carte pour trouver la cheminée d\'une éruption',
        'Carte du parcours de Viège avec des étapes numérotées dans la vieille ville',
        'Fiche de l\'expérience Hazard Watch : virtuelle, environ 20 minutes, avec un bouton pour commencer',
        'Écran des badges : étapes et séries à collectionner'
      ],
      type: 'App ludo-éducative',
      shortDescription: 'Musées, villes et balades deviennent des histoires interactives à jouer sur son téléphone',
      description: 'Exploreum transforme la visite d\'un musée, une balade en ville ou un site en plein air en une histoire à jouer sur son téléphone. Chaque expérience mêle pages illustrées, quiz, estimations, défis de tri et jeux sur carte ; les balades guidées montrent toujours la prochaine étape, et certaines expériences se débloquent sur place avec un QR code. Sans compte, sans publicité, en français, anglais et allemand. Les musées et lieux partenaires gèrent leurs scénarios et événements depuis un espace web.\n\nExploreum est un produit Valbilon, que nous concevons et développons avec Valbilon.',
      thumbnail: '/assets/projects/exploreum/exploreum-fr-card.webp',
      media: [
        '/assets/projects/exploreum/exploreum-fr-1.jpg',
        '/assets/projects/exploreum/exploreum-fr-2.jpg',
        '/assets/projects/exploreum/exploreum-fr-3.jpg',
        '/assets/projects/exploreum/exploreum-fr-4.jpg',
        '/assets/projects/exploreum/exploreum-fr-5.jpg'
      ],
      features: [
        'Pages illustrées avec quiz, estimations, défis de tri et puzzles',
        'Expériences sur place débloquées par QR code sur des panneaux imprimés',
        'Balades guidées avec carte, étape par étape',
        'Audioguide et plusieurs langues pour certaines expériences',
        'Série de jours, badges, et reprise là où on en était',
        'Liste « Près de vous », seulement si la position est partagée',
        'Une page pour chaque musée et lieu partenaire',
        'Espace web pour les partenaires : scénarios, événements, codes imprimés',
        'Jouable sans compte ; iPhone, Android et web'
      ]
    }
  },
  {
    id: 'maya',
    category: 'Flutter Apps',
    fit: ['app', 'public'],
    type: 'Town App',
    title: 'Maya',
    shortDescription: 'The town hall in every resident\'s pocket: news, alerts, polls, problem reports and local shops',
    description: 'Maya lets a town hall reach every resident on their phone: news, events, urgent alerts and polls in one app, with only the notifications each person picks. Residents report a problem with a photo and a pin, then follow it until it is fixed. News comes from the town\'s existing website, staff handle the rest from a web back office, and each town adds only the modules it needs: Météo-France and Vigicrues warnings, waste collection reminders, a QR code loyalty game for local shops. Free for residents and shops, no ads, no trackers, data hosted in France. First town: Mouans-Sartoux.',
    icon: '🐝',
    thumbnail: '/assets/projects/maya/maya-en-card.webp',
    media: [
      '/assets/projects/maya/maya-trailer-en.mp4',
      '/assets/projects/maya/maya-en-1.jpg',
      '/assets/projects/maya/maya-en-2.jpg',
      '/assets/projects/maya/maya-en-3.jpg',
      '/assets/projects/maya/maya-en-4.jpg',
      '/assets/projects/maya/maya-en-5.jpg',
      '/assets/projects/maya/maya-en-6.jpg'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Maya trailer: \'What if your town could talk to you?\'',
      'Town news home screen with highlights, town hall shortcuts and open polls',
      'Event page with date, place and full description',
      'Report a problem: pick a category, add a photo and place a pin on the map',
      'Notification settings: choose which alerts and news to receive',
      'The Hive: pollen, level and badges earned at local shops',
      'Map of local shops near you with a shop card'
    ],
    tech: ['Flutter', 'Firebase', 'Cloud Functions', 'Next.js', 'FCM', 'Google Maps'],
    features: [
      'News and events imported from the town\'s website',
      'Push notifications by topic, picked by each resident',
      'Urgent alerts, with Météo-France and Vigicrues warnings relayed automatically',
      'Anonymous polls: one vote per account, results after voting',
      'Problem reports with photo and location, tracked until resolved',
      'Waste collection days with a reminder the night before',
      'Map of local shops; the Hive rewards visits with pollen and badges via QR code',
      'Web back office for town hall staff, scheduled posts',
      'iPhone, Android and web; data hosted in France, GDPR compliant'
    ],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.coldsnap.maya', icon: 'fa-android', style: 'play-store' },
      { label: 'App Store', href: 'https://apps.apple.com/fr/app/id6820991824', icon: 'fa-apple', style: 'app-store' },
      { label: 'Try the App', labelFr: 'Essayer l\'app', href: 'https://app.mayaville.fr/', icon: 'fa-mobile' },
      { label: 'Visit Website', labelFr: 'Site web', href: 'https://mayaville.fr/', icon: 'fa-globe', secondary: true },
    ],
    fr: {
      alt: [
        'Accueil des actualités de la commune avec la une, les raccourcis mairie et les sondages en cours',
        'Page d\'un événement avec date, lieu et description complète',
        'Signaler un problème : choisir une catégorie, ajouter une photo et placer un repère sur la carte',
        'Réglages des notifications : choisir les alertes et actualités reçues',
        'La Ruche : pollen, niveau et badges gagnés chez les commerçants',
        'Carte des commerces de proximité avec la fiche d\'un commerce'
      ],
      type: 'App communale',
      shortDescription: 'La mairie dans la poche de chaque habitant : actus, alertes, sondages, signalements et commerces',
      description: 'Maya permet à une mairie de joindre chaque habitant sur son téléphone : actualités, agenda, alertes urgentes et sondages dans une seule app, avec seulement les notifications que chacun choisit. Les habitants signalent un problème avec une photo et un repère, puis suivent son traitement. Les actualités viennent du site de la commune, les agents gèrent le reste depuis un espace web, et chaque commune n\'ajoute que les modules utiles : vigilances Météo-France et Vigicrues, rappels de collecte des déchets, jeu de fidélité par QR code pour les commerces. Gratuit pour les habitants et les commerçants, sans publicité ni traceur, données hébergées en France. Première commune : Mouans-Sartoux.',
      thumbnail: '/assets/projects/maya/maya-fr-card.webp',
      media: [
        '/assets/projects/maya/maya-fr-1.jpg',
        '/assets/projects/maya/maya-fr-2.jpg',
        '/assets/projects/maya/maya-fr-3.jpg',
        '/assets/projects/maya/maya-fr-4.jpg',
        '/assets/projects/maya/maya-fr-5.jpg',
        '/assets/projects/maya/maya-fr-6.jpg'
      ],
      features: [
        'Actualités et agenda importés du site de la commune',
        'Notifications par thème, choisies par chaque habitant',
        'Alertes urgentes, vigilances Météo-France et Vigicrues relayées automatiquement',
        'Sondages anonymes : un vote par compte, résultats après le vote',
        'Signalements avec photo et position, suivis jusqu\'à la résolution',
        'Jours de collecte des déchets, avec un rappel la veille',
        'Carte des commerces ; la Ruche récompense les visites en pollen et badges par QR code',
        'Espace mairie sur le web pour les agents, envois programmés',
        'iPhone, Android et web ; données hébergées en France, conforme au RGPD'
      ]
    }
  },

  // ============================================
  // FLUTTER APPS
  // ============================================
  {
    id: 'parrot',
    category: 'Flutter Apps',
    fit: ['app', 'public', 'school'],
    type: 'Mobile App',
    title: 'Parrot',
    shortDescription: 'A rehearsal partner for actors: it reads the cues, listens to your lines and keeps your blocking',
    description: 'Parrot helps actors learn their lines alone, whenever they like. Import the script as a PDF, pick your part, and Parrot plays everyone else: it reads the line before yours, then listens as you say yours and shows your words as they come. It also reads the whole play aloud like a podcast, turns your lines into cards, and keeps the blocking: a drawing of the stage with where everyone stands at each moment, plus the director\'s notes pinned to the right line. When the director rewrites a scene, search and edit the text in a few taps. Natural voices run on the phone, offline. No account, no ads, no tracking.',
    icon: '🦜',
    thumbnail: '/assets/projects/parrot/parrot-en-card.webp',
    media: [
      '/assets/projects/parrot/parrot-en-1.jpg',
      '/assets/projects/parrot/parrot-en-2.jpg',
      '/assets/projects/parrot/parrot-en-3.jpg',
      '/assets/projects/parrot/parrot-en-4.jpg',
      '/assets/projects/parrot/parrot-en-5.jpg',
      '/assets/projects/parrot/parrot-en-6.jpg'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Rehearsal: Parrot reads Juliet\'s cue, with the stage plan and a blocking note above',
      'The play read aloud, with the current line highlighted and a director\'s note',
      'Stage plan: positions with arrows showing each move, and the note for this moment',
      'A card with Romeo\'s line in large type and Juliet\'s cue above it',
      'Script editor: searching for a word, with the matching line framed',
      'Home screen: pick up Romeo and Juliet where you left off'
    ],
    tech: ['Flutter', 'Riverpod', 'Speech recognition', 'On-device TTS (sherpa-onnx)', 'PDF parsing'],
    features: [
      'Import a script from a PDF; characters and lines are found automatically',
      'Rehearse: Parrot gives the cue and checks your line as you speak',
      'Prompt the next word or hear the whole line when you are stuck',
      'Listen to the whole play like a podcast',
      'Cards: your lines one by one, with the cue to place you',
      'Blocking: draw the stage, props and everyone\'s position for each moment',
      'Director\'s notes pinned to lines',
      'Search, edit, add or remove lines and whole passages when the script changes',
      'Natural offline voices; no account, no ads, no tracking'
    ],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.coldsnap.parrot', icon: 'fa-android', style: 'play-store' },
      { label: 'App Store', href: 'https://apps.apple.com/app/parrot/id6842426516', icon: 'fa-apple', style: 'app-store' }
    ],
    fr: {
      alt: [
        'Répétition : Parrot attend votre réplique, avec le plan de scène et la réplique de Chrysalde au-dessus',
        'La pièce lue à voix haute, la réplique en cours encadrée',
        'Plan de scène : placements avec des flèches pour chaque déplacement, et la note de ce moment',
        'Une fiche avec la réplique d\'Arnolphe en grand, la réplique d\'avant au-dessus, et une note',
        'Éditeur du texte : recherche d\'un mot, la réplique trouvée encadrée',
        'Accueil : reprendre L\'École des femmes là où vous en étiez'
      ],
      type: 'App mobile',
      shortDescription: 'Un partenaire de répétition pour comédiens : il donne la réplique, écoute la vôtre et garde vos placements',
      description: 'Parrot aide les comédiens à apprendre leur texte seuls, quand ils veulent. Importez le PDF de la pièce, choisissez votre rôle, et Parrot joue tous les autres : il lit la réplique qui précède la vôtre, puis vous écoute et affiche vos mots au fur et à mesure. Il lit aussi toute la pièce à voix haute comme un podcast, met vos répliques en fiches et garde la mise en scène : un plan de la scène avec la place de chacun à chaque moment, et les notes du metteur en scène accrochées à la bonne réplique. Quand le texte change, cherchez et corrigez en quelques gestes. Des voix naturelles tournent sur le téléphone, hors ligne. Sans compte, sans publicité, sans suivi.',
      thumbnail: '/assets/projects/parrot/parrot-fr-card.webp',
      media: [
        '/assets/projects/parrot/parrot-fr-1.jpg',
        '/assets/projects/parrot/parrot-fr-2.jpg',
        '/assets/projects/parrot/parrot-fr-3.jpg',
        '/assets/projects/parrot/parrot-fr-4.jpg',
        '/assets/projects/parrot/parrot-fr-5.jpg',
        '/assets/projects/parrot/parrot-fr-6.jpg'
      ],
      features: [
        'Import du texte depuis un PDF ; personnages et répliques trouvés automatiquement',
        'Répéter : Parrot donne la réplique et vérifie la vôtre pendant que vous parlez',
        'Souffler le mot suivant ou entendre toute la réplique en cas de trou',
        'Écouter toute la pièce comme un podcast',
        'Fiches : vos répliques une par une, avec la réplique d\'avant pour vous situer',
        'Mise en scène : dessiner la scène, les objets et la place de chacun à chaque moment',
        'Notes du metteur en scène accrochées aux répliques',
        'Chercher, modifier, ajouter ou supprimer des répliques et des passages entiers quand le texte change',
        'Voix naturelles hors ligne ; sans compte, sans publicité, sans suivi'
      ]
    }
  },
  {
    id: 'spinlab',
    category: 'Flutter Apps',
    fit: ['app', 'web', 'company'],
    type: 'Mobile App',
    title: 'SpinLab',
    shortDescription: 'Platform connecting tennis players with certified coaches for booking lessons',
    description: 'SpinLab lets tennis players find a certified coach nearby and book a lesson in a few taps. Coaches show up on a map with their rate and speciality; players pick a slot and pay in the app, and coaches see every paid booking in one list.',
    icon: '🎾',
    thumbnail: '/assets/projects/spinlab/spinlab-card.webp',
    media: [
      '/assets/projects/spinlab/spinlab-1.jpeg?v=20261029',
      '/assets/projects/spinlab/spinlab-2.jpeg?v=20261029',
      '/assets/projects/spinlab/spinlab-3.jpeg?v=20261029',
      '/assets/projects/spinlab/spinlab-4.jpeg?v=20261029',
      '/assets/projects/spinlab/spinlab-5.jpeg?v=20261029',
      '/assets/projects/spinlab/spinlab-6.jpeg?v=20261029'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'SpinLab coach list with photos, sports, hourly rates and distance',
      'Map of Paris with coach photos as pins',
      'Coach profile with speciality, rate per hour and biography',
      'Booking screen: available days, a calendar and time slots',
      'Booking confirmation dialog with the total and cancellation terms before payment',
      'Coach view of upcoming paid bookings with dates, times and a revoke button'
    ],
    tech: ['Flutter', 'Dart', 'Firebase', 'Stripe', 'Google Maps'],
    features: [
      'Geolocated coach discovery',
      'Real-time booking system',
      'Secure payment via Stripe',
      'Training progress tracking',
      'In-app messaging',
      'Review and rating system'
    ],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.coldsnap.spinlab', icon: 'fa-android', style: 'play-store' },
      { label: 'App Store', href: 'https://apps.apple.com/fr/app/spinlab/id6758303721', icon: 'fa-apple', style: 'app-store' },
      { label: 'Visit Website', labelFr: 'Site web', href: 'https://spinlab.fr', icon: 'fa-globe', secondary: true },
    ],
    fr: {
      alt: [
        'Liste des coachs SpinLab avec photos, sports, tarifs horaires et distance',
        'Carte de Paris avec les photos des coachs en repères',
        'Profil d\'un coach : spécialité, tarif horaire et biographie',
        'Écran de réservation : jours disponibles, calendrier et créneaux horaires',
        'Fenêtre de confirmation de réservation avec le total et les conditions d\'annulation avant paiement',
        'Vue coach des réservations payées à venir, avec dates, heures et bouton d\'annulation'
      ],
      type: 'App mobile',
      shortDescription: 'Plateforme qui met en relation joueurs de tennis et coachs certifiés pour réserver des cours',
      description: 'SpinLab permet aux joueurs de tennis de trouver un coach certifié près de chez eux et de réserver un cours en quelques gestes. Les coachs apparaissent sur une carte avec leur tarif et leur spécialité ; le joueur choisit un créneau et paie dans l\'app, et le coach retrouve toutes ses réservations payées dans une seule liste.',
      features: [
        'Recherche de coachs géolocalisée',
        'Réservation en temps réel',
        'Paiement sécurisé via Stripe',
        'Suivi de progression',
        'Messagerie intégrée',
        'Avis et notes'
      ]
    }
  },
  {
    id: 'sdana-installation',
    category: 'Interactive Installations',
    fit: ['kiosk', 'museum', 'public', 'school'],
    type: 'Touchscreen Installation',
    title: 'SDANA Natural Hazards Installation',
    shortDescription: 'Large-format educational touchscreen teaching visitors about natural hazards in Valais',
    description: 'Helps visitors of the Valais natural hazards service (SDANA) understand avalanches, floods, storms and rockfall, and know how to react when one happens. On a very large touchscreen at the SDANA offices, each hazard unfolds in illustrated scenes, in several languages: what it is, how it forms, what to do.\n\nMade with Valbilon.',
    thumbnail: '/assets/projects/sdana/sdana-1-thumb.webp',
    media: [
      '/assets/projects/sdana/sdana-1.png',
      '/assets/projects/sdana/sdana-2.png',
      '/assets/projects/sdana/sdana-3.png'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Home screen of the Natural Hazards touchscreen: illustrated panels of avalanches, floods, storms and rockfall',
      'Storm definition screen: a short explanation next to a photo of a storm cloud over fields',
      'Storm mechanism screen in German: the maturing phase of a cumulonimbus with a step slider'
    ],
    tech: ['Interactive Installation', 'Large Touchscreen', 'Multi-language UX'],
    features: [
      'Built for a large public touchscreen display',
      'Covers multiple natural hazards and risk scenarios',
      'Explains hazard mechanisms with guided visual content',
      'Behaviour and safety guidance for visitors',
      'Multi-language navigation and content'
    ],
    links: [
      { label: 'See it on Valbilon', labelFr: 'Voir le projet sur Valbilon', href: 'https://www.valbilon.com/projects/natural-disaster', icon: 'fa-external-link' }
    ],
    fr: {
      alt: [
        'Écran d\'accueil de la borne Dangers naturels : panneaux illustrés d\'avalanches, crues, orages et chutes de pierres',
        'Écran « Orage, définition » : une courte explication à côté d\'une photo de nuage d\'orage sur des champs',
        'Écran sur le mécanisme de l\'orage en allemand : phase de maturité d\'un cumulonimbus avec curseur d\'étapes'
      ],
      type: 'Installation tactile',
      shortDescription: 'Grand écran tactile pédagogique sur les dangers naturels en Valais',
      description: 'Aide les visiteurs du Service des dangers naturels du Valais (SDANA) à comprendre avalanches, crues, orages et chutes de pierres, et à savoir comment réagir. Sur un très grand écran tactile dans les locaux du SDANA, chaque danger se découvre en scènes illustrées et en plusieurs langues : ce que c\'est, comment il se forme, que faire.\n\nRéalisé avec Valbilon.',
      features: [
        'Conçue pour un grand écran tactile public',
        'Couvre plusieurs dangers naturels et scénarios de risque',
        'Explique les mécanismes avec des contenus visuels guidés',
        'Conseils de comportement et de sécurité',
        'Navigation et contenus multilingues'
      ]
    }
  },
  {
    id: 'winston',
    category: 'Flutter Apps',
    fit: ['web', 'company'],
    type: 'Web App',
    title: 'Croft',
    shortDescription: 'The admin butler of a group of companies: invoices, quotes, expenses, contracts, projects and social posts in one dashboard',
    description: 'Croft runs the paperwork of a group of companies from one dashboard, so quotes, invoices, expenses, clients, projects, time tracking and contracts stop living in separate tools. Every document exports as a PDF set in Croft Serif, the typeface we drew for it. A built-in content tool turns news articles into social media posts with Gemini and publishes them, and an MCP server lets Claude look up records and draft invoices.\n\nIts butler keeps a pixel teapot: idle, it lets off a little steam; while a page loads, it comes to the boil. Croft was called Winston until December 2026.\n\nCroft is Valbilon\'s business admin app; we design and build it with Valbilon.',
    icon: '🫖',
    thumbnail: '/assets/projects/winston/croft-intro-card.webp?v=20261210',
    media: [
      '/assets/projects/winston/croft-intro.mp4?v=20261210',
      '/assets/projects/winston/croft-accounting.png?v=20261210',
      '/assets/projects/winston/croft-invoices.png?v=20261210',
      '/assets/projects/winston/croft-expenses.png?v=20261210',
      '/assets/projects/winston/croft-tasks.png?v=20261210'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'The Croft pixel teapot letting off steam above the word Croft and the motto at your service, beside a preview of the accounting dashboard',
      'Croft accounting dashboard: the sidebar, an italic subtitle under the page title, and CHF, EUR and USD ledgers with their amounts blurred',
      'Croft invoices and quotes: status filters and a list of invoices with paid and sent badges, titles, clients and amounts blurred',
      'Croft business expenses: export buttons, search, date and tag filters, and a list of expenses with names and amounts blurred',
      'Croft administrative tasks: open, in progress and completed counts, tag filters and a checklist of tasks'
    ],
    tech: ['Flutter Web', 'Dart', 'Firebase', 'Cloud Functions', 'Gemini', 'LinkedIn API', 'MCP'],
    features: [
      'Quotes, invoices and expenses, with PDFs set in Croft Serif and Croft Sans like the rest of the app',
      'Clients, projects, time tracking and contracts',
      'Several companies from one dashboard, with member and accountant roles',
      'AI social media posts from news articles (Gemini), published to LinkedIn',
      'MCP server: Claude can look up records and draft invoices',
      'Animated pixel teapot for the logo and loading screens',
      'Firebase Authentication, Firestore and Cloud Functions backend'
    ],
    links: [
      { label: 'See it on Valbilon', labelFr: 'Voir le projet sur Valbilon', href: 'https://valbilon.com/products/croft', icon: 'fa-external-link' }
    ],
    related: ['croft-serif'],
    fr: {
      alt: [
        'La théière en pixels de Croft laisse échapper de la vapeur au-dessus du mot Croft et de la devise at your service, à côté d\'un aperçu du tableau de bord comptable',
        'Tableau de bord comptable de Croft : la barre latérale, un sous-titre en italique sous le titre, et les registres CHF, EUR et USD aux montants floutés',
        'Factures et devis dans Croft : filtres par statut et liste de factures payées ou envoyées, titres, clients et montants floutés',
        'Notes de frais dans Croft : boutons d\'export, recherche, filtres par date et par étiquette, et liste de dépenses aux noms et montants floutés',
        'Tâches administratives dans Croft : compteurs ouvertes, en cours et terminées, filtres par étiquette et liste de tâches à cocher'
      ],
      type: 'App web',
      shortDescription: 'Le majordome administratif d\'un groupe de sociétés : factures, devis, frais, contrats, projets et posts sociaux dans un seul tableau de bord',
      description: "Croft gère la paperasse d'un groupe de sociétés depuis un seul tableau de bord : devis, factures, notes de frais, clients, projets, suivi du temps et contrats ne sont plus éparpillés entre plusieurs outils. Chaque document s'exporte en PDF composé en Croft Serif, la police que nous avons dessinée pour lui. Un outil de contenu intégré transforme des articles d'actualité en posts pour les réseaux sociaux avec Gemini et les publie, et un serveur MCP permet à Claude de consulter les données et de préparer des factures.\n\nSon majordome a une théière en pixels : au repos, elle laisse échapper un peu de vapeur ; pendant qu'une page charge, elle se met à bouillir. Croft s'appelait Winston jusqu'en décembre 2026.\n\nCroft est l'application de gestion de Valbilon ; nous la concevons et la développons avec Valbilon.",
      features: [
        'Devis, factures et notes de frais, avec des PDF composés en Croft Serif et Croft Sans',
        'Clients, projets, suivi du temps et contrats',
        'Plusieurs sociétés depuis un seul tableau de bord, avec rôles membre et comptable',
        'Posts pour les réseaux sociaux générés par IA (Gemini) à partir d\'articles, publiés sur LinkedIn',
        'Serveur MCP : Claude peut consulter les données et préparer des factures',
        'Théière en pixels animée pour le logo et les écrans de chargement',
        'Backend Firebase Authentication, Firestore et Cloud Functions'
      ]
    }
  },
  {
    id: 'vidanim',
    category: 'Flutter Apps',
    fit: ['app', 'web', 'school'],
    type: 'Mobile App',
    title: 'Vidanim',
    shortDescription: 'Activity library for teachers and animators to document, estimate, and share creative work',
    description: 'Vidanim helps teachers and animators keep track of the activities they create for children. Each entry can include photos, required materials, and the time it took to prepare, making it easier to reuse successful ideas and plan future sessions. The app also supports sharing activities with other Vidanim users so teams can collaborate and build a reusable knowledge base together.',
    thumbnail: '/assets/projects/Vidanim/vidanim-card.webp',
    media: [
      '/assets/projects/Vidanim/vidanim%20(1).jpg',
      '/assets/projects/Vidanim/vidanim%20(2).jpg'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Vidanim activity list: each card shows a photo, a title and a short description',
      'Activity sheet \'Keep talking and nobody explodes\' with duration, materials, description and gallery'
    ],
    tech: ['Flutter', 'Dart', 'Android', 'Web'],
    features: [
      'Create and archive kids activity ideas',
      'Attach multiple photos to each activity',
      'Track required materials and preparation notes',
      'Record how long an activity took to create',
      'Share activities with other users for collaboration',
      'Build a reusable activity library for future sessions'
    ],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.coldsnap.vidanim', icon: 'fa-android', style: 'play-store' }
    ],
    fr: {
      alt: [
        'Liste d\'activités Vidanim : chaque fiche montre une photo, un titre et une courte description',
        'Fiche d\'activité « Keep talking and nobody explodes » avec durée, matériel, description et galerie'
      ],
      type: 'App mobile',
      shortDescription: 'Bibliothèque d\'activités pour enseignants et animateurs : documenter, estimer et partager',
      description: 'Vidanim aide les enseignants et animateurs à garder une trace des activités qu\'ils créent pour les enfants. Chaque fiche peut contenir des photos, le matériel nécessaire et le temps de préparation, pour réutiliser facilement les bonnes idées et préparer les prochaines séances. Les activités se partagent entre utilisateurs pour construire ensemble une base de connaissances.',
      features: [
        'Créer et archiver des idées d\'activités',
        'Plusieurs photos par activité',
        'Matériel nécessaire et notes de préparation',
        'Temps de création de chaque activité',
        'Partage d\'activités entre utilisateurs',
        'Une bibliothèque réutilisable pour les prochaines séances'
      ]
    }
  },

  // ============================================
  // GAMES
  // ============================================
  {
    id: 'coldsnap-arcade',
    category: 'Games',
    fit: ['game', 'web'],
    type: 'Retro Arcade',
    title: 'ColdSnap Arcade',
    coinSlot: 'https://arcade.coldsnap.fr/',
    shortDescription: 'Games written for real retro consoles, playable in the browser, with a shared leaderboard',
    description: 'Real games for old consoles, playable from any browser and competing on one leaderboard. The first one, David contre les zombies, is a survival game written in C for the Sega Master System. It runs on the original console from a flash cartridge, and here from the very same ROM.',
    icon: '🕹️',
    thumbnail: '/assets/projects/arcade/arcade-3-thumb.webp',
    media: [
      '/assets/projects/arcade/arcade-3.png',
      '/assets/projects/arcade/arcade-5.png',
      '/assets/projects/arcade/arcade-4.png'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'David contre les zombies, level 5: the player collects blue gems in the Re-Play festival hall while zombies approach',
      'David contre les zombies on the beach level, chased by a horde of zombies',
      'Game over screen: time, level and number of zombies killed'
    ],
    tech: ['C', 'Z80', 'SDCC', 'EmulatorJS', 'Cloudflare Workers', 'Cloudflare D1'],
    features: [
      'Runs the real ROM in the browser, the same file as on the console',
      'One leaderboard for every game, on every console',
      'Keyboard, controller and touch controls',
      'Master System and Super Nintendo score reading tested, more consoles to come'
    ],
    fr: {
      alt: [
        'David contre les zombies, niveau 5 : le joueur ramasse des gemmes bleues dans le hall du festival Re-Play pendant que les zombies approchent',
        'David contre les zombies sur le niveau de la plage, poursuivi par une horde de zombies',
        'Écran de fin de partie : temps, niveau et nombre de zombies tués'
      ],
      type: 'Arcade rétro',
      shortDescription: 'Des jeux écrits pour de vraies consoles rétro, jouables dans le navigateur, avec un classement commun',
      description: "De vrais jeux pour anciennes consoles, jouables depuis n'importe quel navigateur, avec un seul classement. Le premier, David contre les zombies, est un jeu de survie écrit en C pour la Sega Master System. Il tourne sur la console d'origine depuis une cartouche flash, et ici depuis exactement la même ROM.",
      features: [
        'Fait tourner la vraie ROM dans le navigateur, le même fichier que sur la console',
        'Un seul classement pour tous les jeux, sur toutes les consoles',
        'Commandes au clavier, à la manette et au tactile',
        "Lecture des scores testée sur Master System et Super Nintendo, d'autres consoles à venir"
      ]
    }
  },
  {
    id: 'pygmak',
    category: 'Games',
    fit: ['game'],
    type: 'Mobile Game',
    title: 'Pygmak',
    shortDescription: 'Survivors-style arcade on the water: steer a flagship, blast crate hordes, build a run one card at a time',
    description: 'Pygmak is a survivors-style arcade game on the water where the player only steers: crates rain down in hordes, the flagship\'s gun aims itself, and every level up deals three cards to pick from (burn, freeze, electrify and dozens more), so each run builds differently. Three weapon classes, bosses every two and a half minutes, a final crate at 15:00, then endless mode. Built on realistic 2D physics so every shot, bounce and splash lands.',
    icon: '🎯',
    thumbnail: '/assets/projects/pygmak/pygmak-1-thumb.webp',
    media: [
      '/assets/projects/pygmak/pygmak-1.jpg',
      '/assets/projects/pygmak/pygmak-2.jpg',
      '/assets/projects/pygmak/pygmak-3.jpg',
      '/assets/projects/pygmak/pygmak-4.jpg',
      '/assets/projects/pygmak/pygmak-5.jpg',
      '/assets/projects/pygmak/pygmak-6.jpg',
      '/assets/projects/pygmak/pygmak-7.jpg',
      '/assets/projects/pygmak/pygmak-8.jpg',
      '/assets/projects/pygmak/pygmak-9.jpg'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Pygmak gameplay: laser beams from a boat break falling crates above green hills',
      'A parachute bomb drops among crates while the boat fires',
      'Level up: pick one of three upgrade cards',
      'Golden chest reward with three rare upgrade cards',
      'Crates of every size falling toward the boat',
      '\'Gun jammed!\' warning during a run',
      'Main menu with the laser class, best score and Play button',
      'Class and skins screen: cannon, laser and firework weapons',
      'Damage recap at the end of a run, split by weapon'
    ],
    tech: ['Unity 6', 'C#', 'URP', 'UI Toolkit', 'Feel', 'LevelPlay Ads', 'Android'],
    features: [
      'Steer the flagship; the gun aims itself',
      'Three weapon classes: cannon, laser, firework',
      'Level-up card hands, chest evolutions and a gunboat convoy',
      'Elites, ranked bosses, a 15-minute arc and endless mode',
      'Corrupted crates: split, explode, mines, parachutes',
      'Day/night cycle, seasons, workshop, skins and damage recap'
    ],
    links: [
      { label: 'Play in the browser', labelFr: 'Jouer dans le navigateur', href: 'https://pygmak.coldsnap.fr/play', icon: 'fa-play' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.coldsnap.pygmak', icon: 'fa-android', style: 'play-store' },
      { label: 'App Store', href: 'https://apps.apple.com/app/pygmak/id6822272519', icon: 'fa-apple', style: 'app-store' }
    ],
    fr: {
      alt: [
        'Partie de Pygmak : des rayons laser tirés d\'un bateau brisent des caisses au-dessus de collines vertes',
        'Une bombe en parachute tombe parmi les caisses pendant que le bateau tire',
        'Montée de niveau : choisir une carte d\'amélioration parmi trois',
        'Coffre doré avec trois cartes d\'amélioration rares',
        'Des caisses de toutes tailles tombent vers le bateau',
        'Alerte « Gun jammed! » pendant une partie',
        'Menu principal avec la classe laser, le meilleur score et le bouton Jouer',
        'Écran des classes et skins : canon, laser et feu d\'artifice',
        'Bilan des dégâts en fin de partie, réparti par arme'
      ],
      type: 'Jeu mobile',
      shortDescription: 'Arcade façon survivors sur l\'eau : pilotez un navire, pulvérisez des hordes de caisses, construisez votre run carte par carte',
      description: 'Pygmak est un jeu d\'arcade façon survivors sur l\'eau où le joueur ne fait que piloter : les caisses pleuvent par hordes, le canon du navire vise tout seul, et chaque niveau gagné distribue trois cartes à choisir (feu, gel, électricité et des dizaines d\'autres), pour que chaque partie se construise autrement. Trois classes d\'armes, un boss toutes les deux minutes et demie, une caisse finale à 15:00, puis un mode infini. Construit sur une physique 2D réaliste, pour que chaque tir, rebond et éclaboussure ait du poids.',
      features: [
        'Pilotez le navire ; le canon vise tout seul',
        'Trois classes d\'armes : canon, laser, feu d\'artifice',
        'Mains de cartes à chaque niveau, évolutions par coffres, convoi de canonnières',
        'Élites, boss classés, un arc de 15 minutes puis un mode infini',
        'Caisses corrompues : division, explosion, mines, parachutes',
        'Cycle jour/nuit, saisons, atelier, skins et récap des dégâts'
      ]
    }
  },

  {
    id: 'seba',
    category: 'Games',
    fit: ['game', 'app'],
    type: 'Card Game',
    title: 'Seba',
    shortDescription: 'Collect over 900 mythical creatures and gods, nearly all shown on historic artworks',
    description: 'Seba is a card game of creatures from every culture\'s myths: dragons, kappa, firebirds, sea serpents and the gods of old pantheons. Open a free pack, peel five stickers and fill your bestiary. Nearly every card shows a public-domain artwork from Wikimedia Commons, The Met, the Cleveland Museum of Art or the Art Institute of Chicago, credited on the card with the creature\'s tradition and a short description. Rarity means something: legendary cards are the creatures the whole world knows, rare ones are told in only a few languages. Named after Albertus Seba, the 18th-century Amsterdam apothecary whose book of curiosities put real animals beside dragons and a seven-headed hydra.',
    icon: '🐉',
    thumbnail: '/assets/projects/seba/seba-en-1-thumb.webp',
    media: [
      '/assets/projects/seba/seba-en-1.jpg',
      '/assets/projects/seba/seba-en-2.jpg',
      '/assets/projects/seba/seba-en-3.jpg',
      '/assets/projects/seba/seba-en-4.jpg'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Unopened Seba card pack: five creatures in every pack',
      'Creature card Uwan, a Japanese yokai painting with its story',
      'Bestiary page \'Gods of Greece\' with the first cards found',
      'Home screen: a free pack is ready every hour, with collection counters'
    ],
    tech: ['Flutter', 'Firebase', 'Cloud Functions', 'FCM', 'In-app purchases'],
    features: [
      'A free pack every hour, two kept in store, and a push when they are ready',
      'Over 900 creatures and gods, from Greek and Norse myth to Japanese yōkai',
      'Historic artworks from museum open-access collections, credited on every card',
      'Twelve regions to complete, from the Celtic isles to the Americas',
      'Friends by code, one-for-one trades and a friends leaderboard',
      'The first player to find a card has their name on every copy',
      'Guest play; packs are never sold'
    ],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.coldsnap.seba', icon: 'fa-android', style: 'play-store' },
      { label: 'App Store', href: 'https://apps.apple.com/app/seba/id6825742362', icon: 'fa-apple', style: 'app-store' },
    ],
    fr: {
      alt: [
        'Paquet de cartes Seba fermé : cinq créatures par paquet',
        'Carte de la créature Zahhak, une miniature persane ancienne avec son histoire',
        'Page du bestiaire « Moyen-Orient et Égypte » avec les premières cartes trouvées',
        'Écran d\'accueil : un paquet gratuit chaque heure, avec les compteurs de collection'
      ],
      type: 'Jeu de cartes',
      shortDescription: 'Collectionne plus de 900 créatures et dieux mythiques, presque tous sur de vraies œuvres',
      description: 'Seba est un jeu de cartes des créatures de tous les mythes du monde : dragons, kappa, oiseaux de feu, serpents de mer et dieux des panthéons anciens. Ouvre un paquet gratuit, décolle cinq autocollants et remplis ton bestiaire. Presque chaque carte montre une œuvre du domaine public venue de Wikimedia Commons, du Met, du Cleveland Museum of Art ou de l\'Art Institute of Chicago, créditée sur la carte avec la tradition de la créature et une courte description. La rareté a du sens : les légendaires sont les créatures que le monde entier connaît, les rares ne sont racontées que dans quelques langues. Le nom vient d\'Albertus Seba, apothicaire d\'Amsterdam du XVIIIe siècle dont le livre de curiosités plaçait de vrais animaux à côté de dragons et d\'une hydre à sept têtes.',
      thumbnail: '/assets/projects/seba/seba-fr-1-thumb.webp',
      media: [
        '/assets/projects/seba/seba-fr-1.jpg',
        '/assets/projects/seba/seba-fr-2.jpg',
        '/assets/projects/seba/seba-fr-3.jpg',
        '/assets/projects/seba/seba-fr-4.jpg'
      ],
      features: [
        'Un paquet gratuit chaque heure, deux en réserve, et une notification quand ils sont prêts',
        'Plus de 900 créatures et dieux, des mythes grecs et nordiques aux yōkai japonais',
        'Des œuvres historiques des collections en accès libre des musées, créditées sur chaque carte',
        'Douze régions à compléter, des îles celtes aux Amériques',
        'Amis par code, échanges une carte contre une et classement entre amis',
        'Le premier joueur à trouver une carte a son nom sur chaque exemplaire',
        'Jeu en invité ; les paquets ne sont jamais vendus'
      ]
    }
  },
  {
    id: 'badalone',
    category: 'Games',
    fit: ['game', 'app'],
    type: 'Card Game',
    title: 'Badalone',
    shortDescription: 'Open packs of real, ridiculous patents drawn from 12 million inventions',
    description: 'Every Badalone pack is nine real patents pulled at random from the entire US patent archive: more than twelve million inventions, from 1836 to last week. A method of swinging on a swing. A hat with a built-in umbrella. The light bulb. Each card shows the original drawing redrawn as a white-on-black blueprint, an absurdity index and the plain-words abstract on the back, and opens the original document in one tap. Rarity is earned by influence: the more later inventions built on a patent, the rarer its card. Named after Il Badalone, Brunelleschi\'s river barge and the subject of the first patent ever granted (Florence, 1421). No ads, no purchases.',
    icon: '📜',
    thumbnail: '/assets/projects/badalone/badalone-en-1-thumb.webp',
    media: [
      '/assets/projects/badalone/badalone-en-1.jpg',
      '/assets/projects/badalone/badalone-en-2.jpg',
      '/assets/projects/badalone/badalone-en-3.jpg',
      '/assets/projects/badalone/badalone-en-4.jpg'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Patent card \'Coherent LADAR using intra-pixel quadrature detection\' with its original drawing',
      'Unopened Badalone pack of nine patents, pull the strip to open',
      'Nine new patent cards revealed from one pack',
      'Codex of collected patents with search and filters'
    ],
    tech: ['Flutter', 'Firebase', 'Cloud Functions', 'Patent data', 'FCM'],
    features: [
      'Nine random patents per pack, drawn live from 12 million+ inventions',
      'Original drawings redrawn as white-on-black blueprints',
      'Rarity earned by influence, age and collector numbers',
      'An absurdity index and a plain-words abstract for every invention',
      'Searchable codex of every patent discovered',
      'The first player to find a patent has their name on every copy',
      'Friends by code, leaderboard and one-for-one trades; no ads, no purchases'
    ],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.coldsnap.badalone', icon: 'fa-android', style: 'play-store' },
      { label: 'App Store', href: 'https://apps.apple.com/app/badalone/id6824229357', icon: 'fa-apple', style: 'app-store' }
    ],
    fr: {
      alt: [
        'Carte brevet « Coherent LADAR using intra-pixel quadrature detection » avec son dessin d\'origine',
        'Paquet Badalone de neuf brevets, tirer la bande pour l\'ouvrir',
        'Neuf nouvelles cartes brevets révélées dans un paquet',
        'Codex des brevets collectés avec recherche et filtres'
      ],
      type: 'Jeu de cartes',
      shortDescription: 'Ouvre des paquets de vrais brevets, souvent absurdes, tirés de 12 millions d\'inventions',
      description: 'Chaque paquet de Badalone contient neuf vrais brevets tirés au hasard de toutes les archives américaines : plus de douze millions d\'inventions, de 1836 à la semaine dernière. Une méthode pour se balancer sur une balançoire. Un chapeau avec parapluie intégré. L\'ampoule électrique. Chaque carte montre le dessin d\'origine redessiné en plan blanc sur noir, un indice d\'absurdité et le résumé en mots simples au dos, et ouvre le document original en un geste. La rareté se gagne par l\'influence : plus d\'inventions se sont appuyées sur un brevet, plus sa carte est rare. Le nom vient d\'Il Badalone, la barge fluviale de Brunelleschi, objet du tout premier brevet (Florence, 1421). Sans publicité, sans achat.',
      features: [
        'Neuf brevets au hasard par paquet, tirés en direct de plus de 12 millions d\'inventions',
        'Les dessins d\'origine redessinés en plans blanc sur noir',
        'Une rareté gagnée par l\'influence, l\'âge et le numéro de collection',
        'Un indice d\'absurdité et un résumé en mots simples pour chaque invention',
        'Un codex de tous les brevets découverts, avec recherche',
        'Le premier joueur à trouver un brevet a son nom sur chaque exemplaire',
        'Amis par code, classement et échanges une contre une ; sans pub ni achat'
      ]
    }
  },
  {
    id: 'u-turn',
    category: 'Games',
    fit: ['game', 'app'],
    type: 'Mobile Game',
    title: 'U-Turn',
    shortDescription: 'Mini-games for friends, in the car or around a table, on one phone or several',
    description: 'U-Turn is a set of mini-games for a group of friends, made for long car journeys and just as much at home around a table. Bluffing, humming, spotting caravans, and a secret mission for each player until the podium on arrival.\n\nIt has the warm colours of an old travel poster and rules that fit in a few lines. One phone passed around is enough; with several, two cars can play together and talk by walkie-talkie.',
    thumbnail: '/assets/projects/u-turn/u-turn-card-en.webp',
    media: [
      '/assets/projects/u-turn/u-turn-en-1.jpg',
      '/assets/projects/u-turn/u-turn-en-2.jpg',
      '/assets/projects/u-turn/u-turn-en-3.jpg',
      '/assets/projects/u-turn/u-turn-en-4.jpg',
      '/assets/projects/u-turn/u-turn-en-5.jpg',
      '/assets/projects/u-turn/u-turn-en-6.jpg'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'The trip in U-Turn: a loaded red estate car on the road to Brighton, above a grid of mini-games',
      'Road bingo: things to spot, such as a caravan or a tanker lorry',
      'The spy: a list of possible places and a button to accuse',
      'Headliner: the word Astronaut in large letters, held on the forehead',
      'Which of us? A question for the group to vote on',
      'The podium on arrival, with each player\'s points'
    ],
    tech: ['Flutter', 'Dart', 'Firebase', 'Cloudflare Workers'],
    features: [
      'Thirteen mini-games',
      'Secret missions during the trip',
      'One shared phone, or one each',
      'Two cars in the same game',
      'Walkie-talkie between cars',
      '2 to 8 players per car',
      'French and English, no account, no ads'
    ],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.coldsnap.uturn', icon: 'fa-android', style: 'play-store' },
      { label: 'App Store', href: 'https://apps.apple.com/app/id6852686811', icon: 'fa-apple', style: 'app-store', soon: true }
    ],
    fr: {
      thumbnail: '/assets/projects/u-turn/u-turn-card-fr.webp',
      media: [
        '/assets/projects/u-turn/u-turn-fr-1.jpg',
        '/assets/projects/u-turn/u-turn-fr-2.jpg',
        '/assets/projects/u-turn/u-turn-fr-3.jpg',
        '/assets/projects/u-turn/u-turn-fr-4.jpg',
        '/assets/projects/u-turn/u-turn-fr-5.jpg',
        '/assets/projects/u-turn/u-turn-fr-6.jpg'
      ],
      alt: [
        'Le trajet dans U-Turn : un break rouge chargé roule vers sa destination, au-dessus de la grille des mini-jeux',
        'Bingo de la route : ce qu\'il faut repérer, comme une caravane',
        'L\'espion : la liste des lieux possibles et un bouton pour accuser',
        'Tête d\'affiche : un mot en grandes lettres, tenu sur le front',
        'Qui de nous ? Une question sur laquelle le groupe vote',
        'Le podium à l\'arrivée, avec les points de chacun'
      ],
      type: 'Jeu mobile',
      shortDescription: 'Des mini-jeux entre amis, en voiture ou à table, sur un ou plusieurs téléphones',
      description: 'U-Turn réunit des mini-jeux entre amis, pensés pour les longs trajets en voiture et tout aussi à l\'aise autour d\'une table. On bluffe, on fredonne, on guette les caravanes, et chacun mène sa mission secrète jusqu\'au podium de l\'arrivée.\n\nDes couleurs chaudes d\'affiche de voyage, et des règles qui tiennent en quelques lignes. Un seul téléphone qui passe de main en main suffit ; à plusieurs, deux voitures jouent ensemble et se parlent au talkie-walkie.',
      features: [
        'Treize mini-jeux',
        'Des missions secrètes pendant le trajet',
        'Un téléphone partagé, ou un chacun',
        'Deux voitures dans la même partie',
        'Talkie-walkie entre les voitures',
        'De 2 à 8 joueurs par voiture',
        'En français et en anglais, sans compte ni publicité'
      ]
    }
  },
  // ============================================
  // FLUTTER APPS (continued)
  // ============================================
  {
    id: 'prismo',
    category: 'Interactive Installations',
    fit: ['game', 'school', 'public', 'company'],
    type: 'VR Training',
    title: 'Prismo',
    shortDescription: 'Standalone VR on Meta Quest that makes people want to work in care jobs: 360° scenes, an impairment simulator for two, a scenario workshop',
    description: 'Prismo ("Tu vois ce que je vois", do you see what I see) makes people want to work in care jobs by letting them live a moment of the job in VR. In the scenarios, the player stands inside a 360° video filmed on site, such as a heart massage or a computer repair workshop: the video stops on questions, and the player spots the dangers around them with a flashlight. The impairment simulator is a game for two or a whole class: the player in the headset sees a broken music box only through a small lens, while the others read the printed repair notebook and talk them through it, with no impairment or with colour blindness, tunnel vision, a central blind spot or dyslexia. Trainers create and edit scenarios inside the headset, with no new build. Two bonuses, a spinning vortex tunnel and a plank over a 220 m drop, break the ice. Runs fully offline on Meta Quest 2 and 3, with controllers or bare hands, and anyone on the same network can follow the player\'s view in a browser.',
    icon: '🥽',
    thumbnail: '/assets/projects/prismo/prismo-1-thumb.webp',
    media: [
      '/assets/projects/prismo/prismo-1.jpg',
      '/assets/projects/prismo/prismo-2.png',
      '/assets/projects/prismo/prismo-3.png',
      '/assets/projects/prismo/prismo-4.png',
      '/assets/projects/prismo/prismo-5.jpg',
      '/assets/projects/prismo/prismo-6.png',
      '/assets/projects/prismo/prismo-7.png',
      '/assets/projects/prismo/prismo-8.png'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'In the headset, a question card floats over a blurred 360° video: the man has collapsed, what should be done first?',
      'Prismo menu with its two sections, Scenarios (the 360° videos) and Impairment simulator (the music box), then Workshop, Controls and the two bonuses',
      'Scenario list: the heart massage with 5 questions and 3 info points, the computer workshop with 4 questions and 5 dangers to spot',
      'Impairment simulator: play the music box with no impairment, or with two kinds of colour blindness, no colours, tunnel vision, a central blind spot or dyslexia',
      'First page of the printed repair notebook: one player is the hands in the headset, the others the voice, how a game goes and the three levels',
      'Workshop in the headset listing both scenarios with Edit buttons, and a New scenario button',
      'Controls card: trigger, A / X, thumbstick, grips, recenter and the bare-hand gestures',
      'End of a scenario: 4/5 right first time, with Replay and Menu'
    ],
    tech: ['Unity 6', 'OpenXR', 'Meta Quest', 'UI Toolkit', '360° video', 'Hand tracking'],
    features: [
      '360° video that stops on questions, with an explanation and a retry after a wrong answer',
      'Flashlight hunt for the dangers in each scene, and info points to open',
      'Impairment simulator: a broken music box, repaired by talking, seen through a small lens',
      'No impairment, colour blindness, tunnel vision, central blind spot or dyslexia',
      'Printed repair notebooks in three levels; in class the pages are split between tables',
      'In-headset workshop to create and edit scenarios, with no new build',
      'Two bonuses: a vortex tunnel and a plank over a 220 m drop',
      'Live view of the headset in any browser on the same network',
      'Controllers or bare hands, fully offline on Quest 2 and Quest 3'
    ],
    links: [],
    fr: {
      alt: [
        'Dans le casque, une carte de question flotte devant une vidéo 360° floutée : l\'homme s\'est effondré, que faut-il faire en premier ?',
        'Menu de Prismo avec ses deux parties, Scénarios (les vidéos 360°) et Simulateur de handicap (la boîte à musique), puis Atelier, Commandes et les deux bonus',
        'Liste des scénarios : le massage cardiaque avec 5 questions et 3 points info, l\'atelier informatique avec 4 questions et 5 dangers à repérer',
        'Simulateur de handicap : jouer la boîte à musique sans trouble, ou avec deux daltonismes, sans couleurs, en vision en tunnel, avec une tache au centre ou une dyslexie',
        'Première page du carnet de réparation imprimé : un joueur fait les mains dans le casque, les autres la voix, le déroulement d\'une partie et les trois niveaux',
        'Atelier dans le casque avec les deux scénarios, leurs boutons Modifier et un bouton Nouveau scénario',
        'Carte des commandes : gâchette, A / X, stick, grips, recentrage et les gestes à mains nues',
        'Fin d\'un scénario : 4/5 bonnes réponses du premier coup, avec Rejouer et Menu'
      ],
      type: 'Formation en VR',
      shortDescription: 'VR autonome sur Meta Quest pour donner envie des métiers du soin : scènes 360°, simulateur de handicap à deux, atelier de scénarios',
      description: 'Prismo, « Tu vois ce que je vois », donne envie de travailler dans les métiers du soin en en faisant vivre un moment en VR. Dans les scénarios, le joueur se tient au cœur d\'une vidéo 360° filmée sur place, comme un massage cardiaque ou un atelier de réparation informatique : la vidéo s\'arrête sur des questions, et il repère les dangers autour de lui à la lampe torche. Le simulateur de handicap se joue à deux ou en classe : le joueur casqué ne voit une boîte à musique en panne qu\'à travers une petite loupe, les autres lisent le carnet de réparation imprimé et le guident à la voix, sans trouble ou avec un daltonisme, une vision en tunnel, une tache au centre de la vue ou une dyslexie. Les formateurs créent et modifient les scénarios directement dans le casque, sans nouvelle version de l\'app. Deux bonus, un tunnel tournant et une planche au-dessus de 220 m de vide, servent à briser la glace. Fonctionne entièrement hors ligne sur Meta Quest 2 et 3, aux manettes ou à mains nues, et toute personne sur le même réseau peut suivre la vue du joueur dans un navigateur.',
      features: [
        'Vidéo 360° qui s\'arrête sur des questions, avec explication et nouvel essai après une erreur',
        'Chasse aux dangers à la lampe torche, et points info à ouvrir',
        'Simulateur de handicap : une boîte à musique en panne, réparée à la voix, vue à travers une petite loupe',
        'Sans trouble, daltonisme, vision en tunnel, tache au centre ou dyslexie',
        'Carnets de réparation imprimés en trois niveaux ; en classe, les pages sont réparties entre les tables',
        'Atelier dans le casque pour créer et modifier les scénarios, sans nouvelle version',
        'Deux bonus : un tunnel tournant et une planche au-dessus de 220 m de vide',
        'Vue du casque en direct dans n\'importe quel navigateur du même réseau',
        'Manettes ou mains nues, entièrement hors ligne sur Quest 2 et Quest 3'
      ]
    }
  },
  {
    id: 'propos',
    category: 'Flutter Apps',
    fit: ['app', 'web', 'company'],
    type: 'Film & TV Tool',
    title: 'PropOS',
    shortDescription: 'Fake phone screens for film and TV sets, triggered live from a control room and mirrored in real time',
    description: 'PropOS makes the phones and screens actors hold on set do exactly what the scene needs, on cue, take after take. A prop device joins with a short code and shows a believable phone: lock screen with a scripted clock, incoming calls, live texts with typing, hacker terminals. The crew fires each beat from a web control room and sees every device mirrored live, exactly as the camera does. In development.',
    icon: '🎬',
    thumbnail: '/assets/projects/propos/propos-1-thumb.webp',
    media: [
      '/assets/projects/propos/propos-1.jpg',
      '/assets/projects/propos/propos-2.jpg',
      '/assets/projects/propos/propos-3.jpg'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Prop phone showing an incoming call from \'Mom\' with Decline and Accept buttons',
      'Prop messaging screen: a text from Alex, \'Don\'t come home. They\'re watching the house.\'',
      'Prop lock screen with a scripted clock at 21:47 and a fake carrier name'
    ],
    tech: ['Flutter', 'Next.js', 'Firebase Realtime Database', 'Firestore', 'Android', 'iOS', 'Web'],
    features: [
      'Phone shell, calls, messaging and terminal templates',
      'Devices pair with a 6-character code, no accounts',
      'GO cue list, blackout and remote brightness',
      'Truthful live mirror of every prop device',
      'Scripted status bar: clock, battery, carrier',
      'Event log of every cue and actor tap'
    ],
    links: [],
    fr: {
      alt: [
        'Téléphone accessoire affichant un appel entrant de « Mom » avec les boutons Refuser et Accepter',
        'Écran de messagerie accessoire : un SMS d\'Alex, « Don\'t come home. They\'re watching the house. »',
        'Écran verrouillé accessoire avec une heure scénarisée à 21:47 et un faux opérateur'
      ],
      type: 'Outil cinéma et TV',
      shortDescription: 'Faux écrans de téléphone pour les tournages, déclenchés en direct depuis une régie et affichés en miroir',
      description: 'PropOS fait faire aux téléphones et écrans tenus par les comédiens exactement ce que la scène demande, au bon moment, prise après prise. Un appareil rejoint la session avec un code court et affiche un téléphone crédible : écran verrouillé à l\'heure scénarisée, appels entrants, SMS en direct avec saisie, terminaux de hacker. L\'équipe déclenche chaque moment depuis une régie web et voit chaque appareil en miroir, exactement comme la caméra. En développement.',
      features: [
        'Modèles téléphone, appel, messagerie et terminal',
        'Appairage par code à 6 caractères, sans compte',
        'Liste de cues avec bouton GO, noir et luminosité à distance',
        'Miroir fidèle et en direct de chaque appareil',
        'Barre d\'état scénarisée : heure, batterie, opérateur',
        'Journal de chaque cue et de chaque geste du comédien'
      ]
    }
  },
  {
    id: 'sandlog',
    category: 'Flutter Apps',
    fit: ['app'],
    type: 'Mobile App',
    title: 'Sandlog',
    shortDescription: 'Voice dream journal: open the app, speak, and your dream is saved automatically',
    description: 'A frictionless dream journaling app designed to capture dreams the moment you wake up. Open the app and speak; Sandlog automatically stops recording when silence is detected and saves your dream entry. Recordings can be exported to the user\'s Google Drive for safe cloud storage.',
    icon: '🌙',
    thumbnail: '/assets/projects/sandlog/sandlog-card.webp',
    media: [
      '/assets/projects/sandlog/sandlog-1.jpg?v=20261030',
      '/assets/projects/sandlog/sandlog-2.jpg?v=20261030',
      '/assets/projects/sandlog/sandlog-3.jpg?v=20261030',
      '/assets/projects/sandlog/sandlog-4.jpg?v=20261030'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Sandlog capture screen: a microphone button to record a dream by voice',
      'Recording in progress with spoken words floating around the stop button',
      'Dream journal listing dated dreams with titles and summaries',
      'Settings: language, stop after silence, auto-start and Google Drive backup'
    ],
    tech: ['Flutter', 'Dart', 'Google Drive API', 'Voice Recording', 'Silence Detection'],
    features: [
      'Instant recording on app open, no buttons needed',
      'Automatic stop on silence detection',
      'Voice dream entry storage',
      'Google Drive export for cloud backup'
    ],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.coldsnap.sandlog', icon: 'fa-android', style: 'play-store' },
    ],
    fr: {
      alt: [
        'Écran de capture Sandlog : un bouton micro pour enregistrer un rêve à la voix',
        'Enregistrement en cours, les mots prononcés flottent autour du bouton stop',
        'Journal des rêves : rêves datés avec titres et résumés',
        'Réglages : langue, arrêt après silence, démarrage auto et sauvegarde Google Drive'
      ],
      type: 'App mobile',
      shortDescription: 'Journal de rêves vocal : ouvrez l\'app, parlez, votre rêve est enregistré',
      description: 'Un journal de rêves sans friction, pensé pour capturer un rêve dès le réveil. Ouvrez l\'app et parlez : Sandlog s\'arrête automatiquement quand le silence revient et enregistre votre rêve. Les enregistrements peuvent être exportés vers Google Drive.',
      features: [
        'Enregistrement dès l\'ouverture, sans bouton',
        'Arrêt automatique au silence',
        'Stockage des rêves en audio',
        'Export Google Drive pour la sauvegarde'
      ]
    }
  },
  {
    id: 'cupcast',
    category: 'Flutter Apps',
    fit: ['app', 'public'],
    type: 'Mobile App',
    title: 'CupCast',
    shortDescription: 'Daily cup reading: show the bottom of your cup and get your sign of the day',
    description: 'CupCast brings traditional cup reading to the phone. After your drink, turn the cup and show its bottom to the camera: CupCast checks it really is a cup, reads its figures from the handle down to the bottom, and seals a sign of the day that stays fixed until midnight. The same cup gives the same sign all day. Each sign has a clarity (clear, faint or veiled), a title drawn from its figures and a short reading for the day ahead. A journal keeps past signs. A one-time Premium purchase adds the deep reading and up to three cups a day. Everything runs on the phone: no account, no ads, photos never leave it.',
    icon: '☕',
    thumbnail: '/assets/projects/cupcast/cupcast-card.webp',
    media: [
      '/assets/projects/cupcast/cupcast-en-1.jpg',
      '/assets/projects/cupcast/cupcast-en-2.jpg',
      '/assets/projects/cupcast/cupcast-en-3.jpg',
      '/assets/projects/cupcast/cupcast-en-4.jpg'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Home screen: the photo of the day\'s cup and its sealed sign',
      'A sign of the day with its clarity, its reading and the offer to read it deeper',
      'The cup rite: drink, turn the cup, show its bottom, one cup one sign',
      'The sign journal with three past cups and their clarity'
    ],
    tech: ['Flutter', 'Dart', 'Camera', 'On-device image recognition', 'In-app purchase'],
    features: [
      'Live camera guide that only seals a real cup',
      'Same cup, same sign all day',
      'Sign clarity: clear, faint or veiled',
      'Readings built from traditional cup figures, in French and English',
      'Sign journal, and sharing with the cup photo',
      'Premium one-time purchase: deep reading, up to three cups a day',
      'Fully offline: no account, no ads, photos stay on the phone'
    ],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.coldsnap.cupcast', icon: 'fa-android', style: 'play-store' }
    ],
    fr: {
      alt: [
        'Accueil : la photo de la tasse du jour et son signe scellé',
        'Un signe du jour avec sa netteté, sa lecture et l\'offre de l\'approfondir',
        'Le rite de la tasse : boire, tourner la tasse, présenter le fond, une tasse un signe',
        'Le journal des signes avec trois tasses passées et leur netteté'
      ],
      type: 'App mobile',
      shortDescription: 'Lecture de tasse du jour : présentez le fond de votre tasse, recevez votre signe',
      description: 'CupCast met la lecture de tasse traditionnelle dans le téléphone. Après votre boisson, tournez la tasse et présentez son fond à la caméra : CupCast vérifie que c\'est bien une tasse, lit ses figures de l\'anse jusqu\'au fond et scelle un signe du jour qui reste fixe jusqu\'à minuit. La même tasse donne le même signe toute la journée. Chaque signe a une netteté (net, ténu ou voilé), un titre tiré de ses figures et une courte lecture pour la journée. Un journal garde les signes passés. Un achat Premium unique ajoute la lecture approfondie et jusqu\'à trois tasses par jour. Tout tourne sur le téléphone : sans compte, sans publicité, les photos n\'en sortent jamais.',
      media: [
        '/assets/projects/cupcast/cupcast-fr-1.jpg',
        '/assets/projects/cupcast/cupcast-fr-2.jpg',
        '/assets/projects/cupcast/cupcast-fr-3.jpg',
        '/assets/projects/cupcast/cupcast-fr-4.jpg'
      ],
      features: [
        'Guide caméra en direct qui ne scelle qu\'une vraie tasse',
        'Même tasse, même signe toute la journée',
        'Netteté du signe : net, ténu ou voilé',
        'Lectures tirées des figures traditionnelles de la tasse, en français et en anglais',
        'Journal des signes, et partage avec la photo de la tasse',
        'Achat Premium unique : lecture approfondie, jusqu\'à trois tasses par jour',
        'Entièrement hors ligne : sans compte, sans publicité, les photos restent sur le téléphone'
      ]
    }
  },
  {
    id: 'badger',
    category: 'Flutter Apps',
    fit: ['app', 'company'],
    type: 'Mobile App',
    title: 'Badger',
    shortDescription: 'Digital business card: share your details by QR code, contact file or NFC tag',
    description: 'Badger replaces paper business cards. Fill in your card once, then hand it over in seconds: the other person scans your QR code or opens a contact file, and your details land straight in their phone. You can also write your card to an NFC tag or sticker. Every card you receive is kept in one list, ready to add to your phone contacts. It works without an account; sign in only if you want your cards synced to another phone.',
    icon: '🪪',
    thumbnail: '/assets/projects/badger/badger-card.webp?v=20261209',
    media: [
      '/assets/projects/badger/badger-en-1.jpg',
      '/assets/projects/badger/badger-en-2.jpg',
      '/assets/projects/badger/badger-en-3.jpg',
      '/assets/projects/badger/badger-en-4.jpg',
      '/assets/projects/badger/badger-en-5.jpg'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Your card, always on you: the Badger home screen with a business card ready to hand over',
      'One scan and they have your details: a full-screen QR code of the card',
      'Straight into their phone contacts: a received card with Add to phone contacts',
      'Every card you receive, in one list: the My contacts screen',
      'Set it up once, in your colours: the card editor with colour choices and details'
    ],
    tech: ['Flutter', 'Dart', 'QR Code', 'NFC', 'vCard', 'Firebase'],
    features: [
      'QR code exchange that works between Android and iPhone',
      'Contact file (.vcf) sent through any app',
      'Write your card to an NFC tag or sticker, or read one',
      'Card with photo and a colour of your choice',
      'Every received card kept in one list, one tap to add it to the phone contacts',
      'Works without an account; optional cloud sync to find your cards on another phone'
    ],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.coldsnap.badger', icon: 'fa-android', style: 'play-store' },
      { label: 'App Store', href: 'https://apps.apple.com/app/badger/id6827158543', icon: 'fa-apple', style: 'app-store' },
    ],
    fr: {
      alt: [
        'Votre carte de visite, toujours sur vous : l\'écran d\'accueil de Badger avec une carte de visite prête à transmettre',
        'Un scan, et c\'est transmis : le QR code de la carte en plein écran',
        'Directement dans les contacts du téléphone : une carte reçue avec Ajouter aux contacts',
        'Toutes les cartes reçues, au même endroit : l\'écran Mes contacts',
        'Créée une fois, à vos couleurs : l\'éditeur de carte avec le choix des couleurs et les coordonnées'
      ],
      type: 'App mobile',
      shortDescription: 'Carte de visite numérique : partagez vos coordonnées par QR code, fichier contact ou tag NFC',
      description: 'Badger remplace la carte de visite papier. Remplissez votre carte une fois, puis transmettez-la en quelques secondes : votre interlocuteur scanne votre QR code ou ouvre un fichier contact, et vos coordonnées arrivent directement dans son téléphone. Vous pouvez aussi écrire votre carte sur un tag ou un sticker NFC. Chaque carte reçue est gardée dans une seule liste, prête à être ajoutée aux contacts du téléphone. Badger fonctionne sans compte ; connectez-vous seulement si vous voulez retrouver vos cartes sur un autre téléphone.',
      media: [
        '/assets/projects/badger/badger-fr-1.jpg',
        '/assets/projects/badger/badger-fr-2.jpg',
        '/assets/projects/badger/badger-fr-3.jpg',
        '/assets/projects/badger/badger-fr-4.jpg',
        '/assets/projects/badger/badger-fr-5.jpg'
      ],
      features: [
        'Échange par QR code, entre Android et iPhone',
        'Fichier contact (.vcf) envoyé par l\'application de votre choix',
        'Écriture de votre carte sur un tag ou un sticker NFC, ou lecture d\'un tag',
        'Carte avec photo et la couleur de votre choix',
        'Toutes les cartes reçues dans une liste, ajoutées aux contacts du téléphone en un geste',
        'Fonctionne sans compte ; synchronisation facultative pour retrouver vos cartes sur un autre téléphone'
      ]
    }
  },
  {
    id: 'colismarket',
    category: 'Flutter Apps',
    fit: ['app', 'company'],
    type: 'Mobile App',
    title: 'ColisMarket',
    shortDescription: 'Parcel relay point management app with OCR scanning for package tracking',
    description: 'ColisMarket speeds up parcel intake at relay points: the operator photographs the label and the app reads the parcel details by itself (ML Kit OCR), then records the handover with the customer\'s signature.',
    icon: '📦',
    thumbnail: '/assets/projects/colismarket/colismarket-card.webp',
    media: [
      '/assets/projects/colismarket/colismarket-1.jpg',
      '/assets/projects/colismarket/colismarket-2.jpg',
      '/assets/projects/colismarket/colismarket-3.jpg',
      '/assets/projects/colismarket/colismarket-4.jpg'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'ColisMarket home: choose customer or courier, with today\'s counters',
      'Scanning a parcel label, analysis in progress',
      'Parcel pickup form pre-filled by OCR: tracking number, sender, recipient and weight',
      'Customer signature pad to confirm the parcel handover'
    ],
    tech: ['Flutter', 'Dart', 'Google ML Kit', 'OCR', 'Android'],
    features: [
      'ML Kit OCR for parcel label scanning',
      'Package intake and tracking management',
      'Image capture and document scanning',
      'Relay point operator dashboard',
      'Local persistent storage'
    ],
    links: [
    ],
    fr: {
      alt: [
        'Accueil ColisMarket : choisir client ou livreur, avec les compteurs du jour',
        'Scan de l\'étiquette d\'un colis, analyse en cours',
        'Formulaire de retrait pré-rempli par OCR : numéro de suivi, expéditeur, destinataire et poids',
        'Zone de signature du client pour confirmer la remise du colis'
      ],
      type: 'App mobile',
      shortDescription: 'Gestion de points relais avec lecture OCR des étiquettes pour le suivi des colis',
      description: 'ColisMarket accélère la prise en charge des colis en point relais : l\'opérateur photographie l\'étiquette, l\'app en lit les informations toute seule (OCR ML Kit), puis enregistre la remise avec la signature du client.',
      features: [
        'Lecture OCR des étiquettes avec ML Kit',
        'Prise en charge et suivi des colis',
        'Capture d\'images et numérisation de documents',
        'Tableau de bord opérateur de point relais',
        'Stockage local persistant'
      ]
    }
  },
  {
    id: 'lilas',
    category: 'Flutter Apps',
    fit: ['app'],
    type: 'Mobile App',
    title: 'Lilas',
    shortDescription: 'A work-hours log that keeps everything on the phone, entered in a few taps',
    description: 'Lilas is a quiet logbook for working hours that change from one day to the next. A time slot goes in as eight digits on a large keypad, the usual slots wait at the top, and each month shows its total and the days worked at a glance.\n\nSoft lilac tones and a winking flower clock keep it friendly, never childish. Everything stays on the phone: no account, no server, no tracking. A backup file carries the hours over to a new phone.',
    thumbnail: '/assets/projects/lilas/lilas-card.webp',
    media: [
      '/assets/projects/lilas/lilas-1.jpg',
      '/assets/projects/lilas/lilas-2.jpg',
      '/assets/projects/lilas/lilas-3.jpg',
      '/assets/projects/lilas/lilas-4.jpg'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Lilas month view: hours and days worked this month, a calendar with each day\'s hours, and the list of time slots',
      'Adding a time slot: favourite slots pinned at the top, tags, and a large number keypad',
      'One day in Lilas: two time slots, a tag, the day type and a note field',
      'Lilas settings: evening reminder, tags, and saving or restoring a backup file'
    ],
    tech: ['Flutter', 'Dart', 'SharedPreferences', 'Local notifications'],
    features: [
      'Time slots typed in eight digits',
      'Pinned favourite slots',
      'Monthly total and days worked',
      'Day types: work, rest, leave, sick, public holiday',
      'Optional evening reminder',
      'Backup file to move to a new phone',
      'No account, all data stays on the phone'
    ],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.coldsnap.lilas', icon: 'fa-android', style: 'play-store' },
      { label: 'App Store', href: 'https://apps.apple.com/app/id6849189938', icon: 'fa-apple', style: 'app-store', soon: true },
    ],
    fr: {
      alt: [
        'Lilas, vue du mois : heures et jours travaillés du mois, un calendrier avec les heures de chaque jour et la liste des créneaux',
        'Ajout d\'un créneau : créneaux favoris épinglés en haut, pastilles et grand pavé numérique',
        'Une journée dans Lilas : deux créneaux, une pastille, le type de jour et une note',
        'Réglages de Lilas : rappel du soir, pastilles, sauvegarde et récupération d\'un fichier'
      ],
      type: 'App mobile',
      shortDescription: 'Un carnet d\'heures de travail qui garde tout sur le téléphone, rempli en quelques touches',
      description: 'Lilas est un carnet tranquille pour des horaires de travail qui changent d\'un jour à l\'autre. Un créneau se saisit en huit chiffres sur un grand pavé, les créneaux habituels attendent en haut, et chaque mois affiche d\'un coup d\'œil son total d\'heures et ses jours travaillés.\n\nDes tons lilas doux et une horloge-fleur qui fait un clin d\'œil la rendent accueillante, sans jamais faire enfantin. Tout reste sur le téléphone : pas de compte, pas de serveur, aucun suivi. Un fichier de sauvegarde emporte les heures vers un nouveau téléphone.',
      features: [
        'Créneaux saisis en huit chiffres',
        'Créneaux favoris épinglés',
        'Total du mois et jours travaillés',
        'Types de jour : travail, repos, congé, maladie, férié',
        'Rappel du soir en option',
        'Fichier de sauvegarde pour changer de téléphone',
        'Sans compte, tout reste sur le téléphone'
      ]
    }
  },
  {
    id: 'papier',
    category: 'Flutter Apps',
    fit: ['app'],
    type: 'Android App',
    title: 'Papier',
    shortDescription: 'Picture collages on an A4 sheet, sized in centimetres and printed as shown',
    description: 'Papier shows a real A4 sheet on the phone. Pictures are placed on it, moved, turned and sized to the exact centimetre, and the page prints the way it looks on screen.\n\nIt has the restraint of good stationery: ink on paper, few controls, nothing decorative. Precise enough for a photo that has to fit its frame, simple enough for a school project.',
    thumbnail: '/assets/projects/papier/papier-card-en.webp',
    media: [
      '/assets/projects/papier/papier-en-1.jpg',
      '/assets/projects/papier/papier-en-2.jpg',
      '/assets/projects/papier/papier-en-3.jpg',
      '/assets/projects/papier/papier-en-4.jpg'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'An A4 sheet in Papier with four paintings arranged as a collage, and a Print button',
      'Setting a picture\'s width and height in centimetres, with recent sizes below',
      'Saved size templates: small frame, passport, postcard',
      'Print screen: page preview, Wi-Fi printer, colour or black and white'
    ],
    tech: ['Flutter', 'Dart', 'PDF', 'IPP printing'],
    features: [
      'Picture sizes set in centimetres',
      'Move, scale and rotate by touch',
      'Saved size templates',
      'Colour or black and white preview',
      'Direct printing to a Wi-Fi printer',
      'Pictures shared straight from the gallery',
      'French and English, no account, no ads'
    ],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.coldsnap.papier', icon: 'fa-android', style: 'play-store' }
    ],
    fr: {
      thumbnail: '/assets/projects/papier/papier-card-fr.webp',
      media: [
        '/assets/projects/papier/papier-fr-1.jpg',
        '/assets/projects/papier/papier-fr-2.jpg',
        '/assets/projects/papier/papier-fr-3.jpg',
        '/assets/projects/papier/papier-fr-4.jpg'
      ],
      alt: [
        'Une feuille A4 dans Papier avec quatre tableaux disposés en collage, et un bouton Imprimer',
        'Réglage de la largeur et de la hauteur d\'une image en centimètres, avec les tailles récentes',
        'Modèles de tailles enregistrés',
        'Écran d\'impression : aperçu de la page, imprimante Wi-Fi, couleur ou noir et blanc'
      ],
      type: 'App Android',
      shortDescription: 'Des collages sur une feuille A4, à la taille exacte en centimètres, imprimés tels quels',
      description: 'Papier affiche une vraie feuille A4 sur le téléphone. Les images s\'y posent, se déplacent, se tournent et se règlent au centimètre près, et la page s\'imprime telle qu\'elle apparaît à l\'écran.\n\nUne application sobre comme une belle papeterie : de l\'encre, du papier, peu de réglages et rien de décoratif. Assez précise pour une photo qui doit entrer dans son cadre, assez simple pour un exposé.',
      features: [
        'Taille des images en centimètres',
        'Déplacement, zoom et rotation au doigt',
        'Modèles de tailles enregistrés',
        'Aperçu en couleur ou en noir et blanc',
        'Impression directe sur une imprimante Wi-Fi',
        'Images partagées depuis la galerie',
        'En français et en anglais, sans compte ni publicité'
      ]
    }
  },
  {
    id: 'patoune',
    category: 'Flutter Apps',
    fit: ['app'],
    type: 'Mobile App',
    title: 'Patoune',
    shortDescription: 'Cat claw trimming tracker to visualize and schedule your cat\'s nail maintenance',
    description: 'A charming companion app for cat owners that makes claw maintenance easy and stress-free. Patoune provides a visual paw diagram to track which claws have been trimmed, colour-coded reminders when trimming is due, and guidance on safe trimming techniques.',
    icon: '🐾',
    thumbnail: '/assets/projects/patoune/patoune-card.webp',
    media: [
      '/assets/projects/patoune/patoune-1.jpg',
      '/assets/projects/patoune/patoune-2.jpg'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Patoune: a cat drawing with buttons on each claw to mark which ones were trimmed',
      'Claw care guide with four tips and a diagram of where to cut'
    ],
    tech: ['Flutter', 'Dart', 'SharedPreferences', 'SVG', 'i18n'],
    features: [
      'Visual paw diagram for per-claw tracking',
      'Colour-coded trimming reminders',
      'Safe trimming technique guidance',
      'Multi-language support',
      'Custom SVG paw assets',
      'Android and Windows support'
    ],
    links: [
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.patoune.app.patoune', icon: 'fa-android', style: 'play-store' },
    ],
    fr: {
      alt: [
        'Patoune : un dessin de chat avec un bouton sur chaque griffe pour noter celles coupées',
        'Guide de soin des griffes : quatre conseils et un schéma de l\'endroit où couper'
      ],
      type: 'App mobile',
      shortDescription: 'Suivi de la coupe des griffes de votre chat, griffe par griffe',
      description: 'Une app attachante pour les propriétaires de chats qui rend l\'entretien des griffes simple et sans stress. Patoune propose un schéma de patte pour suivre chaque griffe coupée, des rappels colorés quand il est temps, et des conseils pour couper en toute sécurité.',
      features: [
        'Schéma de patte, suivi griffe par griffe',
        'Rappels colorés',
        'Conseils de coupe en sécurité',
        'Multilingue',
        'Illustrations SVG sur mesure',
        'Android et Windows'
      ]
    }
  },

  // ============================================
  // OPEN SOURCE
  // ============================================
  {
    id: 'posti',
    category: 'Flutter Apps',
    fit: ['app'],
    type: 'Desktop App',
    title: 'Posti',
    shortDescription: 'Minimalist always-on-top system tray todo and notes app for desktop',
    description: 'A lightweight desktop productivity app that lives in your system tray. Posti stays always-on-top for instant access to todos and quick notes without switching context. Designed for minimal friction, capture a thought in seconds and get back to work.',
    icon: '📌',
    thumbnail: '/assets/projects/posti/posti-card.webp',
    media: [
      '/assets/projects/posti/posti-1.png'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Posti to-do window with two open tasks and an archived list'
    ],
    tech: ['Flutter', 'Dart', 'Windows', 'macOS'],
    features: [
      'System tray integration',
      'Always-on-top window',
      'Quick todo and note capture',
      'Persistent background process',
      'Minimal, distraction-free UI'
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/Yukisando/Posti', icon: 'fa-github' }
    ],
    fr: {
      alt: [
        'Fenêtre de tâches Posti avec deux tâches en cours et une liste archivée'
      ],
      type: 'App de bureau',
      shortDescription: 'Todo et notes minimalistes, toujours au premier plan, dans la barre système',
      description: 'Une petite app de productivité qui vit dans la barre système. Posti reste au premier plan pour accéder instantanément à vos tâches et notes sans changer de contexte. Zéro friction : notez une idée en quelques secondes et reprenez le travail.',
      features: [
        'Intégration à la barre système',
        'Fenêtre toujours au premier plan',
        'Saisie rapide de tâches et de notes',
        'Processus persistant en arrière-plan',
        'Interface minimaliste, sans distraction'
      ]
    }
  },
  {
    id: 'grapple-groove',
    category: 'Games',
    fit: ['game'],
    type: 'PC Game',
    title: 'GrappleGroove',
    shortDescription: 'First-person grappling hook game in a giant playroom, with a campaign, a level editor and community levels',
    description: 'A first-person platformer built around two grappling hooks and momentum: swing, reel in and let go at the right moment to fly across a giant toy-filled playroom. The campaign walks through hand-designed levels that each teach one idea. The same level editor used to build them ships in the game: place pieces, test from the camera, set a par time by playing, then publish the level for everyone. Speedrun leaderboards race your best ghost, co-op sessions join by code, and the music is generated live from a toybox of mallets and bells. Built for Steam, with a browser version to try now.',
    icon: '🪝',
    thumbnail: '/assets/projects/grapple-groove/grapple-groove-1-thumb.webp?v=20261110',
    media: [
      '/assets/projects/grapple-groove/grapple-groove-3.jpg',
      '/assets/projects/grapple-groove/grapple-groove-4.jpg'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'First-person view in a giant playroom: blue and red gloves, a pool and a yellow platform ahead, bookshelves and bunting behind',
      'The in-game level editor: Move, Scale and Rotate tools, Test buttons and a green track over water with grapple lines'
    ],
    tech: ['Unity 6', 'C#', 'URP', 'UI Toolkit', 'Netcode for GameObjects', 'Firebase', 'WebGL'],
    features: [
      'Two grappling hooks driven by momentum physics',
      'Campaign of hand-designed levels',
      'In-game level editor with instant test runs',
      'Publish and play community levels',
      'Speedrun leaderboards with your best ghost',
      'Online co-op sessions joined by code',
      'Procedural toybox music'
    ],
    links: [
      { label: 'Play in the browser', labelFr: 'Jouer dans le navigateur', href: 'https://gg.coldsnap.fr/', icon: 'fa-play' }
    ],
    fr: {
      alt: [
        'Vue subjective dans une salle de jeux géante : gants bleu et rouge, une piscine et une plateforme jaune devant, étagères et guirlandes derrière',
        'L\'éditeur de niveaux du jeu : outils Déplacer, Échelle et Rotation, boutons de test et une piste verte au-dessus de l\'eau avec des lignes de grappin'
      ],
      type: 'Jeu PC',
      shortDescription: 'Jeu de grappin à la première personne dans une salle de jeux géante, avec campagne, éditeur de niveaux et niveaux de la communauté',
      description: 'Un jeu de plateforme à la première personne construit autour de deux grappins et de l\'élan : se balancer, enrouler, lâcher au bon moment pour traverser une salle de jeux géante remplie de jouets. La campagne enchaîne des niveaux conçus à la main, chacun autour d\'une idée. L\'éditeur qui a servi à les construire est dans le jeu : poser des pièces, tester depuis la caméra, fixer un temps de référence en jouant, puis publier le niveau pour tout le monde. Classements de speedrun contre son meilleur fantôme, parties en coopération rejointes par code, et une musique générée en direct à partir d\'une boîte à jouets de marimbas et de clochettes. Pensé pour Steam, avec une version navigateur à essayer dès maintenant.',
      features: [
        'Deux grappins et une physique d\'élan',
        'Campagne de niveaux conçus à la main',
        'Éditeur de niveaux intégré avec test immédiat',
        'Publier et jouer les niveaux de la communauté',
        'Classements de speedrun avec son meilleur fantôme',
        'Coopération en ligne rejointe par code',
        'Musique générée façon boîte à jouets'
      ]
    }
  },
  {
    id: 'keywee',
    category: 'Flutter Apps',
    type: 'Windows App',
    title: 'Keywee',
    related: ['keywee-android'],
    shortDescription: 'Share one keyboard, mouse and clipboard between two Windows PCs and your Android phone, encrypted',
    description: 'A tiny Windows tray app that lets one keyboard and mouse control two PCs on the same network, with the clipboard (text and pictures) shared both ways. One hotkey switches which PC you are on. It finds the other PC by itself, pairs with a passphrase and encrypts everything it sends (AES-256-GCM), and can optionally run as administrator to control elevated windows.\n\nSince version 2, your Android phone joins in: scan a QR code in the Settings and the Keywee Android app becomes a touchpad, keyboard and shared clipboard for every paired PC.\n\nA single self-contained exe: no install, no account, no PowerToys. It updates itself. Keywee was called ShareKM until version 1.5; ShareKM PCs update to Keywee by themselves. Free for non-commercial use.',
    icon: '🥝',
    thumbnail: '/assets/projects/keywee/keywee-settings-thumb.webp',
    media: [
      '/assets/projects/keywee/keywee-settings-dark.png',
      '/assets/projects/keywee/keywee-settings-light.png',
      '/assets/projects/keywee/keywee-toast-connected.png',
      '/assets/projects/keywee/keywee-toast-phone.png',
      '/assets/projects/sharekm/sharekm-3.png'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Keywee settings in dark mode: connected to a laptop, the other computers on the network, a paired phone, encryption and general settings',
      'Keywee settings in light mode with the same connection, phone, security and general settings',
      'A Keywee card in the corner of the screen: connected (encrypted) to the laptop, press Scroll Lock to switch',
      'A Keywee card in the corner of the screen: a Galaxy S24 can now use this PC\'s mouse, keyboard and clipboard',
      'Warning dialog before running the app as administrator'
    ],
    tech: ['C#', '.NET', 'WinForms', 'Win32 hooks', 'AES-GCM'],
    features: [
      'One hotkey to switch control between your PCs (rebindable with a Record button)',
      'Finds other PCs running Keywee on the network automatically',
      'Passphrase pairing with AES-256-GCM encryption on the link',
      'Clipboard shared in both directions: text and pictures',
      'Pair an Android phone with a QR code: touchpad, keyboard and clipboard for your PCs',
      'Screen edges glow and a soft sound plays on the PC you switch to',
      'Adjustable mouse update rate (60-1000 Hz)',
      'Optional administrator mode to control elevated windows',
      'Windows 11 style settings window, follows light and dark mode, an (i) next to each section explains it',
      'Updates itself: an Update available card appears, one click installs the new version',
      'Single self-contained exe, starts with Windows'
    ],
    links: [
      { label: 'Download', labelFr: 'Télécharger', href: 'https://github.com/Yukisando/keywee-releases/releases/latest/download/Keywee.exe', icon: 'fa-download' }
    ],
    fr: {
      alt: [
        'Réglages de Keywee en mode sombre : connecté à un portable, les autres ordinateurs du réseau, un téléphone appairé, chiffrement et réglages généraux',
        'Réglages de Keywee en mode clair avec les mêmes réglages de connexion, de téléphone, de sécurité et généraux',
        'Une carte Keywee dans le coin de l\'écran : connecté (chiffré) au portable, Arrêt défil pour basculer',
        'Une carte Keywee dans le coin de l\'écran : un Galaxy S24 peut maintenant utiliser la souris, le clavier et le presse-papiers de ce PC',
        'Avertissement avant de lancer l\'app en administrateur'
      ],
      type: 'App Windows',
      shortDescription: 'Partagez un clavier, une souris et le presse-papiers entre deux PC Windows et votre téléphone Android, en chiffré',
      description: 'Une petite app Windows dans la barre système qui permet de piloter deux PC du même réseau avec un seul clavier et une seule souris, avec le presse-papiers (texte et images) partagé dans les deux sens. Un raccourci clavier suffit pour passer d\'un PC à l\'autre. Elle trouve l\'autre PC toute seule, s\'appaire avec une phrase secrète et chiffre tout ce qu\'elle envoie (AES-256-GCM), et peut tourner en administrateur pour piloter les fenêtres élevées.\n\nDepuis la version 2, votre téléphone Android s\'y ajoute : scannez un QR code dans les réglages et l\'app Android Keywee devient pavé tactile, clavier et presse-papiers partagé pour chaque PC appairé.\n\nUn seul exécutable autonome : sans installation, sans compte, sans PowerToys. Elle se met à jour toute seule. Keywee s\'appelait ShareKM jusqu\'à la version 1.5 ; les PC sous ShareKM passent à Keywee tout seuls. Gratuit pour un usage non commercial.',
      features: [
        'Un raccourci pour passer d\'un PC à l\'autre (modifiable avec un bouton Enregistrer)',
        'Détecte automatiquement les autres PC qui font tourner Keywee sur le réseau',
        'Appairage par phrase secrète et chiffrement AES-256-GCM du lien',
        'Presse-papiers partagé dans les deux sens : texte et images',
        'Appairez un téléphone Android avec un QR code : pavé tactile, clavier et presse-papiers pour vos PC',
        'Les bords de l\'écran s\'allument et un son doux se joue sur le PC où vous passez',
        'Fréquence de mise à jour de la souris réglable (60 à 1000 Hz)',
        'Mode administrateur facultatif pour piloter les fenêtres élevées',
        'Fenêtre de réglages style Windows 11, thème clair et sombre, un (i) à côté de chaque section l\'explique',
        'Se met à jour toute seule : une carte Mise à jour disponible apparaît, un clic installe la nouvelle version',
        'Un seul exécutable autonome, démarrage avec Windows'
      ]
    }
  },
  {
    id: 'keywee-android',
    category: 'Flutter Apps',
    type: 'Android App',
    title: 'Keywee Android',
    related: ['keywee'],
    shortDescription: 'Your phone as a remote for your PCs: touchpad, keyboard, media keys and shared clipboard, with its own keyboard',
    description: 'The phone side of Keywee. Pair it with a PC running Keywee for Windows by scanning a QR code, and the phone becomes a remote for that PC: a touchpad (tap to click, two fingers to scroll or right-click, double-tap and hold to drag), typing in any language with emoji, and a panel of keys the phone has not got: Esc, Tab, arrows, Home and End, Ctrl, Alt, Shift and Win combinations, play/pause and volume. With several PCs, tap one at the top to drive it.\n\nThe clipboard is shared with every paired PC: copy on a PC and paste on the phone, and the other way around, text and pictures. Android only lets the keyboard in use read the clipboard in the background, so the app comes with its own keyboard, the Keywee keyboard: with it, everything you copy on the phone reaches your PCs by itself, and your last copies sit above the keys, one tap to paste. It also does glide typing in French and English, autocorrect that learns your words, dictation, emoji and your own text shortcuts on a long press of the space bar.\n\nSame passphrase and AES-256-GCM encryption as the PCs, no account, no cloud. Installed from GitHub, it updates itself. Free for non-commercial use.',
    icon: '🥝',
    thumbnail: '/assets/projects/keywee-android/keywee-android-thumb.webp',
    media: [
      '/assets/projects/keywee-android/keywee-android-keys.png',
      '/assets/projects/keywee-android/keywee-android-type.png',
      '/assets/projects/keywee-android/keywee-android-touchpad.png',
      '/assets/projects/keywee-android/keywee-android-settings.png'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Keywee on a phone, connected to a PC: the touchpad, Left and Right buttons, and a panel of PC keys (Esc, Tab, Ctrl, Alt, Shift, Win, arrows, Home, End, Delete, play/pause, volume, Enter)',
      'Keywee typing to the PC with the Keywee keyboard open: the last copied link above the keys, a microphone for dictation, a QWERTZ layout with symbols on each key',
      'The Keywee touchpad connected to a PC, with tips: glide to move, tap to click, two fingers to scroll or right-click, double-tap and hold to drag',
      'Keywee settings on the phone: pointer speed, natural scrolling, connect when the phone starts, clipboard and Keywee keyboard explained'
    ],
    tech: ['Flutter', 'Dart', 'Kotlin', 'Android IME', 'AES-GCM'],
    features: [
      'Touchpad: glide, tap to click, two fingers to scroll or right-click, double-tap and hold to drag',
      'Type on the PC in any language, emoji too',
      'PC keys on the phone: Esc, Tab, arrows, Home/End, Delete, Ctrl/Alt/Shift/Win combinations, play/pause and volume',
      'Drive several PCs: tap one at the top to switch',
      'Clipboard shared both ways with every paired PC: text and pictures',
      'The Keywee keyboard: phone copies reach your PCs by themselves, last copies one tap away',
      'Glide typing in French and English, autocorrect that learns your words, with undo',
      'Dictation in French and English, emoji panel, your own shortcuts on a long press of the space bar',
      'Pairing by QR code, AES-256-GCM encryption, no account',
      'Updates itself from GitHub'
    ],
    links: [
      { label: 'Download the APK', labelFr: 'Télécharger l\'APK', href: 'https://github.com/Yukisando/keywee-releases/releases/latest/download/keywee.apk', icon: 'fa-android' }
    ],
    fr: {
      alt: [
        'Keywee sur un téléphone, connecté à un PC : le pavé tactile, les boutons Gauche et Droite, et un panneau de touches de PC (Échap, Tab, Ctrl, Alt, Maj, Win, flèches, Début, Fin, Suppr, lecture/pause, volume, Entrée)',
        'Keywee qui tape sur le PC avec le clavier Keywee ouvert : le dernier lien copié au-dessus des touches, un micro pour la dictée, une disposition QWERTZ avec des symboles sur chaque touche',
        'Le pavé tactile Keywee connecté à un PC, avec les gestes : glisser pour déplacer, toucher pour cliquer, deux doigts pour défiler ou faire un clic droit, double-toucher et maintenir pour glisser-déposer',
        'Les réglages de Keywee sur le téléphone : vitesse du pointeur, défilement naturel, connexion au démarrage, presse-papiers et clavier Keywee expliqués'
      ],
      type: 'App Android',
      shortDescription: 'Votre téléphone comme télécommande pour vos PC : pavé tactile, clavier, touches multimédia et presse-papiers partagé, avec son propre clavier',
      description: 'Le côté téléphone de Keywee. Appairez-le à un PC qui fait tourner Keywee pour Windows en scannant un QR code, et le téléphone devient une télécommande pour ce PC : un pavé tactile (toucher pour cliquer, deux doigts pour défiler ou faire un clic droit, double-toucher et maintenir pour glisser-déposer), la saisie dans toutes les langues avec les emoji, et un panneau des touches qu\'un téléphone n\'a pas : Échap, Tab, flèches, Début et Fin, combinaisons Ctrl, Alt, Maj et Win, lecture/pause et volume. Avec plusieurs PC, touchez-en un en haut pour le piloter.\n\nLe presse-papiers est partagé avec chaque PC appairé : copiez sur un PC et collez sur le téléphone, et inversement, texte et images. Android ne laisse que le clavier en cours d\'utilisation lire le presse-papiers en arrière-plan, alors l\'app a son propre clavier, le clavier Keywee : avec lui, tout ce que vous copiez sur le téléphone arrive sur vos PC tout seul, et vos dernières copies sont au-dessus des touches, un toucher pour coller. Il fait aussi la saisie par glissement en français et en anglais, une correction automatique qui apprend vos mots, la dictée, les emoji et vos propres raccourcis texte par un appui long sur la barre d\'espace.\n\nMême phrase secrète et même chiffrement AES-256-GCM que les PC, sans compte, sans cloud. Installée depuis GitHub, elle se met à jour toute seule. Gratuit pour un usage non commercial.',
      features: [
        'Pavé tactile : glisser, toucher pour cliquer, deux doigts pour défiler ou faire un clic droit, double-toucher et maintenir pour glisser-déposer',
        'Tapez sur le PC dans toutes les langues, emoji compris',
        'Les touches du PC sur le téléphone : Échap, Tab, flèches, Début/Fin, Suppr, combinaisons Ctrl/Alt/Maj/Win, lecture/pause et volume',
        'Pilotez plusieurs PC : touchez-en un en haut pour changer',
        'Presse-papiers partagé dans les deux sens avec chaque PC appairé : texte et images',
        'Le clavier Keywee : les copies du téléphone arrivent sur vos PC toutes seules, les dernières copies à un toucher',
        'Saisie par glissement en français et en anglais, correction automatique qui apprend vos mots, avec annulation',
        'Dictée en français et en anglais, panneau d\'emoji, vos propres raccourcis par appui long sur la barre d\'espace',
        'Appairage par QR code, chiffrement AES-256-GCM, sans compte',
        'Se met à jour toute seule depuis GitHub'
      ]
    }
  },
  {
    id: 'cropodile',
    category: 'Flutter Apps',
    type: 'Windows App',
    title: 'Cropodile',
    shortDescription: 'Screenshots and short clips on Windows that stay exact when your monitors use different scaling',
    description: 'A tiny Windows tray app for screenshots and short clips. Press a hotkey, drag a rectangle anywhere (across screens too) or click a window, and it snaps: the image goes to the clipboard and into a PNG. Another hotkey records the area as an MP4, for as long as you like, ready to send to a friend, a third copies the text in an area, read on your PC by Windows itself, and a fourth copies the colour of any pixel on your screens.\n\nWe built it for setups with monitors at different scaling, for example a 4K screen at 150% next to a 1440p screen at 100%, where other tools crop the wrong area. Cropodile works in real screen pixels everywhere, so what you select is exactly what you get, on every monitor and across them. HDR screens come out with the right colours instead of washed out.\n\nA single self-contained exe: no install, no account, no upload. It updates itself. Free for non-commercial use.',
    icon: '🐊',
    thumbnail: '/assets/projects/cropodile/cropodile-1-thumb.webp',
    media: [
      '/assets/projects/cropodile/cropodile-1.png',
      '/assets/projects/cropodile/cropodile-settings-dark-6.png',
      '/assets/projects/cropodile/cropodile-settings-light-6.png',
      '/assets/projects/cropodile/cropodile-toast-snap.png',
      '/assets/projects/cropodile/cropodile-toast-text.png',
      '/assets/projects/cropodile/cropodile-color-picker.png',
      '/assets/projects/cropodile/cropodile-toast-color.png',
      '/assets/projects/cropodile/cropodile-color-window-2.png',
      '/assets/projects/cropodile/cropodile-toast-update-2.png'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Cropodile selecting a 641 × 343 area of the coldsnap.fr homepage, with a magnifier showing the pixel colour and position',
      'Cropodile settings in dark mode: hotkeys with info icons, clip audio, where captures go and general options',
      'Cropodile settings in light mode with the same hotkeys and options',
      'The preview in the corner of the screen after a capture: the image, its size and the file name, copied to the clipboard',
      'The Grab text preview in the corner of the screen: text copied, 5 lines, with the start of the text',
      'Grab color over the coldsnap.fr homepage: the screen stays bright and the magnifier shows the orange #F5841A under the pointer',
      'The Grab color preview in the corner of the screen: #F5841A copied, with its RGB value',
      'The Grab color window: the picked orange between four matching colours, and its HEX, RGB, HSL, HSV, CMYK, float, Unity and Flutter values with Copy buttons',
      'An Update available card in the corner of the screen: click it to update Cropodile'
    ],
    tech: ['C#', '.NET', 'WinForms', 'Direct3D 11', 'Media Foundation'],
    features: [
      'Region (click a window to take just that window) or all screens, with the ShareX hotkeys by default (rebindable)',
      'Exact crops on mixed-DPI setups, even across two monitors at different scaling',
      'Magnifier and pixel colour while you select, arrow keys move by one pixel',
      'MP4 clips with no time limit, crash-safe, optional system audio (never the microphone)',
      'A clicked window comes out alone, even when another window covers it',
      'Grab text: the text in any area copied to the clipboard, read on your PC',
      'Grab color: click any pixel and its #RRGGBB is copied; click the preview for RGB, HSL, CMYK, Unity and Flutter values and a strip of matching colours to browse',
      'Correct colours on HDR screens',
      'Copied to the clipboard and saved as PNG, file names start with the app you captured',
      'Light and dark mode, starts with Windows, an (i) next to each option explains it',
      'Updates itself: an Update available card appears, one click installs the new version',
      'Single self-contained exe, no install, no account, no upload'
    ],
    links: [
      { label: 'Download', labelFr: 'Télécharger', href: 'https://github.com/Yukisando/cropodile-releases/releases/latest/download/Cropodile.exe', icon: 'fa-download' }
    ],
    fr: {
      alt: [
        'Cropodile sélectionne une zone de 641 × 343 sur la page d\'accueil de coldsnap.fr, avec une loupe qui montre la couleur et la position du pixel',
        'Réglages de Cropodile en mode sombre : raccourcis avec icônes d\'info, son des clips, destination des captures et options générales',
        'Réglages de Cropodile en mode clair avec les mêmes raccourcis et options',
        'L\'aperçu dans le coin de l\'écran après une capture : l\'image, sa taille et le nom du fichier, copiée dans le presse-papiers',
        'L\'aperçu de la copie de texte dans le coin de l\'écran : texte copié, 5 lignes, avec le début du texte',
        'La pipette sur la page d\'accueil de coldsnap.fr : l\'écran reste lumineux et la loupe montre l\'orange #F5841A sous le pointeur',
        'L\'aperçu de la pipette dans le coin de l\'écran : #F5841A copié, avec sa valeur RGB',
        'La fenêtre de la pipette : l\'orange choisi entre quatre couleurs assorties, et ses valeurs HEX, RGB, HSL, HSV, CMYK, float, Unity et Flutter avec des boutons Copier',
        'Une carte Mise à jour disponible dans le coin de l\'écran : un clic met Cropodile à jour'
      ],
      type: 'App Windows',
      shortDescription: 'Captures d\'écran et courts clips sous Windows, exacts même quand vos écrans n\'ont pas la même mise à l\'échelle',
      description: 'Une petite app Windows dans la barre système pour les captures d\'écran et les courts clips. Un raccourci, on trace un rectangle n\'importe où (à cheval sur deux écrans aussi) ou on clique une fenêtre, et c\'est pris : l\'image part dans le presse-papiers et dans un PNG. Un autre raccourci enregistre la zone en MP4, aussi longtemps que vous voulez, prêt à envoyer à un ami, un troisième copie le texte d\'une zone, lu sur votre PC par Windows lui-même, et un quatrième copie la couleur de n\'importe quel pixel de vos écrans.\n\nNous l\'avons faite pour les configurations où les écrans n\'ont pas la même mise à l\'échelle, par exemple un écran 4K à 150 % à côté d\'un écran 1440p à 100 %, là où d\'autres outils découpent la mauvaise zone. Cropodile travaille partout en vrais pixels d\'écran : ce que vous sélectionnez est exactement ce que vous obtenez, sur chaque écran et entre eux. Les écrans HDR gardent leurs vraies couleurs au lieu de sortir délavés.\n\nUn seul exécutable autonome : sans installation, sans compte, sans envoi en ligne. Il se met à jour tout seul. Gratuit pour un usage non commercial.',
      features: [
        'Zone (un clic sur une fenêtre prend juste cette fenêtre) ou tous les écrans, avec les raccourcis de ShareX par défaut (modifiables)',
        'Découpes exactes avec des écrans à mises à l\'échelle différentes, même à cheval sur deux écrans',
        'Loupe et couleur du pixel pendant la sélection, les flèches déplacent d\'un pixel',
        'Clips MP4 sans limite de durée, résistants aux plantages, son du PC en option (jamais le micro)',
        'Une fenêtre cliquée sort seule, même quand une autre fenêtre la recouvre',
        'Copie de texte : le texte d\'une zone copié dans le presse-papiers, lu sur votre PC',
        'Pipette : un clic sur n\'importe quel pixel copie son #RRGGBB ; un clic sur l\'aperçu donne les valeurs RGB, HSL, CMYK, Unity et Flutter et une bande de couleurs assorties à parcourir',
        'Bonnes couleurs sur les écrans HDR',
        'Copiée dans le presse-papiers et enregistrée en PNG, le nom du fichier commence par l\'app capturée',
        'Thème clair et sombre, démarrage avec Windows, un (i) à côté de chaque option l\'explique',
        'Se met à jour toute seule : une carte Mise à jour disponible apparaît, un clic installe la nouvelle version',
        'Un seul exécutable autonome, sans installation, sans compte, sans envoi en ligne'
      ]
    }
  },
  {
    id: 'casa',
    category: 'Flutter Apps',
    type: 'Android App',
    title: 'Casa',
    shortDescription: 'An Android home screen with a live wallpaper that follows your steps and the real sky, and Home Assistant built in',
    description: 'Casa replaces the home screen on an Android phone, without root and without touching the system, so banking apps keep working. Pages and a dock without labels, any app\'s widgets, a search bar that opens apps or searches the web, and a quick ring on any icon: swipe from an icon and up to eight more apps open around your finger.\n\nThe wallpaper is drawn live. Trail is a valley with hills and a forest, Lighthouse a rock island at sea, Fairy tree a painted storybook valley. The sun rises and sets at the real times, the moon shows its real phase, the weather is the weather outside, and your steps of the day fill the scene: hot air balloons take off, boats reach the jetty, fairies come out, one more for each part of your goal.\n\nHome Assistant tiles are drawn by Casa itself: tap a light to switch it, drag up or down for its brightness, the music tile shows the song and drags the volume, a computer tile wakes the PC and asks before shutting it down. The whole set-up exports to one file, to keep a copy or to set up another phone the same way. Casa updates itself.',
    icon: '🏡',
    thumbnail: '/assets/projects/casa/casa-card.webp',
    media: [
      '/assets/projects/casa/casa-trail.png',
      '/assets/projects/casa/casa-tiles.png'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Casa\'s home screen on a phone: the Trail wallpaper at sunset, hot air balloons among the clouds over green hills and a forest, the sun\'s rays behind the hills, a few app icons, the search bar and the dock',
      'Home Assistant tiles in Casa: Francis (a computer), TV, Resync speakers, three room lights, the music tile showing the paused song and a heater on a 20 minute timer'
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'Android live wallpaper', 'Home Assistant', 'Health Connect'],
    features: [
      'Home pages and a dock, drag and drop with a preview of where the app lands',
      'Quick ring: swipe from an icon to reach up to eight more apps',
      'Any app\'s widgets, plus Home Assistant tiles drawn by Casa (lights, plugs, scenes, TV, computer, music with volume)',
      'Live wallpapers that follow the real sun, moon and weather',
      'Your steps of the day fill the scene, from Health Connect or the phone\'s own step counter',
      'Search bar: apps as you type, Enter searches the web',
      'Gestures on empty space: drawer, notifications, lock, any app',
      'Export and import the whole set-up in one file',
      'No root, nothing changed in the system: banking apps keep working',
      'Updates itself'
    ],
    links: [
      { label: 'Download', labelFr: 'Télécharger', href: 'https://github.com/Yukisando/casa-releases/raw/HEAD/casa.apk', icon: 'fa-download' }
    ],
    fr: {
      alt: [
        'L\'écran d\'accueil de Casa sur un téléphone : le fond d\'écran Trail au coucher du soleil, des montgolfières entre les nuages au-dessus de collines vertes et d\'une forêt, les rayons du soleil derrière les collines, quelques icônes, la barre de recherche et le dock',
        'Les tuiles Home Assistant dans Casa : Francis (un ordinateur), la TV, la resynchronisation des enceintes, trois lumières de pièces, la tuile musique avec la chanson en pause et un chauffage sur minuterie de 20 minutes'
      ],
      type: 'App Android',
      shortDescription: 'Un écran d\'accueil Android avec un fond d\'écran vivant qui suit vos pas et le vrai ciel, et Home Assistant intégré',
      description: 'Casa remplace l\'écran d\'accueil d\'un téléphone Android, sans root et sans toucher au système : les apps bancaires continuent de marcher. Des pages et un dock sans libellés, les widgets de n\'importe quelle app, une barre de recherche qui ouvre les apps ou cherche sur le web, et un anneau rapide sur chaque icône : on glisse depuis une icône et jusqu\'à huit autres apps apparaissent autour du doigt.\n\nLe fond d\'écran est dessiné en direct. Trail est une vallée avec des collines et une forêt, Lighthouse une île rocheuse en pleine mer, Fairy tree une vallée peinte comme un livre d\'images. Le soleil se lève et se couche aux vraies heures, la lune montre sa vraie phase, la météo est celle du dehors, et vos pas du jour remplissent la scène : des montgolfières décollent, des bateaux rejoignent la jetée, des fées sortent, une de plus pour chaque part de votre objectif.\n\nLes tuiles Home Assistant sont dessinées par Casa : un appui allume une lumière, on glisse vers le haut ou le bas pour sa luminosité, la tuile musique montre la chanson et règle le volume, une tuile ordinateur réveille le PC et demande avant de l\'éteindre. Toute la configuration s\'exporte dans un fichier, pour en garder une copie ou préparer un autre téléphone à l\'identique. Casa se met à jour tout seul.',
      features: [
        'Pages d\'accueil et dock, glisser-déposer avec un aperçu de l\'endroit où l\'app atterrit',
        'Anneau rapide : on glisse depuis une icône pour atteindre jusqu\'à huit autres apps',
        'Les widgets de n\'importe quelle app, et des tuiles Home Assistant dessinées par Casa (lumières, prises, scènes, TV, ordinateur, musique avec volume)',
        'Fonds d\'écran vivants qui suivent le vrai soleil, la lune et la météo',
        'Vos pas du jour remplissent la scène, depuis Health Connect ou le podomètre du téléphone',
        'Barre de recherche : les apps pendant la frappe, Entrée cherche sur le web',
        'Gestes sur l\'espace vide : tiroir d\'apps, notifications, verrouillage, n\'importe quelle app',
        'Export et import de toute la configuration dans un fichier',
        'Sans root, rien de changé dans le système : les apps bancaires continuent de marcher',
        'Se met à jour tout seul'
      ]
    }
  },
  {
    id: 'waddonsync',
    category: 'Open Source',
    type: 'Desktop App',
    title: 'WaddonSync',
    shortDescription: 'Backup World of Warcraft addon data to Google Drive automatically',
    description: 'A desktop utility that securely backs up your World of Warcraft addon data to Google Drive. Never lose your addon settings, keybindings, or UI configurations again.',
    icon: '🎮',
    thumbnail: '/assets/projects/waddonsync/waddonsync-1-thumb.webp',
    media: [
      '/assets/projects/waddonsync/waddonsync-1.png',
      '/assets/projects/waddonsync/waddonsync-2.png',
      '/assets/projects/waddonsync/waddonsync-3.png',
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'WaddonSync backup created, with an offer to upload it to Google Drive',
      'Manage backups: local and Google Drive copies of World of Warcraft settings',
      'Backup options for World of Warcraft folders while a backup is being created'
    ],
    tech: ['Flutter', 'Dart', 'Google Drive API', 'OAuth 2.0'],
    features: [
      'Backup and restore of WoW addon data',
      'Secure Google Drive integration',
      'Multiple WoW installation support',
      'Easy selection of interface options'
    ],
    links: [
      { label: 'Download', labelFr: 'Télécharger', href: 'https://github.com/Yukisando/WaddonSync/releases/latest/download/WaddonSync-Setup.exe', icon: 'fa-download' },
      { label: 'GitHub', href: 'https://github.com/Yukisando/WaddonSync', icon: 'fa-github', secondary: true },
    ],
    fr: {
      alt: [
        'Sauvegarde WaddonSync créée, avec la proposition de l\'envoyer sur Google Drive',
        'Gestion des sauvegardes : copies locales et Google Drive des réglages World of Warcraft',
        'Options de sauvegarde des dossiers World of Warcraft pendant la création d\'une sauvegarde'
      ],
      type: 'App de bureau',
      shortDescription: 'Sauvegarde automatique des données d\'addons World of Warcraft sur Google Drive',
      description: 'Un utilitaire de bureau qui sauvegarde en toute sécurité les données de vos addons World of Warcraft sur Google Drive. Ne perdez plus jamais vos réglages, raccourcis ou interfaces.',
      features: [
        'Sauvegarde et restauration des données d\'addons',
        'Intégration Google Drive sécurisée',
        'Plusieurs installations de WoW',
        'Sélection simple des options d\'interface'
      ]
    }
  },
  {
    id: 'magic-arrow',
    category: 'Open Source',
    type: 'Minecraft Plugin',
    title: 'Magic Arrow',
    shortDescription: 'Minecraft plugin adding block-placing and elemental abilities to bows based on the block you stand on',
    description: 'A Java Minecraft plugin built from scratch that gives the bow and arrow context-sensitive superpowers. The effect fired depends on the block under the player\'s feet: standing on ice fires a freeze arrow, on TNT fires an explosive, on grass places blocks, and so on. A fun exploration of the Bukkit/Spigot API.',
    icon: '🏹',
    thumbnail: '/assets/projects/magic-arrow/magic-arrow-1-thumb.webp',
    media: [
      '/assets/projects/magic-arrow/magic-arrow-1.jpg',
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Magic Arrow in Minecraft: first-person view drawing a bow at night in a blocky forest'
    ],
    tech: ['Java', 'Bukkit/Spigot API', 'Minecraft'],
    features: [
      'Context-sensitive bow abilities based on standing block',
      'Block-placing arrows',
      'Elemental effects (freeze, explode, and more)',
      'Built from scratch on the Bukkit/Spigot API'
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/Yukisando/MagicArrow', icon: 'fa-github' }
    ],
    fr: {
      alt: [
        'Magic Arrow dans Minecraft : vue subjective, arc bandé de nuit dans une forêt en blocs'
      ],
      type: 'Plugin Minecraft',
      shortDescription: 'Plugin Minecraft qui donne à l\'arc des pouvoirs selon le bloc sous vos pieds',
      description: 'Un plugin Minecraft en Java, écrit de zéro, qui donne à l\'arc des super-pouvoirs contextuels. L\'effet dépend du bloc sous les pieds du joueur : sur la glace une flèche gelante, sur la TNT une flèche explosive, sur l\'herbe une flèche qui pose des blocs, etc. Une exploration ludique de l\'API Bukkit/Spigot.',
      features: [
        'Pouvoirs de l\'arc selon le bloc sous le joueur',
        'Flèches qui posent des blocs',
        'Effets élémentaires (gel, explosion, et plus)',
        'Écrit de zéro sur l\'API Bukkit/Spigot'
      ]
    }
  },
  {
    id: 'bolt',
    category: 'Open Source',
    type: 'WoW Addon',
    title: 'B.O.L.T',
    shortDescription: 'Modular World of Warcraft addon that restyles Blizzard\'s own UI and adds small quality-of-life tweaks, for Midnight and WoW: Forever',
    description: 'B.O.L.T (Brittle and Occasionally Lethal Tweaks) makes the World of Warcraft interface cleaner without replacing it: small modules restyle Blizzard\'s own frames with Blizzard\'s own art. Portrait-less unit frames, a square minimap with one button bar, bars that fade until needed, nameplates that flag mana users and interruptible casts. Each module is switched on on its own and set from Edit Mode, on Midnight and on WoW: Forever.',
    icon: '⚔️',
    thumbnail: '/assets/projects/bolt/bolt-1-thumb.webp',
    media: [
      '/assets/projects/bolt/bolt-1.png',
      '/assets/projects/bolt/bolt-2.png'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'B.O.L.T options panel inside World of Warcraft with its modules and settings',
      'Redesigned World of Warcraft game menu with expansion shortcuts added by B.O.L.T'
    ],
    tech: ['Lua', 'World of Warcraft API', 'GitHub Actions', 'CI/CD'],
    features: [
      'Game Menu enhancements (Leave Group, Reload UI, Group Tools)',
      'Portrait-less unit frames and cast bars in Blizzard\'s own art',
      'Square minimap with one button bar and an addon button drawer',
      'Auto-hide for action bars, frames, buffs and the quest tracker',
      'Nameplates: mana users, interrupt cue, range hint',
      'Options inside Edit Mode, saved per layout',
      'Midnight and WoW: Forever from one addon',
      '140+ releases shipped by CI/CD'
    ],
    links: [
      { label: 'CurseForge', href: 'https://www.curseforge.com/wow/addons/bolt', icon: 'fa-download', style: 'curseforge' },
      { label: 'GitHub', href: 'https://github.com/Yukisando/B.O.L.T', icon: 'fa-github', secondary: true }
    ],
    fr: {
      alt: [
        'Panneau d\'options B.O.L.T dans World of Warcraft avec ses modules et réglages',
        'Menu du jeu World of Warcraft revu, avec les raccourcis d\'extension ajoutés par B.O.L.T'
      ],
      type: 'Addon WoW',
      shortDescription: 'Addon World of Warcraft modulaire qui redessine l\'interface de Blizzard avec ses propres graphismes, pour Midnight et WoW: Forever',
      description: 'B.O.L.T (Brittle and Occasionally Lethal Tweaks) rend l\'interface de World of Warcraft plus nette sans la remplacer : de petits modules redessinent les cadres de Blizzard avec les graphismes de Blizzard. Cadres d\'unité sans portrait, minimap carrée avec une seule barre de boutons, barres qui s\'effacent jusqu\'au besoin, barres de nom qui signalent les lanceurs à mana et les sorts interruptibles. Chaque module s\'active seul et se règle dans le mode Édition, sur Midnight et sur WoW: Forever.',
      features: [
        'Menu de jeu enrichi (quitter le groupe, recharger l\'UI, outils de groupe)',
        'Cadres d\'unité et barres d\'incantation sans portrait, graphismes Blizzard',
        'Minimap carrée, une seule barre de boutons et un tiroir pour les boutons d\'addons',
        'Barres d\'action, cadres, buffs et suivi de quêtes masqués jusqu\'au besoin',
        'Barres de nom : lanceurs à mana, sorts interruptibles, portée',
        'Options dans le mode Édition, enregistrées par disposition',
        'Midnight et WoW: Forever avec un seul addon',
        'Plus de 140 versions publiées via CI/CD'
      ]
    }
  },
  {
    id: 'coldsnap-utilities',
    category: 'Open Source',
    type: 'Unity Package',
    title: 'ColdSnap Utilities',
    shortDescription: 'Open-source Unity package: one-window builds for every platform, TestFlight upload, scene quick open and editor helpers',
    description: 'The Unity package behind every ColdSnap game and kiosk. Platform Builder builds Windows, macOS, Android (APK and App Bundle), WebGL and iOS from one window with saved scene lists, and sends iOS builds to TestFlight from a Windows PC through a macOS runner. Around it: scene quick open, a commit-and-push window, a one-click update check, pivot tools, dark title bars on Windows, a fullscreen WebGL kiosk template and a few runtime helpers. Installs from Git in the Package Manager; versions bump themselves from commit titles.',
    icon: '🛠️',
    thumbnail: '/assets/projects/coldsnap-utilities/utilities-1-thumb.webp?v=20261110c',
    media: [
      '/assets/projects/coldsnap-utilities/utilities-hero.jpg',
      '/assets/projects/coldsnap-utilities/utilities-2.png',
      '/assets/projects/coldsnap-utilities/utilities-3.png',
      '/assets/projects/coldsnap-utilities/utilities-4.png',
      '/assets/projects/coldsnap-utilities/utilities-5.jpg'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'Collage of the ColdSnap Utilities windows in the Unity editor: Scene Quick Open, Git, Platform Builder',
      'Platform Builder window: target platform, build options, app name and the scene list in build order',
      'Scene Quick Open: every scene in the project with Open and add-to-scene buttons',
      'Git window: branch, pending changes, commit message, Commit All + Push, Pull and a log',
      'The Unity editor in dark mode, with ColdSnap\'s dark title bar and menu bar on Windows'
    ],
    tech: ['Unity', 'C#', 'UPM'],
    features: [
      'Platform Builder: Windows, macOS, Android, WebGL and iOS from one window',
      'Send to TestFlight from Windows (signed on a macOS runner)',
      'Scene quick open, Git commit-and-push window, update check',
      'Pivot tools, Auto Group, teleport player to the Scene camera',
      'WebGL kiosk template and kiosk setup scripts',
      'Automatic semantic versioning from commit titles'
    ],
    links: [
      {
        label: 'Copy the Unity install URL', labelFr: "Copier l'URL d'installation Unity",
        copy: 'https://github.com/Yukisando/com.coldsnap.utilities.git',
        copied: 'URL copied. In Unity: Package Manager, + button, "Install package from git URL", then paste.',
        copiedFr: 'URL copiée. Dans Unity : Package Manager, bouton +, « Install package from git URL », puis collez.'
      },
      { label: 'GitHub', href: 'https://github.com/Yukisando/com.coldsnap.utilities', icon: 'fa-github', secondary: true }
    ],
    fr: {
      alt: [
        'Collage des fenêtres ColdSnap Utilities dans l\'éditeur Unity : Scene Quick Open, Git, Platform Builder',
        'Fenêtre Platform Builder : plateforme cible, options de build, nom de l\'app et liste des scènes dans l\'ordre du build',
        'Scene Quick Open : toutes les scènes du projet avec boutons Ouvrir et Ajouter',
        'Fenêtre Git : branche, changements en attente, message de commit, Commit All + Push, Pull et journal',
        'L\'éditeur Unity en mode sombre, avec la barre de titre et la barre de menus sombres de ColdSnap sous Windows'
      ],
      type: 'Package Unity',
      shortDescription: 'Package Unity open source : builds de toutes les plateformes depuis une fenêtre, envoi TestFlight, ouverture rapide des scènes',
      description: 'Le package Unity derrière chaque jeu et borne ColdSnap. Platform Builder compile pour Windows, macOS, Android (APK et App Bundle), WebGL et iOS depuis une seule fenêtre avec des listes de scènes enregistrées, et envoie les builds iOS sur TestFlight depuis un PC Windows via un runner macOS. Autour : ouverture rapide des scènes, fenêtre de commit et push, vérification des mises à jour en un clic, outils de pivot, barres de titre sombres sous Windows, modèle WebGL plein écran pour bornes et quelques aides runtime. S\'installe depuis Git dans le Package Manager ; les versions montent toutes seules d\'après les titres de commit.',
      features: [
        'Platform Builder : Windows, macOS, Android, WebGL et iOS depuis une fenêtre',
        'Envoi sur TestFlight depuis Windows (signé sur un runner macOS)',
        'Ouverture rapide des scènes, fenêtre Git commit et push, mises à jour',
        'Outils de pivot, Auto Group, téléportation du joueur vers la caméra',
        'Modèle WebGL pour bornes et scripts d\'installation kiosque',
        'Versionnage sémantique automatique d\'après les commits'
      ]
    }
  },
  {
    id: 'cooldown',
    category: 'Open Source',
    type: 'Typeface',
    title: 'Cooldown Sans',
    // The viewer shows this page live instead of the screenshot (coldsnap.js, renderStage).
    playground: '/lab/cooldown/',
    shortDescription: 'The typeface we built for our games, apps and exhibits, so that everyone can read them: dyslexic readers, people with low vision, children',
    description: 'We use Cooldown Sans by default in our games, apps and exhibits. We make serious games, museum exhibits and learning tools, and the people who play them include children, dyslexic readers and people with low vision, so we built a typeface for them.\n\nDyslexia: d and q can end in a rounded tail, so they are never b and p turned around, and letters sit a little further apart.\n\nLow vision: the height of the lowercase letters adjusts, for small text and for kiosk screens read from a few steps away.\n\nFor fun: each letter can tilt its own way, as if written by hand, and dots can turn into little snowflakes, because a game should look like one.',
    icon: '❄',
    thumbnail: '/assets/projects/cooldown/cooldown-1-thumb.webp?v=20261120b',
    media: [
      '/assets/projects/cooldown/cooldown-1.png'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'The words Cooldown Sans with a snowflake, the letters b d p q with tails on d and q, Aa with taller lowercase letters, the word wobble with tilted letters, and weights from 300 to 700'
    ],
    features: [
      'Tails on d and q (stylistic set ss03), so b, d, p and q never mirror each other',
      'Adjustable lowercase height for small text and screens read from a distance',
      'Wobble axis: each letter tilts its own way, as if written by hand',
      'Weights 300 to 700, snowflake dots (ss02) and a snowflake glyph',
      'Used on every ColdSnap game, app and exhibit'
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/Yukisando/cooldown-font', icon: 'fa-github' }
    ],
    related: ['croft-serif'],
    fr: {
      alt: [
        'Les mots Cooldown Sans avec un flocon, les lettres b d p q avec des queues sur d et q, Aa avec des minuscules plus hautes, le mot wobble aux lettres penchées, et les graisses de 300 à 700'
      ],
      type: 'Police de caractères',
      shortDescription: 'La police que nous avons créée pour nos jeux, apps et installations, pour que chacun puisse les lire : lecteurs dyslexiques, malvoyants, enfants',
      description: "Nous utilisons Cooldown Sans par défaut dans nos jeux, apps et installations. Nous faisons des serious games, des installations de musée et des outils pédagogiques, et parmi celles et ceux qui y jouent il y a des enfants, des lecteurs dyslexiques et des personnes malvoyantes : nous avons donc construit une police pour eux.\n\nDyslexie : d et q peuvent se terminer par une queue arrondie, pour ne jamais être un b ou un p retourné, et les lettres sont un peu plus espacées.\n\nBasse vision : la hauteur des minuscules se règle, pour les petits textes et les écrans de bornes lus à quelques pas.\n\nPour jouer : chaque lettre peut pencher à sa façon, comme écrite à la main, et les points peuvent devenir de petits flocons, parce qu'un jeu doit en avoir l'air.",
      features: [
        'Queues sur d et q (jeu stylistique ss03) : b, d, p et q ne se ressemblent plus en miroir',
        'Hauteur des minuscules réglable pour les petits textes et les écrans lus de loin',
        'Axe « bancal » : chaque lettre penche à sa façon, comme écrite à la main',
        'Graisses de 300 à 700, points en flocon (ss02) et un flocon',
        'Utilisée dans tous les jeux, apps et installations ColdSnap'
      ]
    }
  },

  {
    id: 'croft-serif',
    category: 'Open Source',
    type: 'Typeface',
    title: 'Croft Serif',
    // The viewer shows this page live instead of the screenshots (coldsnap.js, renderStage).
    playground: '/lab/croft-serif/',
    shortDescription: "A refined, understated serif with the quiet elegance of an English manor and the composed character of a butler",
    description: "A refined, understated typeface with the quiet elegance of a traditional English manor and the composed, attentive character of a distinguished butler.\n\nTimeless and carefully considered, with a touch of old-world charm, but never stiff, pompous or overly ornate. It feels welcoming, dependable and effortlessly sophisticated.",
    icon: '🫖',
    thumbnail: '/assets/projects/croft-serif/croft-serif-card.webp?v=20261210',
    media: [
      '/assets/projects/croft-serif/croft-serif-1.png?v=20261210',
      '/assets/projects/croft-serif/croft-sans-1.png?v=20261210'
    ],
    // Descriptions for screen readers and search, one per media item, same order.
    alt: [
      'The Croft teapot, at your service in small capitals, and the names Croft Serif and Croft Sans with their letters and figures, beside an invoice with its title and total in Croft Serif and its lines in Croft Sans',
      'The accounting dashboard in the Croft app: page and ledger titles in Croft Serif, menus, labels and figures in Croft Sans'
    ],
    features: [
      'Lining, tabular figures by default: amounts line up in tables and invoices',
      'Croft Serif SC: true small capitals for mottos and labels',
      'Regular, Medium, SemiBold and Bold, with italics; Western and Central European accents, € and typographic punctuation',
      'Croft Sans, its companion for screens: open and easy to read at small sizes, Regular to Bold with italics',
      'Together they set all of Croft, from the sidebar to its invoice and quote PDFs',
      'Drawn from EB Garamond and Source Sans 3, free under the SIL Open Font License'
    ],
    links: [],
    related: ['winston', 'cooldown'],
    fr: {
      alt: [
        'La théière Croft, at your service en petites capitales, et les noms Croft Serif et Croft Sans avec leurs lettres et chiffres, à côté d\'une facture au titre et au total en Croft Serif, aux lignes en Croft Sans',
        'Le tableau de bord comptable de l\'app Croft : titres de page et de registres en Croft Serif, menus, libellés et montants en Croft Sans'
      ],
      type: 'Police de caractères',
      shortDescription: "Un serif raffiné et discret, avec l'élégance tranquille d'un manoir anglais et le caractère posé d'un majordome",
      description: "Une police raffinée et discrète, avec l'élégance tranquille d'un manoir anglais traditionnel et le caractère posé et prévenant d'un majordome distingué.\n\nIntemporelle et soigneusement pensée, avec une touche de charme d'antan, mais jamais guindée, pompeuse ou trop ornée. Elle se veut accueillante, fiable et naturellement raffinée.",
      features: [
        'Chiffres alignés et à chasse fixe par défaut : les montants s\'alignent dans les tableaux et factures',
        'Croft Serif SC : de vraies petites capitales pour devises et étiquettes',
        'Regular, Medium, SemiBold et Bold, avec italiques ; accents d\'Europe de l\'Ouest et centrale, € et ponctuation typographique',
        'Croft Sans, sa compagne pour l\'écran : ouverte et lisible même en petit, du Regular au Bold avec italiques',
        'À elles deux, elles composent tout Croft, de la barre latérale aux factures et devis PDF',
        'Dessinées à partir d\'EB Garamond et de Source Sans 3, libres sous licence SIL Open Font License'
      ]
    }
  },
];

// hidden: true = unlisted. The project keeps its pages (/projets/<id>/, /en/projects/<id>/) so its
// address can be shared, but it shows in no list: homepage cards, project lists, services, related projects. Search engines and AI still see it (sitemap, llms.txt).
const COLDSNAP_PROJECTS = COLDSNAP_ALL_PROJECTS.filter(p => !p.hidden);

// Export for module systems (if needed)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = COLDSNAP_PROJECTS;
}
