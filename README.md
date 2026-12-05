# Offline Alt Studio

Write alternative text for an image. Then move the *same* image into a different setting and write it again.

**[Open the workshop](https://golden007-prog.github.io/offline-alt-studio/)**

[![Riverside bicycle counts and two written alternatives for a morning traffic brief.](docs/preview.png)](https://golden007-prog.github.io/offline-alt-studio/)

The Riverside cycle-count chart, gallery route card and screening ticket each appear in three contexts. An informative image may need to convey values or directions. A link containing only an image may need a destination or action. A decorative image next to complete equivalent text can use an empty alt attribute. Every visual has a factual text description so the exercises can also be practiced without seeing it.

1. Select an exercise and a page context. Read its placement and surrounding copy.
2. Draft an alternative or explicitly choose an empty attribute.
3. Compare your work with an authored example and its reasoning. Try another context to find out what changes.

The studio supports self-review. There is no automated scoring or character-count target. Complex graphics can require a separate long description or data table on a real site. Examples here are small and illustrate decisions within the stated page context.

Download the repository and open `index.html` in a modern browser to work offline. Drafts stay in memory for this page session. There are no accounts, uploads or model calls.

## Sources and scope

The W3C image decision tree asks how an image is being used on its page. Each exercise keeps the artwork fixed and changes the surrounding task so you can practice that distinction. [WAI alt decision tree](https://www.w3.org/WAI/tutorials/images/decision-tree/)

W3C explains how the text alternative of an image used as a control can communicate the link’s action or destination. Each exercise includes an image-only link context and names it explicitly. [WAI functional images](https://www.w3.org/WAI/tutorials/images/functional/)

[Add an original exercise](CONTRIBUTING.md). Rebuild with `node build.js` and check with `node --test` using Node 18+. The project has zero runtime dependencies and uses the MIT license.
