# Add one exercise

Copy an exercise from `examples/` and give it a lowercase hyphenated ID matching its file stem. Provide an original, synthetic visual and two or more placements where its purpose really changes.

Supported visual kinds are `bars` (two to six labeled nonnegative numbers with at least one positive value), `route` (ordered stops) and `ticket` (printed fields). Give the visual a factual description that includes the structure and units. The workshop appends each raw label and value for readers who prefer text.

Each context needs an ID, title in `name`, image `placement`, actual `nearby` text, image `purpose`, a `reference` alternative and a `reason`. When the image is decorative, set the reference to an empty string and explain which surrounding content makes the illustration redundant. For functional images, describe the actual action and whether the link has another accessible name. Use original wording and avoid personal data.

Run `node build.js`, `node --test` and open `index.html`. Try switching contexts and reviewing both a text answer and an explicitly empty attribute. Include your JSON and the refreshed `examples.js` in a pull request. Share what a reader should learn from the change in context.
