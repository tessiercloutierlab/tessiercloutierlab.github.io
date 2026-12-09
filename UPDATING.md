# Updating the site

Everything on the home page is in `index.html` (English) and `fr/index.html` (French). Each section starts with a comment in capitals (`<!-- NEWS ... -->`) that says how to change it. Edit the file on github.com (open the file, click the pencil, change the text, click "Commit changes"); the live site updates within a minute or two.

## The French page
The French version of the home page is `fr/index.html`. It has the same sections and the same comments as `index.html`, so every change described below is made twice: once in `index.html` and once, in French, in `fr/index.html`. Titles of papers stay in English on both pages. In the French file, links to images and other files start with `../` (for example `../assets/img/NAME.webp`). The round FR / EN button in the header switches between the two pages.

## Add a news item
In the NEWS section, copy one whole line that starts with `<li>` and paste it as the first line of the list. Change the date and the text. The coloured tag can be `tag--amber`, `tag--teal` or `tag--violet`.

## Add or remove a person
In the PEOPLE section, copy one block from `<details class="person">` to its closing `</details>`, paste it after the last person, and change the name, the role and the list of papers. To use a photo instead of the coloured circle, put a square image in `assets/img/` and replace the whole `<span class="avatar" ...>...</span>` with:
`<img class="avatar avatar--photo" src="assets/img/NAME.webp" width="88" height="88" alt="Portrait of NAME">`

A person with no papers yet is a shorter block, `<div class="person person--static">` to its closing `</div>`: copy one of those instead and change the name, the role and the colour. When that person publishes, replace the block with a `<details class="person">` block.

## Alumni
Former members are in the ALUMNI block at the end of the PEOPLE section. It stays closed until a visitor presses the "Alumni" button. To move someone there, cut their whole block from the list above and paste it inside the alumni list, then change the role to the degree obtained.

## Add a paper to a person's list
In the PEOPLE section, find the person's block, copy one `<li>` line to the top of the list and change the link, title, journal and year.

## Add a publication
In the PUBLICATIONS block (inside the RESEARCH section), copy the first `<li>` line, paste it above the others and change the DOI link, the title, the authors, the journal, the year and the PubMed number. The lab head's name is wrapped in `<strong>`.

## Change a research question
In the RESEARCH section, each question is an `<article>`. Edit the text inside `<h3>` and `<p>`.

## Add a funder
In the SUPPORT section, copy one `<li>` line in the list and change the name.

## Change an image or animation
Put the new file in `assets/img/` or `assets/video/` under the same name as the one it replaces. Keep images under about 400 kB and videos under about 6 MB. Write the `alt` text to say what the picture shows.

## After changing `css/site.css` or `js/site.js`
In `index.html` and `fr/index.html`, raise the number in `site.css?v=12` and `site.js?v=10` by one. Browsers keep old copies of these two files for a while; the new number makes them fetch the new ones.

## Launched on 7 December 2026
The line that kept search engines away (`noindex`) was removed from `index.html` and `fr/index.html`, and `sitemap.xml` and `robots.txt` were added. Both list the two addresses of the site (`/` and `/fr/`): if a page is ever added, add its address to `sitemap.xml`. The "page not found" page (`404.html`) keeps its own `noindex` line on purpose.

## The lab mark
The four-cell mark beside the lab name is drawn inside `index.html` and `fr/index.html` (the `<svg>` in the header) and again in `favicon.svg`. All three must hold the same drawing.

## Captions of the research images
Each of the three research cards has a `<figcaption>` line just under its image: the tumour type and the method. Change it whenever the image changes, in both languages.
