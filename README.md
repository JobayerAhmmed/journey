# The Journey

The stages of a human life in Islam, from birth to the hereafter, and the deeds carried along the way.

Plain HTML, CSS and JavaScript with no build step. Open `index.html` in a browser to preview it.

- `data/journey.js`: the stages, and which categories each one shows.
- `data/categories/`: one file per topic, holding both its glad tidings (`good`) and its warnings (`bad`).
- `js/app.js`: turns the data into the page.
- `css/style.css`: the design.

To add a category, copy a file in `data/categories/`, give it a new `id` and `name`, and add its `<script>` line to
`index.html`. To show it on the timeline too, add the id to a stage's `good` or `bad` list.

The first item of each side is the one shown on the timeline. The full page always lists Qur'an verses
before hadith, whatever their order in the file, so give each item either a verse or a hadith, not both.

## Languages

The site is in English and Bengali. In the data files every text is `{ en: "...", bn: "..." }`. In `index.html` the
Bengali sits in a `data-bn` attribute beside the English. Short labels made by the script are in `UI` in `js/app.js`.
Add `?lang=bn` or `?lang=en` to the address to share a link in one language.

Qur'an quotations: Saheeh International (English), Dr. Abu Bakr Muhammad Zakaria (Bengali).

Every item must cite a Qur'an verse or an authentic (sahih or hasan) hadith.

## Publishing

Push to a GitHub repository named `journey`, then in Settings > Pages choose
"Deploy from a branch", `master` (or `main`), `/ (root)`.
