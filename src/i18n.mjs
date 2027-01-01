/* Texts of the home page. Each title has two lines: `about` says what the section is, for those who search,
   and `title` tells the story. The documentation has its own files, in src/content/docs. */
export const home = {
  fr: {
    title: 'Gestionnaire de collection Magic: The Gathering | Rosace',
    description:
      'Application gratuite pour Windows et macOS : retrouve chaque carte Magic, suis sa valeur Cardmarket et complète tes decks. Import ManaBox et Moxfield.',
    nav: { docs: 'Guide', download: 'Télécharger', other: 'English', menu: 'Navigation principale' },
    hero: {
      about: 'Rosace, gestionnaire de collection Magic: The Gathering',
      title: 'Où est passée cette carte ?',
      text: 'Rosace connaît ta collection Magic : dans quelle boîte dort chaque carte, ce qu’elle vaut, et les decks que tu peux monter avec. Gratuit, pour Windows et macOS.',
      answer:
        'Rosace est une application gratuite pour Windows et macOS qui gère une collection de cartes Magic: The Gathering. Elle indique dans quelle boîte ou quel classeur se trouve chaque carte, affiche les prix Cardmarket en euros et liste ce qui manque à tes decks. Tu importes tes cartes en CSV depuis ManaBox ou Moxfield, sans créer de compte.',
      download: 'Télécharger Rosace',
      downloadFor: 'Télécharger pour {0}',
      docs: 'Lire le guide',
      colors: 'Choisis les couleurs de la rosace',
      hint: 'Dans l’app, cette rosace prend les couleurs de tes cartes. Touche les vitraux : elle se recompose.',
      names: { W: 'Blanc', U: 'Bleu', B: 'Noir', R: 'Rouge', G: 'Vert' },
    },
    find: {
      about: 'Retrouver une carte dans ses boîtes et classeurs',
      title: 'Dans la boîte rouge.',
      text: [
        'Chaque carte est rangée à un endroit réel : un classeur, une boîte, un deck monté. Appuie sur Ctrl+K, tape trois lettres, et tu sais lequel ouvrir.',
        'Rosace se souvient à qui, et te montre les cartes que tu as prêtées.',
      ],
      sub: 'Tu l’as prêtée ?',
      link: ['Ranger et prêter', 'docs/locations/'],
    },
    build: {
      about: 'Construire un deck avec les cartes que tu possèdes',
      title: 'Et qu’est-ce que j’en fais ?',
      text: [
        'Un deck. Glisse tes cartes dans la liste et regarde la courbe de mana se former. Rosace signale les cartes illégales en Commander, Standard, Pioneer, Modern, Legacy, Vintage et Pauper.',
        'Rosace propose ce qui manque : terrains, pioche, gestion, combos à une carte près. Tes propres cartes passent d’abord, et celles qui ne sont pas légales restent dehors.',
      ],
      sub: 'Suggestions et combos pour Commander',
      link: ['Suggestions et combos', 'docs/suggestions/'],
    },
    buy: {
      about: 'Lister les cartes manquantes pour Cardmarket',
      title: 'Qu’est-ce qu’il me manque ?',
      text: [
        'Rosace additionne ce qui manque à tous tes decks et te donne une seule liste, avec le prix. Tu la colles dans Cardmarket.',
        'Le colis arrive ? Coche les cartes : elles rejoignent ta collection, directement avec le deck qui les attendait.',
      ],
      link: ['Acheter ce qui manque', 'docs/shopping/'],
    },
    worth: {
      about: 'Connaître la valeur de sa collection Magic',
      title: 'Tout ça vaut combien ?',
      text: [
        'Les prix de Cardmarket sont actualisés une fois par jour, à l’ouverture de l’application. Tu vois la valeur de ta collection, sa courbe, et les cartes qui montent ou qui baissent.',
      ],
      link: ['Suivre les prix', 'docs/prices/'],
    },
    start: {
      about: 'Importer depuis ManaBox ou Moxfield',
      title: 'Déjà scannées ? Le plus dur est fait.',
      steps: [
        ['Exporte', 'ta collection en CSV depuis ManaBox ou Moxfield.'],
        ['Dépose', 'le fichier dans Rosace.'],
        ['C’est rangé.', 'Images, prix et classeurs se remplissent tout seuls.'],
      ],
      link: ['Importer sa collection', 'docs/import/'],
      alt: 'Une collection importée dans Rosace, affichée en images avec le prix et l’emplacement de chaque carte.',
    },
    phone: {
      about: 'Consulter sa collection sur son téléphone',
      title: 'Elle te suit jusqu’aux classeurs.',
      text: [
        'Scanne un QR code avec ton téléphone : ta collection s’ouvre dessus, par ton wifi. Pratique pour aller sortir les cartes d’un deck, boîte par boîte.',
      ],
      link: ['Sur le téléphone', 'docs/phone/'],
    },
    own: {
      about: 'Une collection hors ligne et sans compte',
      title: 'Tes cartes restent chez toi.',
      text: 'Pas de compte, pas de publicité, pas de suivi. Ta collection est un fichier sur ton ordinateur, sauvegardé chaque jour où tu la modifies. Rosace n’envoie que des noms de cartes, tes recherches et des listes de deck aux sites qui donnent les images, les prix et les suggestions. Comme pour toute page web, ils voient aussi ton adresse IP.',
      link: ['Ce qui sort de ton ordinateur', 'docs/data/'],
    },
    faq: {
      about: 'Questions fréquentes sur Rosace',
      title: 'Encore une question ?',
      list: [
        [
          'Peut-on importer une collection ManaBox ou Moxfield dans Rosace ?',
          'Oui. Exporte ta collection en CSV, puis dépose le fichier dans Rosace : le format est reconnu tout seul. Avec ManaBox, chaque classeur devient un emplacement. Avec Moxfield, les cartes arrivent au même endroit et tu les déplaces ensuite.',
        ],
        [
          'Comment connaître la valeur de ma collection Magic ?',
          'La page Statistiques affiche sa valeur actuelle et tes cartes les plus chères. Les prix sont ceux de Cardmarket, en euros, fournis par Scryfall. Ils ne tiennent pas compte de l’état des cartes.',
        ],
        [
          'Peut-on gérer sa collection Magic hors ligne et sans compte ?',
          'Oui. Ta collection est un fichier sur ton ordinateur, que tu peux consulter, ranger et modifier sans internet. Il faut une connexion pour les nouvelles images, les prix, les suggestions et la recherche parmi toutes les cartes de Magic.',
        ],
      ],
      link: ['Toutes les questions', 'docs/faq/'],
    },
    get: {
      about: 'Télécharger Rosace pour Windows ou macOS',
      title: 'Ouvre la première boîte.',
      win: ['Windows', 'Windows 10 ou plus récent'],
      mac: ['macOS', 'macOS 13 ou plus récent'],
      version: 'Version {0}',
      size: '{0} Mo',
      note: 'Rosace n’a pas de certificat payant : ton système demande une confirmation au premier lancement.',
      link: ['Comment faire', 'docs/installation/'],
    },
    foot: {
      docs: 'Guide',
      faq: 'Questions fréquentes',
      code: 'Code source',
      bug: 'Signaler un problème',
      legal: 'Mentions légales',
      fan: 'Rosace est un projet de fan, gratuit et non officiel. Il n’est ni approuvé ni soutenu par Wizards of the Coast. Les cartes montrées et certains éléments des captures d’écran sont la propriété de Wizards of the Coast. © Wizards of the Coast LLC. Données et images des cartes : Scryfall.',
    },
  },
  en: {
    title: 'MTG collection manager for Windows and macOS | Rosace',
    description:
      'Free Windows and macOS app for your Magic: The Gathering cards: find where each one is stored, track its Cardmarket value and complete your decks.',
    nav: { docs: 'Guide', download: 'Download', other: 'Français', menu: 'Main navigation' },
    hero: {
      about: 'Rosace, a Magic: The Gathering collection manager',
      title: 'Where did that card go?',
      text: 'Rosace knows your Magic collection: which box each card sleeps in, what it is worth, and the decks you can build with it. Free, for Windows and macOS.',
      answer:
        'Rosace is a free Windows and macOS app that manages a Magic: The Gathering card collection. It shows which box or binder holds each card, displays Cardmarket prices in euros, and lists what your decks are missing. You import your cards as a CSV file from ManaBox or Moxfield, and you do not need an account.',
      download: 'Download Rosace',
      downloadFor: 'Download for {0}',
      docs: 'Read the guide',
      colors: 'Choose the colors of the rose window',
      hint: 'In the app, this rose window takes the colors of your cards. Tap the panes to recut it.',
      names: { W: 'White', U: 'Blue', B: 'Black', R: 'Red', G: 'Green' },
    },
    find: {
      about: 'Find a card in your boxes and binders',
      title: 'In the red box.',
      text: [
        'Every card is stored in a real place: a binder, a box, an assembled deck. Press Ctrl+K, type three letters, and you know which one to open.',
        'Rosace remembers who has it, and shows you the cards you lent.',
      ],
      sub: 'Lent it to someone?',
      link: ['Store and lend', 'docs/locations/'],
    },
    build: {
      about: 'Build a deck with the cards you own',
      title: 'So what do I do with it?',
      text: [
        'A deck. Drag your cards into the list and watch the mana curve take shape. Rosace points out the cards that are not legal in Commander, Standard, Pioneer, Modern, Legacy, Vintage and Pauper.',
        'Rosace suggests what is missing: lands, card draw, removal, combos that are one card away. Your own cards come first, and the ones that are not legal stay out.',
      ],
      sub: 'Suggestions and combos for Commander',
      link: ['Suggestions and combos', 'docs/suggestions/'],
    },
    buy: {
      about: 'List missing cards for Cardmarket',
      title: 'What am I missing?',
      text: [
        'Rosace adds up what all your decks are missing and gives you a single list, with prices. Paste it into Cardmarket.',
        'The parcel is here? Tick the cards: they join your collection, directly with the deck that was waiting for them.',
      ],
      link: ['Buy what is missing', 'docs/shopping/'],
    },
    worth: {
      about: 'Know what your Magic collection is worth',
      title: 'How much is it all worth?',
      text: [
        'Cardmarket prices are refreshed once a day, when the app opens. See what your collection is worth, how that changes, and which cards go up or down.',
      ],
      link: ['Follow prices', 'docs/prices/'],
    },
    start: {
      about: 'Import from ManaBox or Moxfield',
      title: 'Already scanned them? The hard part is done.',
      steps: [
        ['Export', 'your collection as CSV from ManaBox or Moxfield.'],
        ['Drop', 'the file into Rosace.'],
        ['All sorted.', 'Images, prices and binders fill themselves in.'],
      ],
      link: ['Import your collection', 'docs/import/'],
      alt: 'A collection imported into Rosace, shown as images with the price and location of each card.',
    },
    phone: {
      about: 'See your collection on your phone',
      title: 'It follows you to the binders.',
      text: [
        'Scan a QR code with your phone and your collection opens on it, over your Wi-Fi. Handy when you go and pull the cards of a deck, box by box.',
      ],
      link: ['On your phone', 'docs/phone/'],
    },
    own: {
      about: 'A collection that works offline, without an account',
      title: 'Your cards stay at home.',
      text: 'No account, no ads, no tracking. Your collection is a file on your computer, backed up each day you change it. Rosace only sends names of cards, your searches and decklists to the sites that provide images, prices and suggestions. As with any web page, they also see your IP address.',
      link: ['What leaves your computer', 'docs/data/'],
    },
    faq: {
      about: 'Common questions about Rosace',
      title: 'One more question?',
      list: [
        [
          'Can I import a ManaBox or Moxfield collection into Rosace?',
          'Yes. Export your collection as CSV, then drop the file into Rosace: the format is recognized on its own. With ManaBox, each binder becomes a location. With Moxfield, the cards all arrive in one place and you move them around.',
        ],
        [
          'How do I find out what my Magic collection is worth?',
          'The Statistics page shows its current value and your most valuable cards. Prices are Cardmarket’s, in euros, provided by Scryfall. They do not take the condition of the cards into account.',
        ],
        [
          'Can I manage my Magic collection offline, without an account?',
          'Yes. Your collection is a file on your computer, which you can browse, store and change without the internet. You need a connection for new images, prices, suggestions and searching among all Magic cards.',
        ],
      ],
      link: ['All the questions', 'docs/faq/'],
    },
    get: {
      about: 'Download Rosace for Windows or macOS',
      title: 'Open the first box.',
      win: ['Windows', 'Windows 10 or later'],
      mac: ['macOS', 'macOS 13 or later'],
      version: 'Version {0}',
      size: '{0} MB',
      note: 'Rosace has no paid certificate: your system asks for confirmation the first time you open it.',
      link: ['What to do', 'docs/installation/'],
    },
    foot: {
      docs: 'Guide',
      faq: 'Common questions',
      code: 'Source code',
      bug: 'Report a problem',
      legal: 'Legal notice',
      fan: 'Rosace is a free, unofficial fan project. It is not approved or endorsed by Wizards. The cards shown and portions of the screenshots are property of Wizards of the Coast. © Wizards of the Coast LLC. Card data and images: Scryfall.',
    },
  },
};
