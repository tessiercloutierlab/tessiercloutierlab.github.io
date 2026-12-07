# Updating the site

Everything on the home page is in `index.html`. Each section starts with a comment in capitals (`<!-- NEWS ... -->`) that says how to change it. Edit the file on github.com (open the file, click the pencil, change the text, click "Commit changes"); the live site updates within a minute or two.

## Add a news item
In the NEWS section, copy one whole line that starts with `<li>` and paste it as the first line of the list. Change the date and the text. The coloured tag can be `tag--amber`, `tag--teal` or `tag--violet`.

## Add or remove a person
In the PEOPLE section, copy one block from `<details class="person">` to its closing `</details>`, paste it after the last person, and change the name, the role and the list of papers. To use a photo instead of the coloured circle, put a square image in `assets/img/` and replace the whole `<span class="avatar" ...>...</span>` with:
`<img class="avatar avatar--photo" src="assets/img/NAME.webp" width="88" height="88" alt="Portrait of NAME">`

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
In `index.html`, raise the number in `site.css?v=9` and `site.js?v=9` by one. Browsers keep old copies of these two files for a while; the new number makes them fetch the new ones.

## At launch
1. Remove the line `<meta name="robots" content="noindex">` from `index.html`.
2. Check that no `[` placeholders remain.
