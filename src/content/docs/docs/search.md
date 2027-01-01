---
title: Chercher une carte dans sa collection Magic
description: 'Retrouver une carte Magic dans ta collection avec Rosace : recherche rapide, filtres de couleurs et syntaxe avancée de Scryfall.'
---

## La recherche rapide

<kbd>Ctrl</kbd> + <kbd>K</kbd> ouvre une recherche depuis n’importe quelle page. Elle trouve tes cartes, avec leur emplacement, mais aussi tes decks, tes boîtes et les actions de l’application.

## Des mots simples

Dans la page **Cartes**, tape un nom, un type ou un bout de texte. Le nom français et le nom anglais fonctionnent tous les deux.

## Les couleurs

Clique sur un ou plusieurs vitraux de couleur. Un menu précise ensuite ce que tu cherches :

- **L’une ou l’autre de ces couleurs** : bleu et rouge montre toutes les cartes bleues et toutes les rouges.
- **Toutes ces couleurs à la fois** : les cartes à la fois bleues et rouges.
- **Exactement ces couleurs** : bleues et rouges, sans autre couleur.
- **Jouables dans un deck de ces couleurs** : avec les terrains et les cartes incolores.

Si tu actives aussi **Multicolore**, les couleurs se combinent toujours : multicolore, bleu et rouge donne les cartes à la fois bleues et rouges.

![Le filtre multicolore, bleu et rouge](../../../assets/app/fr/colors.webp)

## La syntaxe avancée

La recherche comprend la [syntaxe de Scryfall](https://scryfall.com/docs/syntax). Les mots simples et les critères se mélangent.

| Tape                          | Pour trouver                                                          |
| ----------------------------- | --------------------------------------------------------------------- |
| `t:goblin`                    | Un type, en anglais ou dans la langue de la carte                     |
| `o:"draw a card"`             | Un texte. `~` remplace le nom de la carte                             |
| `kw:flying`                   | Une capacité à mot-clé, en anglais                                    |
| `c:rg` `c=rg` `c:m` `c:c`     | Contient ces couleurs, exactement ces couleurs, multicolore, incolore |
| `id<=esper`                   | Une identité de couleur, pour un commandant                           |
| `mv<=2`                       | Une valeur de mana. Aussi `pow` `tou` `loy` `eur` `usd` `year`        |
| `m:2ww`                       | Un coût de mana                                                       |
| `r>=rare`                     | Une rareté                                                            |
| `s:dom cn:190`                | Une édition et un numéro                                              |
| `f:commander` `banned:legacy` | Autorisée ou bannie dans un format                                    |
| `is:foil` `is:gamechanger`    | Une particularité                                                     |
| `is:free` `is:used` `is:lent` | Libre, prise par un deck monté, prêtée                                |
| `a:"rebecca guay"`            | Un ou une artiste                                                     |
| `lang:fr`                     | Une langue                                                            |
| `!"Lightning Bolt"`           | Un nom exact                                                          |
| `-t:land`                     | Le signe moins exclut                                                 |
| `(t:elf or t:goblin) mv<3`    | `or` et les parenthèses combinent les critères                        |

Le `?` de la barre de recherche affiche cette liste dans l’application.

:::note
Dans ta collection, quelques critères propres à Scryfall, comme `otag:` ou `cube:`, sont ignorés. Rosace te le dit. Ils fonctionnent quand tu cherches parmi toutes les cartes de Magic.
:::
