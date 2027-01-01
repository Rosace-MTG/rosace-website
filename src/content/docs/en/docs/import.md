---
title: Import a ManaBox or Moxfield Magic collection
description: Import a CSV export from ManaBox or Moxfield into Rosace, and update your Magic collection later without duplicates.
---

## Which files work

| Source   | Locations         | Good to know                                                 |
| -------- | ----------------- | ------------------------------------------------------------ |
| ManaBox  | Yes, from binders | Each binder of the file becomes a location                   |
| Moxfield | No                | The cards all arrive in one place, then you move them around |

The format is recognized on its own, from the columns of the file.

## Import a file

1. In ManaBox or Moxfield, export your collection as **CSV**.
2. In Rosace, click **Import**, or drag the file into the window.
3. Check what Rosace found, then confirm.

Rosace then asks Scryfall for images, prices and texts. With a large collection, give it a few minutes. You can already use the app.

## Import a more recent export

When your collection already holds cards, Rosace asks what to do:

| Choice                               | When to use it                                                    |
| ------------------------------------ | ----------------------------------------------------------------- |
| **Complete**                         | Only the cards you do not have yet are added. The others stay put |
| **Add**                              | The file holds a new batch, to add to what you have               |
| **Update the locations of the file** | You import the same binders again, more up to date                |
| **Replace everything**               | The file is your whole collection. Your decks are kept            |

:::caution
If cards from the file are already stored elsewhere, for example with an assembled deck, Rosace warns you that they would be counted twice. Then choose **Complete without duplicates**.
:::

Made a mistake? <kbd>Ctrl</kbd> + <kbd>Z</kbd> undoes the import.

## Add cards without a file

- **One card**: **Add a card**, at the bottom of the menu. Type the first letters, then click the right printing.
- **A list**: in the same window, **Paste a list**. Handy for a ready-made deck.

## Export

**Settings > Export as ManaBox CSV** creates a file that ManaBox and many other tools can read.
