# Abhay Yadav · Portfolio

Live: https://abhay040611.github.io/portfolio/ (the root https://abhay040611.github.io/ redirects here from the separate `abhay040611.github.io` repo).

Plain static site, no build step. GitHub Pages serves the `main` branch.

| What you want to change | Where |
| --- | --- |
| Work samples, durations, case-study text | `assets/data.js` (instructions at the top of the file) |
| Packages, prices, FAQ, testimonials, all other text | `index.html` |
| Colours, layout | `assets/styles.css` |

## Placeholders
Search `index.html` for `[EDIT:` and replace each one with real info.
To hide the "Results & testimonials" section until you have real proof, add `hidden` to `<section id="results" …>`.

## Case-study links
`#case-01`, `#case-02`, `#case-03` (new samples get `#case-<id>` automatically). Old `#case-00` links redirect to `#case-02`.
