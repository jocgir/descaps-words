# descaps-words

*Français : [LISEZMOI.md](LISEZMOI.md)*

The word lists shared by [Pigment](https://github.com/jocgir/pigment), the Wordle solver, and [Ensemble](https://github.com/jocgir/ensemble), the word game: **French, English, Spanish, Portuguese, German and Italian**, 4 to 11 letters, most common first, with what each word is (plural, conjugated verb…). One source for both, so that a word Ensemble takes is a word Pigment knows.

Each app depends on a tagged version (`"descaps-words": "github:jocgir/descaps-words#v1.0.0"`): a change to the words reaches an app only when it moves to the new version, on purpose. Ensemble's answers stay frozen in Ensemble (its daily challenge must never change); only the words it accepts follow these lists.

## Files

`dict/<lang>-<L>.txt`: the words of a language and length, concatenated with no separator (each is L letters), upper case, accents dropped (É → E, Ä → A, ß → SS), Spanish keeping Ñ; most common first.

`dict/<lang>-<L>.f.txt`: one character per word, in the same order; its code minus 48 is the word's flags: 1 feminine, 2 plural, 4 conjugated verb, 8 proper noun.

`dict/meta.json`, per language: `letters` (the game's alphabet), `flags` (the flags its lists know), `sources`, and per length `words` (how many) and `common` (the first `common` words are common, the rest rare).

From JavaScript: `import meta from 'descaps-words/meta.json' with { type: 'json' }`, and the files at `node_modules/descaps-words/dict/`.

## Sources and licences

- **French**: Lexique 3.83 (CC BY-SA 4.0) and Project Gutenberg's list; **English**: ENABLE (public domain) and OpenSubtitles frequencies. Their proper nouns come from LibreOffice's dictionaries (`scripts/proper-nouns.mjs`).
- **Spanish, Portuguese, German, Italian**: the OpenSubtitles 2018 frequencies of [FrequencyWords](https://github.com/hermitdave/FrequencyWords) (CC BY-SA 4.0), checked against [LibreOffice's Hunspell dictionaries](https://github.com/LibreOffice/dictionaries) (`scripts/build.mjs`).

The lists are under CC BY-SA 4.0 (their sources'); the scripts under the AGPL-3.0 ([LICENSE](LICENSE)).

## Building the lists again

```bash
brew install hunspell
# sources/ (git-ignored): the frequency lists and the Hunspell dictionaries, as scripts/build.mjs's header says
node scripts/build.mjs es pt it de   # German last: it borrows the others' proper nouns
npm test
```

`scripts/build.mjs` explains how words and flags are chosen. The flags are as good as their sources: Portuguese and Italian have no « conjugated verb » flag, as their Hunspell dictionaries cannot tell a noun from a verb form.

Then tag a new version (`v1.1.0` for added or changed words), and move each app to it when it wants them.

## Tests

`npm test` checks every file against `meta.json`: sizes, letters, no word twice, only the flags the language declares.

`npm run lint` checks the code's style and common mistakes with [Biome](https://biomejs.dev) (`biome.json`); `npm run format` fixes what it can.

## Adding a language

A frequency list and a Hunspell dictionary are enough: add the language to `LANGS` in `scripts/build.mjs`, its `letters`, `flags` and `sources` to `meta.json`, and build it.
