/* Texts of the home page. The documentation has its own files, in src/content/docs. */
export const home = {
  fr: {
    title: 'Rosace, ta collection Magic sur ton ordinateur',
    description:
      'Rosace range ta collection Magic: The Gathering : où est chaque carte, ce qu’elle vaut et les decks qu’elle peut compléter. Gratuit, pour Windows et macOS.',
    nav: { docs: 'Guide', download: 'Télécharger', other: 'English', menu: 'Navigation principale' },
    hero: {
      title: 'Où est passée cette carte ?',
      text: 'Rosace connaît ta collection Magic : dans quelle boîte dort chaque carte, ce qu’elle vaut, et les decks que tu peux monter avec. Gratuit, pour Windows et macOS.',
      download: 'Télécharger Rosace',
      downloadFor: 'Télécharger pour {0}',
      docs: 'Lire le guide',
      colors: 'Choisis les couleurs de la rosace',
      hint: 'Dans l’app, cette rosace prend les couleurs de tes cartes. Touche les vitraux pour essayer.',
      names: { W: 'Blanc', U: 'Bleu', B: 'Noir', R: 'Rouge', G: 'Vert' },
    },
    find: {
      title: 'Dans la boîte rouge.',
      text: [
        'Chaque carte est rangée à un endroit réel : un classeur, une boîte, un deck monté. Appuie sur Ctrl+K, tape trois lettres, et tu sais lequel ouvrir.',
        'Tu l’as prêtée ? Rosace se souvient à qui.',
      ],
      link: ['Ranger et prêter', 'docs/locations/'],
      alt: 'La recherche rapide de Rosace : chaque résultat indique l’emplacement de la carte.',
    },
    build: {
      title: 'Et qu’est-ce que j’en fais ?',
      text: [
        'Un deck. Glisse tes cartes dans la liste, regarde la courbe de mana se former, et laisse Rosace proposer ce qui manque : terrains, pioche, gestion, combos à une carte près.',
        'Tes propres cartes passent d’abord. Celles qui ne sont pas légales restent dehors.',
      ],
      link: ['Suggestions et combos', 'docs/suggestions/'],
      alt: 'La construction d’un deck Commander dans Rosace, avec les rôles à compléter et des cartes suggérées.',
    },
    buy: {
      title: 'Qu’est-ce qu’il me manque ?',
      text: [
        'Rosace additionne ce qui manque à tous tes decks et te donne une seule liste, avec le prix. Tu la colles dans Cardmarket.',
        'Le colis arrive ? Coche les cartes : elles rejoignent ta collection, directement avec le deck qui les attendait.',
      ],
      link: ['Acheter ce qui manque', 'docs/shopping/'],
      alt: 'La page Achats de Rosace : les cartes manquantes de trois decks, avec leur prix.',
    },
    worth: {
      title: 'Tout ça vaut combien ?',
      text: [
        'Les prix de Cardmarket sont mis à jour chaque jour. Tu vois la valeur de ta collection, sa courbe, et les cartes qui montent ou qui baissent.',
      ],
      link: ['Suivre les prix', 'docs/prices/'],
      alt: 'La page Statistiques de Rosace : la valeur de la collection et une rosace à ses couleurs.',
    },
    start: {
      title: 'Déjà scannées ? Le plus dur est fait.',
      steps: [
        ['Exporte', 'ta collection en CSV depuis ManaBox ou Moxfield.'],
        ['Dépose', 'le fichier dans Rosace.'],
        ['C’est rangé.', 'Images, prix et classeurs se remplissent tout seuls.'],
      ],
      link: ['Importer sa collection', 'docs/import/'],
      alt: 'Une collection importée dans Rosace, affichée en images avec le prix et l’emplacement de chaque carte.',
    },
    phone: {
      title: 'Elle te suit jusqu’aux classeurs.',
      text: [
        'Scanne un QR code avec ton téléphone : ta collection s’ouvre dessus, par ton wifi. Pratique pour aller sortir les cartes d’un deck, boîte par boîte.',
      ],
      link: ['Sur le téléphone', 'docs/phone/'],
      alts: ['Ma collection sur un téléphone.', 'La liste des decks sur un téléphone.'],
    },
    own: {
      title: 'Tes cartes restent chez toi.',
      text: 'Pas de compte, pas de publicité, pas de suivi. Ta collection est un fichier sur ton ordinateur, sauvegardé chaque jour où tu la modifies. Rosace n’envoie que des noms de cartes et des listes de deck aux sites qui donnent les images, les prix et les suggestions.',
      link: ['Ce qui sort de ton ordinateur', 'docs/data/'],
    },
    get: {
      title: 'Ouvre la première boîte.',
      win: ['Windows', 'Windows 10 ou plus récent'],
      mac: ['macOS', 'Apple Silicon et Intel'],
      version: 'Version {0}',
      size: '{0} Mo',
      note: 'Rosace n’a pas de certificat payant : ton système demande une confirmation au premier lancement.',
      link: ['Comment faire', 'docs/installation/'],
    },
    foot: {
      docs: 'Guide',
      faq: 'Questions fréquentes',
      code: 'Code source',
      bug: 'Signaler un problème',
      legal: 'Mentions légales',
      fan: 'Rosace est un projet de fan, gratuit et non officiel. Il n’est ni approuvé ni soutenu par Wizards of the Coast. Certains éléments des captures d’écran sont la propriété de Wizards of the Coast. © Wizards of the Coast LLC. Données et images des cartes : Scryfall.',
    },
  },
  en: {
    title: 'Rosace, your Magic collection on your computer',
    description:
      'Rosace keeps track of your Magic: The Gathering collection: where each card is, what it is worth and the decks it can complete. Free, for Windows and macOS.',
    nav: { docs: 'Guide', download: 'Download', other: 'Français', menu: 'Main navigation' },
    hero: {
      title: 'Where did that card go?',
      text: 'Rosace knows your Magic collection: which box each card sleeps in, what it is worth, and the decks you can build with it. Free, for Windows and macOS.',
      download: 'Download Rosace',
      downloadFor: 'Download for {0}',
      docs: 'Read the guide',
      colors: 'Choose the colors of the rose window',
      hint: 'In the app, this rose window takes the colors of your cards. Tap the panes to try.',
      names: { W: 'White', U: 'Blue', B: 'Black', R: 'Red', G: 'Green' },
    },
    find: {
      title: 'In the red box.',
      text: [
        'Every card is stored in a real place: a binder, a box, an assembled deck. Press Ctrl+K, type three letters, and you know which one to open.',
        'Lent it to someone? Rosace remembers who.',
      ],
      link: ['Store and lend', 'docs/locations/'],
      alt: 'The quick search of Rosace: each result says where the card is stored.',
    },
    build: {
      title: 'So what do I do with it?',
      text: [
        'A deck. Drag your cards into the list, watch the mana curve take shape, and let Rosace suggest what is missing: lands, card draw, removal, combos that are one card away.',
        'Your own cards come first. The ones that are not legal stay out.',
      ],
      link: ['Suggestions and combos', 'docs/suggestions/'],
      alt: 'Building a Commander deck in Rosace, with the roles to fill and suggested cards.',
    },
    buy: {
      title: 'What am I missing?',
      text: [
        'Rosace adds up what all your decks are missing and gives you a single list, with prices. Paste it into Cardmarket.',
        'The parcel is here? Tick the cards: they join your collection, directly with the deck that was waiting for them.',
      ],
      link: ['Buy what is missing', 'docs/shopping/'],
      alt: 'The Shopping page of Rosace: the missing cards of three decks, with their prices.',
    },
    worth: {
      title: 'How much is it all worth?',
      text: [
        'Cardmarket prices are refreshed every day. See what your collection is worth, how that changes, and which cards go up or down.',
      ],
      link: ['Follow prices', 'docs/prices/'],
      alt: 'The Statistics page of Rosace: the value of the collection and a rose window in its colors.',
    },
    start: {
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
      title: 'It follows you to the binders.',
      text: [
        'Scan a QR code with your phone and your collection opens on it, over your Wi-Fi. Handy when you go and pull the cards of a deck, box by box.',
      ],
      link: ['On your phone', 'docs/phone/'],
      alts: ['My collection on a phone.', 'The list of decks on a phone.'],
    },
    own: {
      title: 'Your cards stay at home.',
      text: 'No account, no ads, no tracking. Your collection is a file on your computer, backed up each day you change it. Rosace only sends names of cards and decklists to the sites that provide images, prices and suggestions.',
      link: ['What leaves your computer', 'docs/data/'],
    },
    get: {
      title: 'Open the first box.',
      win: ['Windows', 'Windows 10 or later'],
      mac: ['macOS', 'Apple Silicon and Intel'],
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
      fan: 'Rosace is a free, unofficial fan project. It is not approved or endorsed by Wizards. Portions of the materials shown in the screenshots are property of Wizards of the Coast. © Wizards of the Coast LLC. Card data and images: Scryfall.',
    },
  },
};
