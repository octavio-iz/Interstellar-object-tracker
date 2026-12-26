# Interstellar Object Tracker

A true-scale map of the three objects from other stars that have crossed our solar system: 1I/ʻOumuamua (2017), 2I/Borisov (2019) and 3I/ATLAS (2025). It shows how each one came in, where it is today, and how many more astronomers expect to find.

**Live site:** https://octavio-iz.github.io/Interstellar-object-tracker/

<a href="https://octavio-iz.github.io/Interstellar-object-tracker/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/dark.png">
    <img src="docs/light.png" alt="The tracker: three colored paths cross the planets' orbits, with a close-up of the inner planets, a forecast graph and a short explanation at the side">
  </picture>
</a>

The page follows your device's light or dark setting, and so does this picture.

## What's on it

- **Map:** every planet named, arrows for in and out, and the constellation each object came from. Thick lines are what telescopes saw; thin lines are worked out from the orbit. Turn it, zoom it, see it from the top or the side, press Play to watch the three visits, or switch on the galactic plane.
- **Right now:** whether there is a new candidate, with the date it was checked.
- **Forecast:** the total found so far, fanning out to the 6 to 51 more expected from the Rubin Observatory's 10-year survey ([Dorsey et al. 2025](https://arxiv.org/abs/2502.16741)).
- **Explained:** how we know they came from other stars, how much the Sun bent each path, and what is seen, calculated or only claimed.
- **Data, News and Sources:** today's numbers with what each one means, dated findings, and a numbered list of every source.

## How accurate it is

- Positions, distances and speeds are calculated in the browser for the current date from published orbits (NASA JPL and the Minor Planet Center). Planets move on their true elliptical orbits.
- Everything is at true scale except the dots, which are drawn large enough to see.
- Small effects are left out, such as Jupiter's pull on 3I/ATLAS in March 2026 and the slight push on 1I/ʻOumuamua.
- News, forecasts and the Right now box are checked by hand. They carry their dates and don't update by themselves.

## Past versions

The pictures were taken from each version's own code on December 26, 2026, so all of them show that day's distances.

| Version 1 | Version 2 | Version 3 |
| --- | --- | --- |
| ![Version 1: a dark dashboard with small capital labels and five panels](docs/versions/v1.jpg) | ![Version 2: the same dashboard in neutral grays with plain labels](docs/versions/v2.jpg) | ![Version 3: a key finding at the top and a darker map](docs/versions/v3.jpg) |
| First upload, December 20, 2026. A mission-control look. [Code](https://github.com/octavio-iz/Interstellar-object-tracker/tree/7a28463) | December 20, 2026. Facts rechecked, sources added, plainer labels, fewer panels. [Code](https://github.com/octavio-iz/Interstellar-object-tracker/tree/2adb340) | Live until December 26, 2026. Key finding and forecast at the top, darker map. [Code](https://github.com/octavio-iz/Interstellar-object-tracker/tree/bbbf580) |

### What changed in version 4

- **One map first:** the map fills the page, in place of a headline panel, a map, a watchlist and a timeline sharing the screen.
- **Paths you can follow:** arrows for in and out, every planet named, and a close-up of the inner planets.
- **Real orbits:** planets moved on circles before, which put 3I/ATLAS 0.32 AU from Mars at its closest. On their true orbits it is 0.19 AU.
- **Explanations in their own tab**, and the numbers in Data with what each one means.
- **Light and dark:** earlier versions were dark only.
- **Phones:** tabs at the bottom, and buttons at least 44 pixels tall, following Apple's interface guidelines.
- **One file:** fonts, data and drawing code are inside the page. It loads nothing from other sites.

## Updating it

`index.html` is the built page that GitHub Pages serves. Don't edit it by hand: change the files in `src/`, then run

```
python3 src/build.py index.html
```

It needs only Python 3.

- **New candidate, or a new check:** `STATUS` at the top of `src/main.js`.
- **Forecast:** `FORECAST`, just below it.
- **News and sources:** `src/data.js`.
- **Colors and fonts, light and dark:** `src/theme.css`.

## Accessibility

Works with a keyboard (arrow keys turn the map, plus and minus zoom, zero resets), keeps animation off when the system asks for less motion, and gives every number on the map in the Data tab as well. The objects have different shapes as well as colors.

## Credits

How it was made: [the project page](https://octavio-iz.github.io/3D-RESUME/interstellar/). Built with AI coding assistants. Fonts: Newsreader and Instrument Sans, under the SIL Open Font License 1.1.
