---
title: Search for a card in your Magic collection
description: 'Find a Magic card in your collection with Rosace: quick search, color filters and Scryfall’s advanced syntax.'
---

## Quick search

<kbd>Ctrl</kbd> + <kbd>K</kbd> opens a search from any page. It finds your cards, with their location, but also your decks, your boxes and the actions of the app.

## Plain words

In the **Cards** page, type a name, a type or a bit of text. English names work, and so do the names in the language of your cards.

## Colors

Click one or more color panes. A menu then says what you are looking for:

- **Either of these colors**: blue and red shows every blue card and every red one.
- **All these colors at once**: the cards that are both blue and red.
- **Exactly these colors**: blue and red, with no other color.
- **Playable in a deck of these colors**: with lands and colorless cards.

If you also press **Multicolor**, colors are always combined: multicolor, blue and red gives the cards that are both blue and red.

![The multicolor, blue and red filter](../../../../assets/app/en/colors.webp)

## Advanced syntax

The search understands [Scryfall’s syntax](https://scryfall.com/docs/syntax). Plain words and filters can be mixed.

| Type                          | To find                                                       |
| ----------------------------- | ------------------------------------------------------------- |
| `t:goblin`                    | A type, in English or in the language of the card             |
| `o:"draw a card"`             | A text. `~` stands for the name of the card                   |
| `kw:flying`                   | A keyword ability                                             |
| `c:rg` `c=rg` `c:m` `c:c`     | Has these colors, exactly these colors, multicolor, colorless |
| `id<=esper`                   | A color identity, for a commander                             |
| `mv<=2`                       | A mana value. Also `pow` `tou` `loy` `eur` `usd` `year`       |
| `m:2ww`                       | A mana cost                                                   |
| `r>=rare`                     | A rarity                                                      |
| `s:dom cn:190`                | A set and a number                                            |
| `f:commander` `banned:legacy` | Legal or banned in a format                                   |
| `is:foil` `is:gamechanger`    | Something special about it                                    |
| `is:free` `is:used` `is:lent` | Free, used by an assembled deck, lent                         |
| `a:"rebecca guay"`            | An artist                                                     |
| `lang:fr`                     | A language                                                    |
| `!"Lightning Bolt"`           | An exact name                                                 |
| `-t:land`                     | A minus sign excludes                                         |
| `(t:elf or t:goblin) mv<3`    | `or` and parentheses combine filters                          |

The `?` in the search bar shows this list in the app.

:::note
In your collection, a few filters that only exist on Scryfall, such as `otag:` or `cube:`, are ignored. Rosace tells you so. They work when you search among all Magic cards.
:::
