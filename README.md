# Tessier-Cloutier Lab website

Source of https://tessiercloutierlab.com, published with GitHub Pages from the `main` branch.

The site is plain HTML, CSS and JavaScript. There is no build step: what is in this repository is what is served.

| Path | What it is |
| --- | --- |
| `index.html` | The home page (all sections) |
| `fr/index.html` | The same page in French. The two files are kept in step by hand (see `UPDATING.md`) |
| `css/site.css` | Styles. The colour palette is the cell-type palette of the images |
| `js/site.js` | Plays the two animations only while they are on screen, with a pause button; keeps them still when the visitor's device asks for reduced motion |
| `assets/img/`, `assets/video/` | Images and animations |
| `assets/fonts/` | Inter and Space Grotesk, served from this site (SIL Open Font License 1.1) |
| `404.html` | Shown for an address that does not exist |
| `UPDATING.md` | How to change the text, add news, people and images |

## Status

Draft, published for preview. `index.html` and `fr/index.html` carry `<meta name="robots" content="noindex">` so that search engines stay away. Remove that line from both at launch. The publication list comes from PubMed (first- and last-author papers of B. Tessier-Cloutier, retrieved 6 December 2026).

## Images

The images and animations are drawn from single-cell spatial transcriptomics (Xenium) of human tumour tissue. Each shape is one cell, coloured by a cell type assigned automatically from marker genes. They carry no sample, patient or run identifiers. The light-background images were converted from dark-background renders; the rendering scripts are kept with the data, not in this repository.

## Rights

Text and images © Tessier-Cloutier Lab, all rights reserved. Fonts are under the SIL Open Font License 1.1. The site sets no cookies and loads nothing from other sites.
