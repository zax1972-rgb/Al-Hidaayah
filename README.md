# Hanafi Fiqh Compendium

Hanafi law from one book, *al-Hidayah* by Burhan al-Din al-Marghinani (d. 593 AH), in Arabic and English. The views of Abu Hanifah, Abu Yusuf, Muhammad and Zufar stand side by side, and each issue links to its passage in the book and to the scanned page of the Maktabat al-Bushra edition.

The short summaries were written by an AI, Claude, from the linked passages. They are not the author's words and no scholar has checked them. They are study notes, not fatwas.

- `data.json`: the chapters, issues, views, daleel and references
- `rulings/`: the rulings of the matn, chapter by chapter
- `book/`: the full Arabic text, page by page
- `index.html`, `style.css`, `app.js`, `fonts/`: the website

Text: al-Maktabah al-Shamilah through the [OpenITI corpus](https://github.com/OpenITI), CC BY-NC-SA 4.0 (non-commercial). Scans: [Internet Archive](https://archive.org/details/AlHidayahVol5).

## Lane's Lexicon
Press and hold any Arabic word to read it in Edward Lane's Arabic-English Lexicon (`lex.js`, data in `lex/`). Roots were matched by a program, so some words may open the wrong entry.

## Offline use
"Install to use offline" on the home screen saves every file on the device (`inst.js`, `sw.js`). `files.json` lists the files and must be rebuilt after any change.

## Tests
Each chapter has a self test (`test.js`, wrong choices in `quiz.json`). The record of issues to revise is kept in the student's browser only.
