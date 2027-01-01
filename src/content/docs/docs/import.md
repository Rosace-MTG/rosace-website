---
title: Importer une collection Magic ManaBox ou Moxfield
description: Importer dans Rosace un export CSV de ManaBox ou de Moxfield, et mettre à jour ta collection Magic plus tard sans doublon.
---

## Quels fichiers fonctionnent

| Source   | Emplacements              | À savoir                                                     |
| -------- | ------------------------- | ------------------------------------------------------------ |
| ManaBox  | Oui, depuis les classeurs | Chaque classeur du fichier devient un emplacement            |
| Moxfield | Non                       | Les cartes arrivent au même endroit, tu les déplaces ensuite |

Le format est reconnu tout seul, d’après les colonnes du fichier.

## Importer un fichier

1. Dans ManaBox ou Moxfield, exporte ta collection au format **CSV**.
2. Dans Rosace, clique sur **Importer**, ou glisse le fichier dans la fenêtre.
3. Vérifie ce que Rosace a trouvé, puis valide.

Rosace demande ensuite à Scryfall les images, les prix et les textes. Pour une grande collection, laisse-lui quelques minutes. Tu peux déjà te servir de l’application.

## Importer un export plus récent

Quand ta collection contient déjà des cartes, Rosace te demande quoi faire :

| Choix                                         | Quand l’utiliser                                                                  |
| --------------------------------------------- | --------------------------------------------------------------------------------- |
| **Compléter**                                 | Seules les cartes que tu n’as pas encore sont ajoutées. Les autres ne bougent pas |
| **Ajouter**                                   | Le fichier contient un nouveau lot, à additionner à ce que tu as                  |
| **Mettre à jour les emplacements du fichier** | Tu réimportes les mêmes classeurs, plus à jour                                    |
| **Tout remplacer**                            | Le fichier est ta collection entière. Tes decks sont gardés                       |

:::caution
Si des cartes du fichier sont déjà rangées ailleurs, par exemple avec un deck monté, Rosace te prévient qu’elles seraient comptées deux fois. Choisis alors **Compléter sans doublon**.
:::

Tu t’es trompé ? <kbd>Ctrl</kbd> + <kbd>Z</kbd> annule l’import.

## Ajouter des cartes sans fichier

- **Une carte** : **Ajouter une carte**, en bas du menu. Tape les premières lettres, puis clique sur la bonne édition.
- **Une liste** : dans la même fenêtre, **Colle une liste**. Pratique pour un deck acheté tout fait.

## Exporter

**Réglages > Exporter en CSV ManaBox** crée un fichier que ManaBox et beaucoup d’autres outils savent lire.
