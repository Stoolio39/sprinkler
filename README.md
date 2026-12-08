# Sprinkler

English as a second language (ESL) lessons for a PhD-level fine art scholar, taught through art history. Built for a **teacher and learner working together** at **C1 (advanced)** level.

## Run it

No build step and no dependencies. Plain HTML, CSS and JavaScript.

- **Easiest:** open `index.html` in a browser.
- **Or serve it locally:**

  ```powershell
  python -m http.server 8000 --directory C:\Develop\sprinkler
  ```

  Then open http://localhost:8000.

## What's inside

| Area | Contents |
|---|---|
| Lessons (13) | Alberti, Caravaggio, *Las Meninas*, *Olympia*, Duchamp's *Fountain*, Panofsky's iconology, Artemisia Gentileschi and Nochlin, Vermeer and optics, Hokusai and japonisme, the 1874 Impressionist exhibition, Benjamin's aura, Frida Kahlo, Greenberg and Rosenberg |
| Read | C1 passage; glossed terms highlighted (hover for definition) |
| Vocabulary | Flip cards: part of speech, definition, example |
| Practice | Comprehension (multiple choice), vocabulary gap-fill with word bank, academic-language task (hedging, reporting verbs, nominalisation, concession, passive, defining, evaluation) |
| Discuss | Seminar prompts plus useful discussion phrases |
| Lesson plan | Editable plan per lesson: session date, objectives, six timed stages (warm-up → wrap-up) with running total and done ticks, homework, teacher's notes; auto-saved; printable |
| Drinks | Main tab of 29 classic cocktail recipes (including 5 alcohol-free) with glass, ingredients in ml, method, garnish; filter by base spirit and search by ingredient. Content in `data/drinks.js` |
| Vegetarian | Main tab next to Drinks with 23 vegetarian recipes (14 vegan) from around the world. Each shows course, origin, servings, time, ingredients and method; filter by course or vegan, and search by ingredient. Content in `data/recipes.js` |
| Mysteries | Main tab of 7 famous murder mysteries (Poe, Conan Doyle, Chesterton, Christie). Each has an original summary of the case, key words, comprehension questions, discussion prompts, a "Whodunit?" guess box and a spoiler-hidden solution. Content in `data/mysteries.js` |
| Evolution of Art | Main tab with a timeline of 20 periods and movements, from prehistoric to contemporary. Each shows dates, a summary, characteristics, key artists and key works with their locations, and links to related lessons. Content in `data/evolution.js` |
| Festive | Main tab of progressive talking points for festive family gatherings: ground rules for calm conversation, polite phrases, and 7 topics (climate, healthcare, wages, immigration, LGBTQ+ equality, housing, public services). Each topic has an opener, talking points, "if they say / you could say" replies and common ground. Content in `data/festive.js` |
| Birds | Main tab of wild birds recorded near you. Use your device location or search for a town; shows up to 48 species seen within 25 km, most-sighted first, with photo, scientific name, sighting count and conservation status. Tap a bird for a larger photo, a Wikipedia summary and links. Optional "only this month" filter. Also bird vocabulary, phrases for describing a bird, and discussion prompts. A second view, **Cape Town garden birds**, has 24 common garden species chosen from the birds most often recorded on the Cape Peninsula. Each has "look for", "listen for", "in the garden" and a fact, plus badges for fynbos-only, south-western-only, summer and introduced birds. Filter by group (nectar & fruit, seeds, insects & lawns, big & noisy, night). It also has tips for a bird-friendly garden and a button for live Cape Town sightings. Its text works offline; photos load from iNaturalist. Content in `data/capetown-birds.js`. Species come live from [iNaturalist](https://www.inaturalist.org) (research-grade, wild sightings); place search uses [Open-Meteo geocoding](https://open-meteo.com/en/docs/geocoding-api). Needs an internet connection. Location is rounded to about 1 km and only sent to iNaturalist. Language content in `data/birds.js` |
| Music | Main tab with Depeche Mode, Tori Amos and Nick Cave. Each has quick facts, a three-paragraph profile, key albums, essential songs with a short note (no lyrics), and a 9-question trivia quiz with score, meter and retry; teacher mode shows the answers. Also music vocabulary and discussion prompts. Content in `data/music.js` |
| O Andy | Main tab that runs *Pop Goes the Goo*, a pop-art shooting-gallery game: goo the pop-art paintings, spare the gold-framed classics. Mouse, touch or Space to fire; "Play full screen" opens it on its own. Game file in `games/pop-goo.html` (copied from `C:\Develop\O Andy\pop-goo`) |
| Glossary | Every term, searchable |
| Progress | Overall %, lessons complete, first-try accuracy; reset button |
| Teacher mode | Header toggle. Shows answer keys, model answers and teacher notes |
| Motivation | Encouraging feedback on every answer, progress meters, confetti "sprinkles" on success |

Progress is saved in the browser's `localStorage` only.

"Use my location" on the Birds tab needs the page served over https or from localhost. Phones block it for `file://` pages, so use place search there.

## Files

- `index.html`: page shell
- `styles.css`: warm, uplifting visual style; respects reduced-motion settings
- `app.js`: routing, views, exercises, progress
- `data/lessons.js`: all lesson content. Add a lesson by appending an object with the same shape.

## Content accuracy

Art history content is limited to well-documented facts (dates, locations, publications). There are no direct quotations. Contested points (for example, which figure is Matthew in Caravaggio's *Calling*, and the authorship of *Fountain*) are presented as contested. Check any new content against reliable sources before adding it.
