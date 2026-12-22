# descaps-words

*English: [README.md](README.md)*

Les listes de mots communes à [Pigment](https://github.com/jocgir/pigment), le solveur Wordle, et à [Ensemble](https://github.com/jocgir/ensemble), le jeu de mots : **français, anglais, espagnol, portugais, allemand et italien**, de 4 à 11 lettres, du plus courant au plus rare, avec ce qu'est chaque mot (pluriel, verbe conjugué…). Une seule source pour les deux, si bien qu'un mot qu'Ensemble accepte est un mot que Pigment connaît.

Chaque app dépend d'une version taguée (`"descaps-words": "github:jocgir/descaps-words#v1.0.0"`) : un changement des mots n'atteint une app que lorsqu'elle passe à la nouvelle version, volontairement. Les solutions d'Ensemble restent figées dans Ensemble (son défi du jour ne doit jamais changer) ; seuls les mots qu'il accepte suivent ces listes.

## Fichiers

`dict/<langue>-<L>.txt` : les mots d'une langue et d'une longueur, à la suite sans séparateur (chacun fait L lettres), en majuscules, accents retirés (É → E, Ä → A, ß → SS), l'espagnol gardant le Ñ ; du plus courant au plus rare.

`dict/<langue>-<L>.f.txt` : un caractère par mot, dans le même ordre ; son code moins 48 donne les indicateurs du mot : 1 féminin, 2 pluriel, 4 verbe conjugué, 8 nom propre.

`dict/meta.json`, par langue : `letters` (l'alphabet du jeu), `flags` (les indicateurs que ses listes connaissent), `sources` et, par longueur, `words` (combien) et `common` (les `common` premiers mots sont courants, les autres rares).

En JavaScript : `import meta from 'descaps-words/meta.json' with { type: 'json' }`, et les fichiers dans `node_modules/descaps-words/dict/`.

## Sources et licences

- **Français** : Lexique 3.83 (CC BY-SA 4.0) et la liste du Projet Gutenberg ; **anglais** : ENABLE (domaine public) et les fréquences d'OpenSubtitles. Leurs noms propres viennent des dictionnaires de LibreOffice (`scripts/proper-nouns.mjs`).
- **Espagnol, portugais, allemand, italien** : les fréquences OpenSubtitles 2018 de [FrequencyWords](https://github.com/hermitdave/FrequencyWords) (CC BY-SA 4.0), vérifiées avec les [dictionnaires Hunspell de LibreOffice](https://github.com/LibreOffice/dictionaries) (`scripts/build.mjs`).

Les listes sont sous CC BY-SA 4.0 (celle de leurs sources) ; les scripts sous AGPL-3.0 ([LICENSE](LICENSE)).

## Reconstruire les listes

```bash
brew install hunspell
# sources/ (ignoré par git) : les listes de fréquences et les dictionnaires Hunspell, comme le dit l'entête de scripts/build.mjs
node scripts/build.mjs es pt it de   # l'allemand en dernier : il emprunte les noms propres des autres
npm test
```

`scripts/build.mjs` explique comment les mots et les indicateurs sont choisis. Les indicateurs valent ce que valent leurs sources : le portugais et l'italien n'ont pas d'indicateur « verbe conjugué », leurs dictionnaires Hunspell ne distinguant pas un nom d'une forme de verbe.

Ensuite, taguez une nouvelle version (`v1.1.0` pour des mots ajoutés ou changés), et faites-y passer chaque app quand elle les veut.

## Tests

`npm test` vérifie chaque fichier par rapport à `meta.json` : tailles, lettres, aucun mot en double, seulement les indicateurs que la langue déclare.

`npm run lint` vérifie le style du code et les erreurs courantes avec [Biome](https://biomejs.dev) (`biome.json`) ; `npm run format` corrige ce qui peut l'être.

## Ajouter une langue

Une liste de fréquences et un dictionnaire Hunspell suffisent : ajoutez la langue à `LANGS` dans `scripts/build.mjs`, ses `letters`, `flags` et `sources` à `meta.json`, puis construisez-la.
